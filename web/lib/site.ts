import type { Metadata } from 'next';

/** Single source of truth for name, city, and URLs. Schema, metadata, footer, and contact all read from here. */
export const SITE = {
  url: 'https://www.dratlanta.org',
  name: 'Dr. Atlanta Cosmetic Dentistry',
  shortName: 'Dr. Atlanta',
  legalName: 'Smiles by Dr. Atlanta',
  doctor: 'Dr. Atlanta',
  email: 'info@dratlanta.org',
  city: 'Lawrenceville',
  region: 'GA',
  county: 'Gwinnett County',
  licenseLookup: 'https://gadch.mylicense.com/verification/',
  school: 'USC Herman Ostrow School of Dentistry',
  /** Set to an ISO date only after our doctor has actually read and approved the clinical copy. Until then no page claims a review. */
  clinicalReview: null as string | null,
  instagram: 'https://www.instagram.com/dr.atlanta',
  ogImage: '/og/default.jpg',
} as const;

type PageMeta = { title: string; description: string; path: string; image?: string; noindex?: boolean };

/** Per-page metadata: absolute title, canonical, Open Graph, and Twitter card in one call. */
export function pageMeta({ title, description, path, image = SITE.ogImage, noindex = false }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE.name,
      locale: 'en_US',
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: `${SITE.doctor}, ${SITE.name}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
