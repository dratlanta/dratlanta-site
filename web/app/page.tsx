import Link from 'next/link';
import Hero from '@/components/Hero';
import PaymentSlider from '@/components/PaymentSlider';
import CompareSlider from '@/components/CompareSlider';
import CaseMarquee from '@/components/CaseMarquee';
import PrequalLink from '@/components/PrequalLink';
import JsonLd from '@/components/JsonLd';
import { pageMeta } from '@/lib/site';
import { pageGraph } from '@/lib/schema';
import { FULL_MOUTH, SIGNATURE, formatUsd } from '@/lib/packages';

const META = {
  title: 'Veneers & Smile Makeovers in Metro Atlanta | Dr. Atlanta',
  description: `Porcelain veneers and smile makeovers by Dr. Atlanta, a licensed dentist serving metro Atlanta from Lawrenceville, GA. Signature Full Arch starting at ${formatUsd(SIGNATURE.startingAt)}, ${SIGNATURE.monthlyLine}.`,
  path: '/',
};
export const metadata = pageMeta(META);

export default function Home() {
  return (
    <>
      <JsonLd data={pageGraph({ path: META.path, name: META.title, description: META.description })} />
      <Hero />

      {/* Transformations, near the top */}
      <section className="on-ink band">
        <div className="wrap grid">
          <div className="c-1-8">
            <CompareSlider
              before="/photos/cases/case07-before.webp"
              after="/photos/cases/case07-after.webp"
              alt="Smile Transformation before and after"
              ratio="4 / 5"
            />
          </div>
          <div className="c-9-13" style={{ alignSelf: 'center' }}>
            <h2>Smile Transformation</h2>
            <p className="lede" style={{ marginTop: 16 }}>Before and after. Drag the line to look closer.</p>
            <p style={{ marginTop: 24 }}><Link className="btn" href="/results/">See every transformation</Link></p>
          </div>
        </div>
        <CaseMarquee />
      </section>

      {/* Package pricing, monthly first */}
      <section className="band">
        <div className="wrap grid">
          <div className="c-1-5">
            <h2>Starting at, monthly first.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              Signature Full Arch is {SIGNATURE.monthlyLine}. Starting at {formatUsd(SIGNATURE.startingAt)}.
              Full-Mouth Signature starts at {formatUsd(FULL_MOUTH.startingAt)}, {FULL_MOUTH.monthlyLine}.
            </p>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <PrequalLink className="btn solid" label="See if you qualify" />
              <Link className="btn" href="/consultation/">Get a photo estimate</Link>
            </div>
            <p style={{ marginTop: 18 }}><Link className="link" href="/pricing/">See both packages</Link></p>
          </div>
          <div className="c-7-13">
            <PaymentSlider />
          </div>
        </div>
      </section>
    </>
  );
}
