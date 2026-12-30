import Link from 'next/link';
import PaymentSlider from '@/components/PaymentSlider';
import Photo from '@/components/Photo';
import TextScrub from '@/components/TextScrub';
import JsonLd from '@/components/JsonLd';
import Qa, { type QaItem } from '@/components/Qa';
import PageNote from '@/components/PageNote';
import { pageMeta } from '@/lib/site';
import { pageGraph, service, faq } from '@/lib/schema';
import { FULL_MOUTH, INCLUSIONS, PACKAGES, SIGNATURE, STARTING_NOTE, formatUsd } from '@/lib/packages';
import PrequalLink from '@/components/PrequalLink';

const META = {
  title: 'Porcelain Veneer Packages in Metro Atlanta | Dr. Atlanta',
  description: `Signature Full Arch porcelain veneers start at ${formatUsd(SIGNATURE.startingAt)}, ${SIGNATURE.monthlyLine}. Full-Mouth Signature starts at ${formatUsd(FULL_MOUTH.startingAt)}. Pending an in-office exam.`,
  path: '/pricing/',
  image: '/og/pricing.jpg',
};
export const metadata = pageMeta(META);

const QA: QaItem[] = [
  { q: 'How much do veneers cost in metro Atlanta?', text: `Signature Full Arch starts at ${formatUsd(SIGNATURE.startingAt)} for up to ten porcelain veneers on one arch, ${SIGNATURE.monthlyLine}. Full-Mouth Signature starts at ${formatUsd(FULL_MOUTH.startingAt)}. Both figures are pending an in-office exam.`,
    a: `Signature Full Arch starts at ${formatUsd(SIGNATURE.startingAt)} for up to ten porcelain veneers on one arch, ${SIGNATURE.monthlyLine}. Full-Mouth Signature, for the upper and lower arches, starts at ${formatUsd(FULL_MOUTH.startingAt)}. Both are starting-at figures, confirmed after an in-office exam.` },
  { q: 'Why publish a starting price?', text: 'Publishing the starting figure lets you decide whether porcelain veneers fit your life before you talk to anyone. The exam confirms the plan and the written number.',
    a: 'Publishing the starting figure lets you decide whether porcelain veneers fit your life from your couch, at midnight, without talking to anyone. The in-office exam confirms the plan and the written number before anything begins.' },
  { q: 'Will my quote change after the consultation?', text: 'The published figures are starting-at amounts. If your case needs other work first, it is identified at the exam, priced separately in writing, and explained before anything starts.',
    a: 'The published figures are starting-at amounts, pending an in-office exam. If your case needs other work first, such as gum therapy or a filling, it is identified at the exam, priced separately in writing, and explained before anything starts.' },
  { q: 'Can I pay monthly?', text: `Yes. A monthly payment option is available. Signature Full Arch is ${SIGNATURE.monthlyLine}. Full-Mouth Signature is ${FULL_MOUTH.monthlyLine}. You can see if you pre-qualify with no credit pull to check.`,
    a: <>Yes. A monthly payment option is available, subject to approval. Signature Full Arch is {SIGNATURE.monthlyLine}. Full-Mouth Signature is {FULL_MOUTH.monthlyLine}. Checking won&apos;t affect your credit. <PrequalLink className="link" /></> },
  { q: 'What is included?', text: 'Each Signature plan includes a complimentary in-office exam and smile consultation, digital smile design and planning, temporaries, porcelain veneer placement, and bite adjustments. The complimentary exam is the only free item advertised.',
    a: 'Each Signature plan includes a complimentary in-office exam and smile consultation, digital smile design and planning, temporaries, porcelain veneer placement, and bite adjustments. The complimentary exam is the only free item advertised.' },
  { q: 'Does insurance cover veneers?', text: 'Dental insurance generally does not cover cosmetic veneers. Where part of a case is restorative, such as replacing failed work, we help you document it for any benefits you have.',
    a: 'Dental insurance generally does not cover cosmetic veneers. Where part of a case is restorative, correction work especially, we help you document it for any benefits you have.' },
  { q: 'Are cheaper veneers worth it?', text: 'Price differences usually come from material, lab work, and time spent on planning. Composite costs less and lasts fewer years. Very low prices can also mean no exam, no X-rays, or an unlicensed provider.',
    a: <>Price differences usually come from three things: the material, the lab, and the time spent on planning. Composite costs less and lasts fewer years. Very low prices can also mean no exam, no X-rays, or <Link className="link" href="/why-licensed/">someone without a dental license</Link>. Ask what is included before comparing numbers.</> },
];

export default function Pricing() {
  return (
    <>
      <JsonLd data={pageGraph({
        path: META.path, name: META.title, description: META.description,
        extra: [
          service(META.path, 'Signature Full Arch porcelain veneers', 'Up to ten lab-fabricated porcelain veneers on one arch, with a complimentary in-office exam and smile consultation, digital smile design, temporaries, placement, and bite adjustments.', { price: String(SIGNATURE.startingAt), description: `Signature Full Arch, starting at ${formatUsd(SIGNATURE.startingAt)}. Additional charges may be incurred for related services which may be required in individual cases.` }),
          service(`${META.path}full-mouth`, 'Full-Mouth Signature porcelain veneers', 'Porcelain veneers on the upper and lower arches, with a complimentary in-office exam and smile consultation, digital smile design, temporaries, placement, and bite adjustments.', { price: String(FULL_MOUTH.startingAt), description: `Full-Mouth Signature, starting at ${formatUsd(FULL_MOUTH.startingAt)}. Additional charges may be incurred for related services which may be required in individual cases.` }),
          faq(QA.map((x) => [x.q, x.text])),
        ],
      })} />
      <section className="band" style={{ paddingTop: 'clamp(56px, 8vw, 120px)', paddingBottom: 'var(--rhythm-s)' }}>
        <div className="wrap grid">
          <div className="c-1-11">
            <h1>
              <span className="rise"><span>Porcelain veneers,</span></span>
              <span className="rise"><span style={{ ['--d' as string]: '0.1s' }}><em>as low as about ${SIGNATURE.monthly}/month.</em></span></span>
            </h1>
          </div>
          <div className="c-8-13 fade-in" style={{ alignSelf: 'end' }}>
            <p className="lede">
              Signature Full Arch starts at {formatUsd(SIGNATURE.startingAt)}, {SIGNATURE.monthlyLine}.
              Full-Mouth Signature starts at {formatUsd(FULL_MOUTH.startingAt)}. Every figure is starting at, pending an in-office exam,
              and confirmed in writing before treatment begins.
            </p>
            <p style={{ marginTop: 18 }}><PrequalLink className="btn" /></p>
            <p className="small" style={{ marginTop: 10 }}>Monthly payment option. Checking won&apos;t affect your credit. No credit pull to check.</p>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--rhythm)' }}>
        <PaymentSlider />
        <p className="fine" style={{ marginTop: 20 }}>{STARTING_NOTE}</p>
      </section>

      <section className="on-ink band">
        <div className="wrap">
          <div className="grid" style={{ marginBottom: 'clamp(28px, 4vw, 44px)' }}>
            <div className="c-1-6"><h2>Two porcelain packages.</h2></div>
            <div className="c-7-13" style={{ alignSelf: 'end' }}><p className="lede">Lab-made porcelain only. Monthly figures first, then the starting investment.</p></div>
          </div>
          <ol className="dec">
            {PACKAGES.map((pkg, i) => (
              <li key={pkg.id} className="dec-card">
                <span className="dec-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{pkg.name}</h3>
                <p>{pkg.summary}. As low as about {formatUsd(pkg.monthly)}/month with an approved monthly payment option. Starting at {formatUsd(pkg.startingAt)}, pending an in-office exam. <PrequalLink className="link" /></p>
              </li>
            ))}
            <li className="dec-card">
              <span className="dec-n">03</span>
              <h3>What getting started includes</h3>
              <p>Complimentary in-office exam and smile consultation, digital planning, temporaries, placement, and bite adjustments. The exam is the only complimentary item.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="bleed bleed-low">
        <div className="bleed-media" aria-hidden="true">
          <img src="/photos/glasses.webp" alt="" width={1024} height={683} loading="lazy" decoding="async" style={{ objectPosition: '50% 30%' }} />
        </div>
        <div className="wrap grid" style={{ padding: 'var(--rhythm-s) 0' }}>
          <div className="c-1-7">
            <TextScrub className="statement" text="The number on this page is a starting figure. After the exam, the number on the consent form is the number you approve, in writing, before anyone touches a tooth." />
          </div>
        </div>
      </section>

      <section className="on-ink band">
        <div className="wrap grid">
          <div className="c-1-5">
            <h2>What a Signature plan includes.</h2>
            <p className="lede" style={{ marginTop: 20 }}>The dream is a smile designed for your face. The work around it is planned so you can see the result before porcelain is made.</p>
            <div style={{ marginTop: 'clamp(28px, 4vw, 48px)', maxWidth: 420 }}>
              <Photo src="/photos/operatory-light.webp" alt="Our doctor adjusting the operatory light" width={1024} height={1535} ratio="4 / 5" position="50% 30%" sizes="(max-width: 960px) 100vw, 33vw" />
            </div>
          </div>
          <div className="c-6-13">
            <dl className="facts">
              {INCLUSIONS.map((item) => (
                <div key={item}><dt>Included</dt><dd>{item}</dd></div>
              ))}
            </dl>
            <dl className="facts" style={{ marginTop: 40 }}>
              <div><dt>Partial cases</dt><dd>Fewer than a full arch vary too much for one honest starting figure. Quoted in writing at the consultation, before you decide anything.</dd></div>
              <div><dt>Correction work</dt><dd>Quoted after X-rays and an exam, because what is salvageable decides the plan.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="cost" className="band anchor">
        <div className="wrap">
          <div className="grid" style={{ marginBottom: 'clamp(28px, 4vw, 44px)' }}>
            <div className="c-1-6"><h2>What changes the cost of veneers.</h2></div>
            <div className="c-7-13" style={{ alignSelf: 'end' }}><p className="lede">Signature packages have a published starting figure. For smaller and more complex cases, these are the four things a written quote is built from.</p></div>
          </div>
          <ol className="qs">
            <li className="qs-item"><span className="qs-n">01</span><h3 className="qs-q">How many teeth</h3><p className="qs-a">A smile shows six to ten upper teeth. Treating fewer costs less, but the veneers then have to match the natural teeth beside them exactly, which is its own kind of work.</p></li>
            <li className="qs-item"><span className="qs-n">02</span><h3 className="qs-q">The material</h3><p className="qs-a">Lab-made porcelain costs more than composite sculpted in the chair and typically lasts about twice as long. Everything priced on this page is porcelain.</p></li>
            <li className="qs-item"><span className="qs-n">03</span><h3 className="qs-q">What has to happen first</h3><p className="qs-a">Gum treatment, fillings, whitening of the teeth that will not be veneered, or aligners to straighten things. Each is quoted separately so you can see it.</p></li>
            <li className="qs-item"><span className="qs-n">04</span><h3 className="qs-q">Whether it is a correction</h3><p className="qs-a">Replacing failed or over-prepared veneers depends on what is left underneath. That is quoted after X-rays and an exam, never before. <Link className="link" href="/fix-botched-veneers/">How correction works</Link>.</p></li>
          </ol>
        </div>
      </section>

      <section className="on-ink band">
        <div className="wrap">
          <div className="grid" style={{ marginBottom: 'clamp(28px, 4vw, 44px)' }}>
            <div className="c-1-6"><h2>Three ways to pay.</h2></div>
            <div className="c-7-13" style={{ alignSelf: 'end' }}><p className="lede">None of them changes the price of the work.</p></div>
          </div>
          <ol className="dec">
            <li className="dec-card">
              <span className="dec-n">01</span>
              <h3>In full</h3>
              <p>Card, check, or transfer, scheduled around your visits. Nothing is due until you have a written plan you have agreed to.</p>
            </li>
            <li className="dec-card">
              <span className="dec-n">02</span>
              <h3>Monthly payment option</h3>
              <p>An approved monthly payment option can make a Signature plan easier to start. Signature Full Arch is {SIGNATURE.monthlyLine}. Full-Mouth Signature is {FULL_MOUTH.monthlyLine}. <PrequalLink className="link" /> Checking won&apos;t affect your credit.</p>
            </li>
            <li className="dec-card">
              <span className="dec-n">03</span>
              <h3>Insurance, where it applies</h3>
              <p>Cosmetic veneers are generally not covered. Restorative parts of a case sometimes are, and we help you document them. Ask your plan administrator whether health savings funds apply to your situation.</p>
            </li>
          </ol>
          <p className="fine" style={{ marginTop: 32 }}>Monthly payment figures on this site are examples of an approved monthly payment option. Your term and payment are confirmed when the option is approved. Starting-at prices are pending an in-office exam.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="grid" style={{ marginBottom: 'clamp(28px, 4vw, 44px)' }}>
            <div className="c-1-6"><h2>Veneer cost questions, answered plainly.</h2></div>
            <div className="c-7-13" style={{ alignSelf: 'end' }}>
              <p className="lede">Prefer to ask a person? Start with your photos: <a className="link" href="/consultation/#book">Get a 24-hour quote</a>.</p>
            </div>
          </div>
          <Qa items={QA} />
          <div className="btn-row" style={{ marginTop: 36 }}>
            <Link className="btn solid" href="/consultation/">Get your written number</Link>
            <PrequalLink />
            <Link className="btn" href="/veneers/">How porcelain veneers work</Link>
          </div>
        </div>
      </section>

      <PageNote />
    </>
  );
}
