<?php

namespace App\Support;

class ConferenceMedia
{
    public const HERO_SRC = '/img/comercial/sistema-telefonia-cloud-voip-central-chamadas-comercial-sigesc.png';

    public static function all(): array
    {
        return [
            [
                'key' => 'telefonia-cloud',
                'src' => self::HERO_SRC,
                'title' => 'Telefonia na Cloud VoIP & Linhas Empresariais',
                'alt' => 'Consola de Telefonia na Cloud VoIP, linhas telefónicas empresariais e histórico de chamadas no SIGESC Comercial',
                'summary' => 'Gira linhas telefónicas empresariais, operadores autorizados, softphone WebRTC no navegador, carteira e relatórios de consumo.',
            ],
            [
                'key' => 'conferencia-sala',
                'src' => '/img/comercial/chamadas-voip-salas-videoconferencia-equipa-clientes-sigesc.png',
                'title' => 'Chamadas de Rede & Salas de Videoconferência HD',
                'alt' => 'Central de chamadas internas e salas de videoconferência HD com convite por WhatsApp no SIGESC Comercial',
                'summary' => 'Efetue chamadas diretas entre colegas e crie salas de videoconferência com sala de espera controlada e convite imediato via WhatsApp.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return self::HERO_SRC;
    }
}
