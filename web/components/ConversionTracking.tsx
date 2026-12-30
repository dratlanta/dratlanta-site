'use client';

import { useEffect } from 'react';
import Script from 'next/script';

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || '';
const GOOGLE_ADS_FORM_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL?.trim() || '';
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID?.trim() || '';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || '';

const ADS_ID_OK = /^AW-[A-Za-z0-9]+$/.test(GOOGLE_ADS_ID);
const ADS_LABEL_OK = /^[A-Za-z0-9_-]+$/.test(GOOGLE_ADS_FORM_LABEL);
const TIKTOK_OK = /^[A-Za-z0-9]+$/.test(TIKTOK_PIXEL_ID);
const META_OK = /^[0-9]+$/.test(META_PIXEL_ID);

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  ttq?: { track: (event: string, payload?: Record<string, unknown>) => void };
  fbq?: (...args: unknown[]) => void;
};

function allowedGhlOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    if (url.protocol !== 'https:') return false;
    return ['leadconnectorhq.com', 'msgsndr.com', 'gohighlevel.com'].some(
      (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),
    );
  } catch {
    return false;
  }
}

/**
 * LeadConnector form embeds post this after a successful submit:
 * ["set-sticky-contacts", "_ud", "<contact JSON>", locationId, fingerprint]
 * A second message uses the iframe id instead of "_ud"; ignore that one.
 * Confirmed in the live widget bundle for form wtuNzSpAh2gkIymLtKwn (Br7zC-Pj.js).
 */
function isLeadConnectorSubmit(data: unknown): data is [string, string, string, ...unknown[]] {
  if (!Array.isArray(data) || data[0] !== 'set-sticky-contacts' || data[1] !== '_ud') return false;
  if (typeof data[2] !== 'string') return false;
  const payload = data[2].trim();
  return payload.startsWith('{') && payload.endsWith('}');
}

function pushDataLayer(event: string) {
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event });
}

function fireLeadEvents() {
  const w = window as TrackingWindow;
  pushDataLayer('generate_lead');
  if (typeof w.gtag === 'function') {
    w.gtag('event', 'generate_lead');
    if (ADS_ID_OK && ADS_LABEL_OK) {
      w.gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_FORM_LABEL}` });
    }
  }
  if (TIKTOK_OK && w.ttq && typeof w.ttq.track === 'function') w.ttq.track('SubmitForm');
  if (META_OK && typeof w.fbq === 'function') w.fbq('track', 'Lead');
}

function firePhoneClick() {
  const w = window as TrackingWindow;
  pushDataLayer('phone_click');
  if (typeof w.gtag === 'function') w.gtag('event', 'phone_click');
  if (TIKTOK_OK && w.ttq && typeof w.ttq.track === 'function') w.ttq.track('ClickButton');
  if (META_OK && typeof w.fbq === 'function') w.fbq('track', 'Contact');
}

export default function ConversionTracking() {
  useEffect(() => {
    const seen = new Set<string>();
    const onMessage = (event: MessageEvent) => {
      if (!allowedGhlOrigin(event.origin) || !isLeadConnectorSubmit(event.data)) return;
      const fingerprint = typeof event.data[4] === 'string' && event.data[4] ? event.data[4] : event.data[2];
      if (seen.has(fingerprint)) return;
      seen.add(fingerprint);
      fireLeadEvents();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      try {
        if (new URL(link.href, window.location.href).protocol === 'tel:') firePhoneClick();
      } catch { /* ignore malformed hrefs */ }
    };
    window.addEventListener('message', onMessage);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  return (
    <>
      {ADS_ID_OK && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
          <Script id="google-ads-gtag" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}', { conversion_linker: true });
          `}</Script>
        </>
      )}
      {TIKTOK_OK && (
        <Script id="tiktok-pixel" strategy="afterInteractive">{`
          !function (w, d, t) {
            w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript";n.async=!0;n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
            ttq.load('${TIKTOK_PIXEL_ID}');
            ttq.page();
          }(window, document, 'ttq');
        `}</Script>
      )}
      {META_OK && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}</Script>
      )}
    </>
  );
}
