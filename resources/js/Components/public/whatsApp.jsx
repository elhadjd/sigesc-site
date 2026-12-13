import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { SIGESC_WHATSAPP_URL } from '@/services/public/domains';

export default function WhatsAppButton() {
    return (
        <a
            href={SIGESC_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a equipa SIGESC no WhatsApp"
            className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:bg-emerald-500"
        >
            <FaWhatsapp className="h-6 w-6" />
        </a>
    );
}
