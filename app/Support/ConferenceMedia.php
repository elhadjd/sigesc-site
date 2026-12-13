<?php

namespace App\Support;

class ConferenceMedia
{
    public static function all(): array
    {
        return [
            [
                'key' => 'sala',
                'src' => '/img/comercial/conferencia-sala.png',
                'title' => 'Sala de Videoconferência HD no Navegador',
                'alt' => 'Sala de videoconferência integrada ao SIGESC Comercial com vídeo, áudio e partilha de ecrã',
                'summary' => 'Reuniões de equipa e demonstrações a clientes com partilha de ecrã, gravação e link externo sem registo.',
            ],
            [
                'key' => 'chamadas',
                'src' => '/img/comercial/chamadas.png',
                'title' => 'Central de Chamadas e Salas Agendadas',
                'alt' => 'Gestão de chamadas internas e salas de conferência no SIGESC Comercial',
                'summary' => 'Crie salas instantâneas, agende reuniões comerciais e efetue chamadas diretas entre colegas da empresa.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return '/img/comercial/conferencia-sala.png';
    }
}
