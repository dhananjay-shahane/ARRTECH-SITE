'use client';

import React from 'react';
import { CONTACT_PHONE } from '@/lib/site-config';

const WHATSAPP_NUMBER = CONTACT_PHONE.replace(/[^0-9]/g, '');
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi ARRTECH, I would like to discuss a software or IT project.'
)}`;

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ARRTECH on WhatsApp"
      className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-[55] group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white p-3.5 sm:px-4 sm:py-3 shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.55)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-6 h-6 shrink-0 relative z-10"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.109-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.266-.297.594-.375.797-.375.203 0 .391 0 .563.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.313-.141.625.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.219.797-.922 1.016-1.234.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="hidden sm:inline font-bold text-sm tracking-wide relative z-10 whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};
