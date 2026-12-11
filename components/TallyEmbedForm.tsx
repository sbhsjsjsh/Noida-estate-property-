'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export const TALLY_EMBED_URL =
  'https://tally.so/embed/5XdkDv?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

interface TallyEmbedFormProps {
  title?: string;
  minHeight?: number;
  className?: string;
}

export default function TallyEmbedForm({
  title = 'Noida Estate Property Requirement Form',
  minHeight = 480,
  className = '',
}: TallyEmbedFormProps) {
  const [loaded, setLoaded] = useState(false);
  const [frameHeight, setFrameHeight] = useState<number>(minHeight);

  useEffect(() => {
    const scriptSrc = 'https://tally.so/widgets/embed.js';
    const triggerLoad = () => {
      if (typeof window.Tally?.loadEmbeds === 'function') {
        window.Tally.loadEmbeds();
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptSrc}"]`
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = scriptSrc;
      script.async = true;
      script.onload = triggerLoad;
      document.body.appendChild(script);
    } else {
      triggerLoad();
    }

    const handleMessage = (event: MessageEvent) => {
      if (typeof event.origin !== 'string' || !event.origin.includes('tally.so')) {
        return;
      }
      try {
        const raw = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (raw && raw.event === 'Tally.FormLoaded') {
          setLoaded(true);
        }
        if (raw && typeof raw.payload?.height === 'number' && raw.payload.height > 200) {
          setFrameHeight(Math.max(minHeight, Math.ceil(raw.payload.height) + 16));
        }
      } catch {
        // Ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [minHeight]);

  return (
    <div className={`relative w-full ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center gap-2 rounded-lg bg-[#F8F9FA]/90 py-10 text-xs font-medium text-slate-500"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#0F4C3A]" />
          <span>Loading property enquiry form…</span>
        </div>
      )}
      <iframe
        src={TALLY_EMBED_URL}
        data-tally-src={TALLY_EMBED_URL}
        title={title}
        width="100%"
        height={frameHeight}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className="w-full border-0 bg-transparent"
      />
    </div>
  );
}
