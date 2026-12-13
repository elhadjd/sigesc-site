<?php

namespace App\Jobs;

use App\Models\costumerContact;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class ForwardLeadToSigescCrmJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 4;

    /** @var array<int, int> */
    public array $backoff = [30, 120, 600];

    public int $timeout = 20;

    public function __construct(
        public int $leadId
    ) {}

    public function handle(): void
    {
        $lead = costumerContact::find($this->leadId);
        if (! $lead) {
            return;
        }

        $hasSyncColumns = Schema::hasColumn('costumer_contacts', 'crm_sync_status');
        $webhookUrl = trim((string) config('sigesc.crm.webhook_url', ''));

        if ($webhookUrl === '') {
            if ($hasSyncColumns) {
                $lead->forceFill(['crm_sync_status' => 'skipped'])->saveQuietly();
            }

            return;
        }

        $driver = (string) config('sigesc.crm.payload_driver', 'webhook');
        $token = trim((string) config('sigesc.crm.api_token', ''));
        $secret = trim((string) config('sigesc.crm.webhook_secret', ''));
        $timeout = max(3, (int) config('sigesc.crm.timeout', 10));
        $idempotencyKey = (string) ($lead->uuid ?: Str::uuid()->toString());

        $fullName = trim($lead->name.' '.($lead->surname && $lead->surname !== '-' ? $lead->surname : ''));

        if ($driver === 'site_contacts') {
            $payload = [
                'name' => $fullName ?: $lead->name,
                'email' => $lead->email,
                'phone' => Str::limit((string) $lead->phone, 20, ''),
                'subject' => $this->buildSubject($lead),
                'message' => $lead->message,
                'service' => $lead->product_slug ?: 'sigesc-comercial',
                'serviceType' => $lead->lead_type ?: 'contact',
                'metadata' => [
                    'idempotency_key' => $idempotencyKey,
                    'company_name' => $lead->company_name,
                    'nif' => $lead->nif,
                    'plan_slug' => $lead->plan_slug,
                    'billing_cycle' => $lead->billing_cycle,
                    'source_url' => $lead->source_url,
                    'utm_source' => $lead->utm_source,
                    'utm_medium' => $lead->utm_medium,
                    'utm_campaign' => $lead->utm_campaign,
                    'utm_term' => $lead->utm_term,
                    'utm_content' => $lead->utm_content,
                    'gclid' => $lead->gclid,
                    'fbclid' => $lead->fbclid,
                ],
            ];
        } else {
            $payload = [
                'event' => 'lead.created',
                'idempotency_key' => $idempotencyKey,
                'submitted_at' => optional($lead->created_at)?->toIso8601String() ?? now()->toIso8601String(),
                'source' => 'sisgesc.net',
                'lead' => [
                    'id' => $lead->id,
                    'uuid' => $idempotencyKey,
                    'name' => $fullName ?: $lead->name,
                    'first_name' => $lead->name,
                    'last_name' => $lead->surname,
                    'email' => $lead->email,
                    'phone' => $lead->phone,
                    'company_name' => $lead->company_name,
                    'nif' => $lead->nif,
                    'lead_type' => $lead->lead_type ?: 'contact',
                    'product_slug' => $lead->product_slug,
                    'plan_slug' => $lead->plan_slug,
                    'billing_cycle' => $lead->billing_cycle,
                    'message' => $lead->message,
                ],
                'attribution' => [
                    'source_url' => $lead->source_url,
                    'utm_source' => $lead->utm_source,
                    'utm_medium' => $lead->utm_medium,
                    'utm_campaign' => $lead->utm_campaign,
                    'utm_term' => $lead->utm_term,
                    'utm_content' => $lead->utm_content,
                    'gclid' => $lead->gclid,
                    'fbclid' => $lead->fbclid,
                ],
            ];
        }

        $rawBody = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?: '{}';
        $timestamp = (string) now()->timestamp;

        $headers = [
            'Accept' => 'application/json',
            'Idempotency-Key' => $idempotencyKey,
        ];

        if ($token !== '') {
            $headers['Authorization'] = 'Bearer '.$token;
            if ($driver === 'site_contacts') {
                $headers['key'] = $token;
            }
        }

        if ($secret !== '') {
            $headers['X-Sigesc-Timestamp'] = $timestamp;
            $headers['X-Sigesc-Signature'] = 'sha256='.hash_hmac('sha256', "{$timestamp}.{$rawBody}", $secret);
        }

        try {
            $response = Http::connectTimeout(5)
                ->timeout($timeout)
                ->withHeaders($headers)
                ->withBody($rawBody, 'application/json')
                ->post($webhookUrl);

            $status = $response->status();

            if ($response->successful() || $status === 409) {
                if ($hasSyncColumns) {
                    $lead->forceFill([
                        'crm_sync_status' => 'synced',
                        'crm_attempts' => ((int) $lead->crm_attempts) + 1,
                        'crm_last_http_code' => $status,
                        'crm_last_error' => null,
                        'crm_synced_at' => now(),
                    ])->saveQuietly();
                }

                return;
            }

            $errSnippet = Str::limit(trim($response->body()), 450);

            if (in_array($status, [400, 401, 403, 404, 422], true)) {
                if ($hasSyncColumns) {
                    $lead->forceFill([
                        'crm_sync_status' => 'failed',
                        'crm_attempts' => ((int) $lead->crm_attempts) + 1,
                        'crm_last_http_code' => $status,
                        'crm_last_error' => "HTTP {$status}: {$errSnippet}",
                    ])->saveQuietly();
                }
                Log::warning('SIGESC CRM lead forward rejected (non-retryable)', [
                    'lead_id' => $lead->id,
                    'status' => $status,
                ]);

                return;
            }

            if ($hasSyncColumns) {
                $lead->forceFill([
                    'crm_attempts' => ((int) $lead->crm_attempts) + 1,
                    'crm_last_http_code' => $status,
                    'crm_last_error' => "HTTP {$status}: {$errSnippet}",
                ])->saveQuietly();
            }

            throw new \RuntimeException("SIGESC CRM webhook returned HTTP {$status}");
        } catch (\Throwable $e) {
            if ($hasSyncColumns && $lead->crm_sync_status !== 'failed') {
                $lead->forceFill([
                    'crm_attempts' => ((int) $lead->crm_attempts) + 1,
                    'crm_last_error' => Str::limit($e->getMessage(), 450),
                ])->saveQuietly();
            }

            throw $e;
        }
    }

    protected function buildSubject(costumerContact $lead): string
    {
        $parts = ['Lead sisgesc.net'];
        if ($lead->lead_type) {
            $parts[] = strtoupper($lead->lead_type);
        }
        if ($lead->product_slug) {
            $parts[] = $lead->product_slug;
        }
        if ($lead->company_name) {
            $parts[] = $lead->company_name;
        }

        return implode(' · ', $parts);
    }
}
