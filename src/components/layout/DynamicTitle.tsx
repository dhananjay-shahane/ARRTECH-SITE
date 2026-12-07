'use client';

import { useEffect, useRef } from 'react';

export function DynamicTitle() {
  const savedTitle = useRef<string>('');

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        if (!document.title.startsWith('Come Back |')) {
          savedTitle.current = document.title;
        }
        document.title = 'Come Back | ARRTECH APPS AND DATA SOLUTIONS';
      } else if (savedTitle.current) {
        document.title = savedTitle.current;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return null;
}
