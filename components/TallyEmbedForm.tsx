'use client';

import { useCallback, useEffect, useState } from 'react';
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
  initialHeight?: number;
  className?: string;
}

export default function TallyEmbedForm({
  title = 'Noida Estate Property Form',
  initialHeight = 740,
  className = '',
}: TallyEmbedFormProps) {
  const [loaded, setLoaded] = useState(false);

  const initTallyEmbeds = useCallback(() => {
    if (typeof window !== 'undefined' && typeof window.Tally?.loadEmbeds === 'function') {
      window.Tally.loadEmbeds();
    }
  }, []);

  useEffect(() => {
    const scriptSrc = 'https://tally.so/widgets/embed.js';
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptSrc}"]`
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'tally-embed-script';
      script.src = scriptSrc;
      script.async = true;
      script.onload = initTallyEmbeds;
      document.body.appendChild(script);
    } else {
      initTallyEmbeds();
    }

    // Retry briefly in case the script finishes evaluating right after mount
    const retryTimer = window.setTimeout(initTallyEmbeds, 250);
    // Clear loader if SSR iframe already finished loading before React hydrated
    const loaderFallbackTimer = window.setTimeout(() => setLoaded(true), 1200);

    const handleMessage = (event: MessageEvent) => {
      if (typeof event.origin !== 'string' || !event.origin.includes('tally.so')) {
        return;
      }
      try {
        const raw = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (raw && raw.event === 'Tally.FormLoaded') {
          setLoaded(true);
          initTallyEmbeds();
        }
      } catch {
        // Ignore non-JSON postMessage payloads (e.g. iframeResizer messages)
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.clearTimeout(retryTimer);
      window.clearTimeout(loaderFallbackTimer);
      window.removeEventListener('message', handleMessage);
    };
  }, [initTallyEmbeds]);

  const handleFrameLoad = () => {
    setLoaded(true);
    initTallyEmbeds();
  };

  return (
    <div className={`relative w-full ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 flex items-center justify-center gap-2 py-12 text-xs font-medium text-slate-500"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#0F4C3A]" />
          <span>Loading form…</span>
        </div>
      )}
      <iframe
        src={TALLY_EMBED_URL}
        title={title}
        width="100%"
        height={initialHeight}
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        onLoad={handleFrameLoad}
        className="relative z-10 block w-full border-0 bg-transparent"
      />
    </div>
  );
}
