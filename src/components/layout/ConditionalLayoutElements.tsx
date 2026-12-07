"use client";

import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';

export function ConditionalNavbar() {
  const pathname = usePathname();
  if (pathname.startsWith('/otp')) return null;
  return <Navbar />;
}

export function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname.startsWith('/otp')) return null;
  return <Footer />;
}

export function ConditionalWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith('/otp')) return null;
  return <WhatsAppFloat />;
}
