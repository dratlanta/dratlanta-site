/**
 * Single source of truth for porcelain veneer packages, inclusions, and monthly figures.
 * Edit prices and monthly lines here; pages, sliders, metadata, and schema all read from this file.
 *
 * All figures are starting-at amounts, pending an in-office exam.
 * TODO: A written guarantee or warranty would strengthen the offer if the owner approves one.
 * Do not publish a guarantee until it is confirmed.
 */

/** Owner-supplied Invisalign pre-qualification link. Swap here if the program URL changes. */
export const HFD_PREQUAL_URL = 'https://prequal.gohfd.com/dentalemergencycenter?programCode=CUS-ALIGN-INV-PRM-03';

export const INCLUSIONS = [
  'Complimentary in-office exam and smile consultation',
  'Digital smile design and planning',
  'Temporaries',
  'Porcelain veneer placement',
  'Bite adjustments',
] as const;

export type PackageId = 'signature-full-arch' | 'full-mouth-signature';

export type VeneerPackage = {
  id: PackageId;
  name: string;
  summary: string;
  startingAt: number;
  monthly: number;
  monthlyLine: string;
};

/** Rendered packages. Keep this list to confirmed tiers only. */
export const PACKAGES: VeneerPackage[] = [
  {
    id: 'signature-full-arch',
    name: 'Signature Full Arch',
    summary: 'Up to 10 porcelain veneers on one arch',
    startingAt: 12900,
    monthly: 358,
    monthlyLine: 'as low as about $358/month with an approved monthly payment option',
  },
  {
    id: 'full-mouth-signature',
    name: 'Full-Mouth Signature',
    summary: 'Upper and lower arches, porcelain veneers',
    startingAt: 23900,
    monthly: 663,
    monthlyLine: 'as low as about $663/month with an approved monthly payment option',
  },
  // TODO: Entry porcelain tier — TBD by the owner. Do not invent a third price.
  // {
  //   id: 'entry-porcelain',
  //   name: '',
  //   summary: '',
  //   startingAt: 0,
  //   monthly: 0,
  //   monthlyLine: '',
  // },
];

export const SIGNATURE = PACKAGES[0];
export const FULL_MOUTH = PACKAGES[1];

export const STARTING_NOTE =
  'Starting at, pending an in-office exam. Additional care, if needed, is identified at the exam and quoted in writing before treatment begins.';

export function formatUsd(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function startingAtLabel(pkg: VeneerPackage) {
  return `Starting at ${formatUsd(pkg.startingAt)}`;
}
