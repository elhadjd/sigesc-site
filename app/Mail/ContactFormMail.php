<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactFormMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * @var array<string, mixed>
     */
    public array $contact;

    /**
     * @param  array<string, mixed>  $contact
     */
    public function __construct(array $contact)
    {
        $this->contact = $contact;
    }

    public function envelope(): Envelope
    {
        $typeLabel = match ($this->contact['lead_type'] ?? 'contact') {
            'demo' => 'Pedido de Demonstração',
            'partner' => 'Candidatura Parceiro (40.000 Kz)',
            'freelancer' => 'Candidatura Freelancer (30%)',
            'pricing' => 'Proposta Comercial / Planos',
            'hardware' => 'Cotação Equipamentos POS',
            'desktop' => 'Pedido Instalador Desktop / Offline',
            default => 'Contacto Comercial',
        };

        $productSuffix = ! empty($this->contact['product_slug'])
            ? ' · '.strtoupper((string) $this->contact['product_slug'])
            : '';

        $replyTo = [];
        if (! empty($this->contact['email']) && filter_var($this->contact['email'], FILTER_VALIDATE_EMAIL)) {
            $visitorName = trim(($this->contact['name'] ?? '').' '.($this->contact['surname'] ?? ''));
            $replyTo[] = new Address((string) $this->contact['email'], $visitorName ?: 'Visitante SIGESC');
        }

        return new Envelope(
            subject: "[SIGESC Site] {$typeLabel}{$productSuffix}",
            replyTo: $replyTo,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.newContact',
            with: $this->contact,
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
