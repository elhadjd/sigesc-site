<?php

namespace App\Services\AiContentEngine\AskExpert;

use App\Events\ExpertAnswerReady;
use App\Jobs\AiContent\ProcessArticlePipeline;
use App\Models\AiContent\AiJob;
use App\Models\AiContent\Article;
use App\Models\AiContent\Category;
use App\Models\AiContent\ExpertQuestion;
use App\Services\AiContentEngine\Research\HybridResearchEngine;
use App\Services\AiContentEngine\Support\AiLogger;
use App\Services\AiContentEngine\Support\LlmGateway;
use Illuminate\Support\Str;

class AskExpertService
{
    public function __construct(
        protected HybridResearchEngine $research,
        protected LlmGateway $llm,
        protected AiLogger $logger,
        protected ExpertResultMailer $mailer,
    ) {}

    /**
     * @param  array{question: string, asker_name?: string, asker_email?: string}  $input
     */
    public function ask(array $input): ExpertQuestion
    {
        $question = ExpertQuestion::create([
            'question' => $input['question'],
            'asker_name' => $input['asker_name'] ?? null,
            'asker_email' => $input['asker_email'] ?? null,
            'status' => 'queued',
        ]);

        return $this->processQueued($question->id);
    }

    public function processQueued(int $expertQuestionId): ExpertQuestion
    {
        $question = ExpertQuestion::findOrFail($expertQuestionId);
        $question->update(['status' => 'researching']);

        $job = AiJob::create([
            'type' => 'ask_expert',
            'status' => 'running',
            'started_at' => now(),
            'current_agent' => 'AskExpert',
            'input' => ['expert_question_id' => $question->id],
        ]);

        try {
            $askCfg = config('ai_content_engine.ask_expert', []);
            $useTavily = (bool) ($askCfg['use_tavily_search'] ?? false);
            $llmProvider = strtolower((string) ($askCfg['llm_provider'] ?? 'deepseek'));
            if (! $this->llm->isProviderReady($llmProvider)) {
                $llmProvider = null; // fall back to global AI_CONTENT_LLM_PROVIDER
            }

            $bundle = $this->research->research(
                $question->question.' Angola negócios empreendedorismo',
                null,
                false,
                [
                    'skip_tavily' => ! $useTavily,
                    'skip_news' => ! $useTavily,
                    'use_duckduckgo' => (bool) ($askCfg['use_duckduckgo'] ?? true),
                    'min_trust_score' => (int) ($askCfg['min_trust_score'] ?? 40),
                    'max_sources' => (int) ($askCfg['max_sources'] ?? 10),
                ]
            );

            $cta = config('ai_content_engine.pipeline.brand_cta');
            $findingsForPrompt = array_map(static function (array $f): array {
                return [
                    'title' => $f['title'] ?? null,
                    'url' => $f['url'] ?? null,
                    'snippet' => $f['snippet'] ?? ($f['content'] ?? null),
                    'trust_score' => $f['trust_score'] ?? null,
                    'provider' => $f['provider'] ?? null,
                ];
            }, array_slice($bundle['findings'] ?? [], 0, 12));

            $answer = $this->llm->chatJson([
                [
                    'role' => 'system',
                    'content' => <<<PROMPT
És o especialista SIGESC para empresários em Angola.

REGRAS ANTI-ALUCINAÇÃO (obrigatórias):
1) Usa APENAS factos suportados pelas fontes em "findings" / "research_summary".
2) Nunca inventes leis, taxas, datas, números, nomes de instituições ou URLs.
3) Se as fontes forem insuficientes, diz claramente o que falta e orienta onde confirmar (AGT, MINFIN, BNA, GUE, etc.).
4) Cada passo prático importante deve citar a fonte com URL quando existir: (fonte: URL).
5) Prefere fontes oficiais (.gov.ao, AGT, MINFIN, BNA, INAPEM). Ignora conteúdo irrelevante.
6) Resposta em português de Angola, guia viável passo a passo (HTML semântico: h2, ol/ul, p, strong).
7) No final do answer_html, um parágrafo curto com CTA natural ao SIGESC (sem spam).
8) Se mencionares o SIGESC como software de faturação/gestão, inclui o n.º de certificação AGT FE/323/AGT/2026.
CTA de referência: {$cta}

JSON obrigatório:
{
  "answer_html":"",
  "quality_score":0-100,
  "should_become_article":false,
  "suggested_title":"",
  "category":"",
  "keywords":[],
  "summary":"",
  "uncertainty_notes":""
}
quality_score deve refletir confiança nas fontes (baixo se poucas fontes oficiais).
PROMPT
                ],
                [
                    'role' => 'user',
                    'content' => json_encode([
                        'question' => $question->question,
                        'research_summary' => $bundle['summary'],
                        'findings' => $findingsForPrompt,
                        'avg_trust_score' => $bundle['avg_trust_score'],
                        'providers_used' => $bundle['providers'],
                    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                ],
            ], null, 0.2, null, $llmProvider);

            $quality = (float) ($answer['quality_score'] ?? 0);
            $shouldConvert = (bool) ($answer['should_become_article'] ?? false) && $quality >= 75;

            $question->update([
                'answer_html' => $answer['answer_html'] ?? '<p>Não foi possível formular uma resposta confiável neste momento.</p>',
                'quality_score' => $quality,
                'research' => [
                    'from_cache' => $bundle['from_cache'],
                    'avg_trust_score' => $bundle['avg_trust_score'],
                    'providers' => $bundle['providers'],
                    'summary' => $bundle['summary'],
                    'findings' => $bundle['findings'],
                ],
                'status' => 'answered',
                'convert_to_article' => $shouldConvert,
            ]);

            if ($shouldConvert) {
                $article = $this->convertToArticle($question, $answer);
                $question->update([
                    'article_id' => $article->id,
                    'status' => 'converted',
                ]);

                // Already inside a queue worker — plain dispatch is enough.
                ProcessArticlePipeline::dispatch($article->id);
            }

            $fresh = $question->fresh(['article']);
            $this->mailer->notifyAnswer($fresh);
            try {
                event(new ExpertAnswerReady($fresh));
            } catch (\Throwable $e) {
                \Illuminate\Support\Facades\Log::warning('AskExpert broadcast failed', ['error' => $e->getMessage()]);
            }

            $job->update([
                'status' => 'completed',
                'finished_at' => now(),
                'progress' => 100,
                'output' => [
                    'expert_question_id' => $question->id,
                    'quality_score' => $quality,
                    'converted' => $shouldConvert,
                ],
            ]);

            $this->logger->info('AskExpert answered', $job, $question->article, 'AskExpert', [
                'quality' => $quality,
                'converted' => $shouldConvert,
            ]);
        } catch (\Throwable $e) {
            $question->update(['status' => 'rejected']);
            $job->update([
                'status' => 'failed',
                'error' => $e->getMessage(),
                'finished_at' => now(),
            ]);
            $this->logger->error($e->getMessage(), $job, null, 'AskExpert');

            try {
                event(new ExpertAnswerReady($question->fresh(['article'])));
            } catch (\Throwable) {
                // Broadcasting must not hide the original failure.
            }

            throw $e;
        }

        return $question->fresh(['article']);
    }

    /**
     * @param  array<string, mixed>  $answer
     */
    protected function convertToArticle(ExpertQuestion $question, array $answer): Article
    {
        $title = $answer['suggested_title'] ?: Str::limit($question->question, 90, '');
        $category = Category::firstOrCreate(
            ['slug' => Str::slug($answer['category'] ?? 'gestao')],
            ['name' => $answer['category'] ?? 'Gestão', 'is_active' => true]
        );

        $article = Article::create([
            'title' => $title,
            'slug' => Article::uniqueSlug($title),
            'status' => Article::STATUS_DISCOVERED,
            'priority' => 2,
            'excerpt' => $answer['summary'] ?? null,
            'category_id' => $category->id,
            'focus_keyword' => $answer['keywords'][0] ?? null,
            'author_name' => config('ai_content_engine.author.name'),
            'author_role' => config('ai_content_engine.author.role'),
            'author_avatar' => config('ai_content_engine.author.avatar'),
            'pipeline_meta' => [
                'from_expert_question' => $question->id,
                'seed_answer' => $answer,
            ],
        ]);

        foreach ($answer['keywords'] ?? [] as $i => $keyword) {
            $article->keywords()->create([
                'keyword' => $keyword,
                'type' => $i === 0 ? 'focus' : 'secondary',
                'score' => max(10, 100 - ($i * 10)),
            ]);
        }

        return $article;
    }
}
