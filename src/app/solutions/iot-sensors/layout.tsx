import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'IoT Sensor Systems',
  description: 'Industrial-grade sensors for environmental monitoring, predictive maintenance, and smart automation. LoRaWAN, WiFi, and cellular connectivity.',
  path: '/solutions/iot-sensors',
});

export default function SolutionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
