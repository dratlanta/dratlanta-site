'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { captureAttribution, withAttributionParams } from '@/lib/attribution';

/**
 * GoHighLevel (LeadConnector) embed. Works for a form (/widget/form/ID) or a booking
 * calendar (/widget/booking/ID). Set NEXT_PUBLIC_GHL_EMBED_URL to switch; the default is
 * the practice's existing form. Planner answers must never be placed in URLs.
 */
const DEFAULT_URL = 'https://api.leadconnectorhq.com/widget/form/wtuNzSpAh2gkIymLtKwn';
const EMBED_URL = process.env.NEXT_PUBLIC_GHL_EMBED_URL || DEFAULT_URL;

export default function GhlBooking({ minHeight = 640 }: { prefill?: Record<string, string>; minHeight?: number }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(minHeight);
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [embedReady, setEmbedReady] = useState(false);

  const id = EMBED_URL.split('/').filter(Boolean).pop() ?? 'ghl';

  // Ads land on /consultation/ itself. Capture that URL, then put the stored
  // values on the iframe src before the form asks the parent for query params.
  useEffect(() => {
    const fallback = window.setTimeout(() => setEmbedReady(true), 2500);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!embedReady) return;
    captureAttribution();
    setSrc(withAttributionParams(EMBED_URL));
  }, [embedReady]);

  // GHL's embed script posts {formId, height}; mirror it so the frame never scrolls internally.
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      try {
        const origin = new URL(e.origin);
        if (origin.protocol !== 'https:' || !['leadconnectorhq.com', 'msgsndr.com'].some(domain => origin.hostname === domain || origin.hostname.endsWith(`.${domain}`))) return;
      } catch { return; }
      const d = e.data;
      const h = Array.isArray(d) ? Number(d[1]) : typeof d === 'object' && d ? Number(d.height ?? d.h) : NaN;
      if (Number.isFinite(h) && h > 200) setHeight(Math.max(minHeight, Math.ceil(h)));
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [minHeight]);

  return (
    <div className={`ghl ${loaded ? 'is-loaded' : ''}`}>
      {src && (
        <iframe
          ref={frame}
          src={src}
          id={`inline-${id}`}
          title="Photo estimate intake"
          style={{ width: '100%', height, border: 'none', display: 'block', borderRadius: 6 }}
          scrolling="no"
          data-layout='{"id":"INLINE"}'
          data-trigger-type="alwaysShow"
          data-activation-type="alwaysActivated"
          data-deactivation-type="neverDeactivate"
          data-form-id={id}
          data-form-name="Photo estimate intake"
          onLoad={() => setLoaded(true)}
        />
      )}
      <noscript>
        <p className="small"><a className="link" href={EMBED_URL}>Open the photo estimate form</a></p>
      </noscript>
      <Script
        src="https://link.msgsndr.com/js/form_embed.js"
        strategy="afterInteractive"
        onLoad={() => setEmbedReady(true)}
        onError={() => setEmbedReady(true)}
      />
    </div>
  );
}
  
