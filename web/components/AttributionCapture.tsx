'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/attribution';

/** Invisible first-touch capture. Runs on every page so later form visits still carry the original source. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
