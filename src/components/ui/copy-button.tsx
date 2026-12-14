'use client';

import { useState } from 'react';
import { buttonBase } from '@/components/ui/button-link';

interface CopyButtonProps {
  getText: () => string;
  children: string;
}

/** Copies text and says whether it worked. */
export function CopyButton({ getText, children }: CopyButtonProps) {
  const [message, setMessage] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setMessage('Skopiowano do schowka.');
    } catch {
      setMessage(
        'Przeglądarka zablokowała schowek. Zaznacz tekst na stronie i skopiuj go ręcznie.',
      );
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <button
        type="button"
        onClick={copy}
        className={`${buttonBase} bg-ziemia text-mgla hover:bg-mech`}
      >
        {children}
      </button>
      <p role="status" className="text-lupek">
        {message}
      </p>
    </div>
  );
}
