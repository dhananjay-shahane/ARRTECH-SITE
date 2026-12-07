import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication Portal',
  robots: {
    index: false,
    follow: false,
  },
};

export default function OtpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
