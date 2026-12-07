import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollReveal, StaggerReveal } from '@/components/scroll-reveal';
import { PlatformMockup } from '@/components/platform-mockup';
import { EcosystemPanel, InvestmentPanel, SynthesisPanel, RiskPanel } from '@/components/platform-visuals';

export const metadata: Metadata = {
  title: 'Casimir Intelligence: Defense S&T Co-Investment Platform',
  description: 'Casimir Intelligence maps S&T ecosystems, tracks VC flows, synthesizes AI-powered intelligence briefs, and surfaces co-investment opportunities, zero-code and fully auditable. Purpose-built for U.S. Space Force Task Force Futures.',
  alternates: { canonical: 'https://www.casimirsystems.com/platform' },
};

const FEATURES = [
  {
    eyebrow: 'Module 01 · Ecosystem',
    question: '“Who is building what, and who is funding them?”',
    title: 'S&T Ecosystem Mapping',
    desc: 'Query the full commercial innovation landscape. Casimir Intelligence synthesizes patent filings, funding rounds, government contracts, and academic research into a dynamic, queryable network graph.',
    points: [
      'Designed to synthesize data from public and licensed sources',
      'Company-investor-technology relationship mapping',
      'TRL scoring with DoD-standard methodology (TRL 1–9)',
      'Exportable ecosystem snapshots for briefings',
    ],
  },
  {
    eyebrow: 'Module 02 · Capital',
    question: '“Where should the next RDT&E dollar go?”',
    title: 'Co-Investment Decision Support',
    desc: 'Align RDT&E budget priorities with private venture capital flows. Casimir Intelligence surfaces co-investment opportunities mapped directly against Objective Force Design capability themes.',
    points: [
      'Designed to track VC flows across defense-relevant funds',
      'SBIR/STTR pipeline integration and signal scoring',
      'Dual-use technology identification and prioritization',
      'Defensible, evidence-backed investment recommendations',
    ],
  },
  {
    eyebrow: 'Module 03 · Knowledge',
    question: '“What does leadership need to know before Monday’s brief?”',
    title: 'AI Knowledge Synthesis',
    desc: 'Claude-powered synthesis engine converts raw entity and signal data into structured intelligence briefs, automatically theme-tagged, source-attributed, and ready to brief to leadership.',
    points: [
      'Anthropic Claude Sonnet AI synthesis engine',
      'Automatic theme tagging across 15 capability domains',
      'Analyst engagement tracking and CRM-style activity logging',
      'Human-in-the-loop review workflow before dissemination',
    ],
  },
  {
    eyebrow: 'Module 04 · Governance',
    question: '“Will every recommendation survive an audit?”',
    title: 'Institutional Risk & Governance',
    desc: 'Every co-investment recommendation is backed by a multi-layer risk gate architecture designed for the DoD acquisition environment. No black boxes: every flag is traceable to a primary source.',
    points: [
      'FOCI exposure screening and classification tracking',
      'CMMC Level 2 readiness scoring per entity',
      'Data handling architecture designed for CUI and FOUO requirements',
      'Full audit trail for contracting officers',
    ],
  },
];

const SECURITY_BADGES = [
  { label: 'NIST 800-171', sub: 'Design target' },
  { label: 'FedRAMP', sub: 'Design target' },
  { label: 'CUI/FOUO', sub: 'Designed for handling' },
  { label: 'CMMC Level 2', sub: 'Built for' },
  { label: 'IL4', sub: 'Design target' },
  { label: 'DISA STIG', sub: 'Design target' },
];

const SBIR_REQS = [
  { req: 'ASOT Data Synthesis', cap: 'Designed to synthesize data from public and licensed sources (government contracts, VC filings, patent databases, and academic research) into a single, queryable intelligence layer.' },
  { req: 'Real-Time VC Flow Tracking', cap: 'Designed to track VC flows across defense-relevant funds, mapped against RDT&E priorities and Objective Force Design themes.' },
  { req: 'AI Knowledge Synthesis', cap: 'Anthropic Claude Sonnet generates structured intelligence briefs per entity, theme-tagged across 15 capability domains, with human-in-the-loop review workflow.' },
  { req: 'Multi-Layer Risk & Governance', cap: 'FOCI screening, CMMC Level 2 readiness, TRL scoring (DoD 1–9 scale), and data handling designed for CUI and FOUO requirements, each with a full, auditable evidence chain.' },
  { req: 'Zero-Code Operational Interface', cap: 'No engineering support required. S&T analysts and contracting officers query, filter, and export briefing packages in minutes, not weeks.' },
  { req: 'Modular, Open Architecture', cap: 'REST API-first design enables integration with existing DoD data environments. Modules deploy independently or as a complete platform stack.' },
];

const TAGS = ['S&T Ecosystem Synthesis', 'Co-Investment Decision Support', 'AI Knowledge Synthesis', 'Claude Sonnet AI Engine', 'ASOT Data Fusion', 'Dual-Use Technology ID', 'FOCI Risk Screening', 'CMMC Readiness Scoring', 'Designed for CUI/FOUO Handling', 'Open Architecture', 'Modular Design'];
const TAG_STYLES = [
  { bg: 'rgba(37,99,235,0.07)', color: '#1D4ED8', border: 'rgba(37,99,235,0.15)' },
  { bg: 'rgba(16,185,129,0.07)', color: '#065F46', border: 'rgba(16,185,129,0.15)' },
  { bg: 'rgba(245,158,11,0.07)', color: '#92400E', border: 'rgba(245,158,11,0.15)' },
];

export default function PlatformPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6 lg:px-10 text-center overflow-hidden" style={{ background: '#0B132B' }}>
        <div className="grid-bg absolute inset-0 opacity-40 pointer-events-none" />
        {/* Soft signal-blue glow behind the mockup */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{ bottom: -200, width: 900, height: 500, background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.18) 0%, transparent 65%)' }}
        />
        <div className="relative max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2.5 mb-8">
              <div className="flex items-center gap-1.5 rounded-full px-3.5 py-1" style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#60A5FA]" style={{ fontFamily: 'Inter, sans-serif' }}>Product</span>
              </div>
              <span className="text-[12px]" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'IBM Plex Sans, sans-serif' }}>by</span>
              <span className="text-[12px] font-semibold" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif' }}>Casimir Systems</span>
            </div>
            <h1 className="font-extrabold text-white mb-6 mx-auto" style={{ fontSize: 'clamp(40px,5vw,72px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.03em', lineHeight: 1.08, maxWidth: 900 }}>
              Aligning Private Capital<br /><span style={{ color: '#2563EB' }}>with National Security.</span>
            </h1>
            <p className="text-lg mb-12 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.75 }}>
              A zero-code, fully auditable platform that maps S&T ecosystems, tracks VC flows, and synthesizes AI-powered intelligence briefs, purpose-built for U.S. Space Force Task Force Futures.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-medium text-white transition-all duration-200 hover:-translate-y-px" style={{ background: '#2563EB', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 15 }}>
                Request Access
              </Link>
              <Link href="/solutions" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-medium text-white transition-all duration-200 hover:-translate-y-px" style={{ border: '1px solid rgba(255,255,255,0.25)', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 15 }}>
                View Solutions
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={250}>
            <div className="mt-20 max-w-5xl mx-auto">
              <PlatformMockup />
              <p className="mt-5 text-[12px]" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'IBM Plex Mono, monospace', letterSpacing: '0.05em' }}>
                SAMPLE INTERFACE · ECOSYSTEM MODULE · DEMONSTRATION DATA
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features — alternating light sections */}
      <section className="py-28 lg:py-32 px-6 lg:px-10" style={{ background: '#F8FAFC' }}>
        <div className="max-w-7xl mx-auto">
          {/* Section intro */}
          <ScrollReveal>
            <div className="max-w-3xl mb-24 lg:mb-28">
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#2563EB] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Inside the Platform</div>
              <h2 className="font-bold text-[#0B132B] mb-5" style={{ fontSize: 'clamp(30px,3.4vw,42px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                Four modules. One decision layer.<br />Designed around the analyst.
              </h2>
              <p className="text-[17px] text-[#64748B] m-0" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.8, maxWidth: 640 }}>
                Every screen starts with a question a real analyst asks under real time pressure, then removes
                everything that stands between that question and a defensible answer. No query languages,
                no engineering tickets, no black boxes.
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-28 lg:gap-36">
            {FEATURES.map((f, i) => {
              const Panel = [EcosystemPanel, InvestmentPanel, SynthesisPanel, RiskPanel][i];
              return (
                <ScrollReveal key={i} delay={100}>
                  <div className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
                    <div className="[direction:ltr] lg:col-span-5">
                      <div className="text-[11px] font-semibold tracking-widest uppercase text-[#2563EB] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>{f.eyebrow}</div>
                      <p className="text-[17px] italic mb-4" style={{ color: '#94A3B8', fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.6 }}>{f.question}</p>
                      <h3 className="font-bold text-[#0B132B] mb-5" style={{ fontSize: 30, fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em', lineHeight: 1.25 }}>{f.title}</h3>
                      <p className="text-[16px] text-[#64748B] mb-8" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.8 }}>{f.desc}</p>
                      <div className="flex flex-col gap-3.5">
                        {f.points.map((pt, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <div className="w-[18px] h-[18px] rounded-full bg-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                            <span className="text-[14.5px] text-[#334155]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.65 }}>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="[direction:ltr] lg:col-span-7" style={{ boxShadow: '0 32px 80px rgba(11,19,43,0.16), 0 8px 24px rgba(11,19,43,0.08)', borderRadius: 16 }}>
                      <Panel />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design credo band */}
      <section className="py-24 lg:py-28 px-6 lg:px-10" style={{ background: '#0B132B' }}>
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="text-[11px] font-semibold tracking-widest uppercase mb-8" style={{ color: '#60A5FA', fontFamily: 'Inter, sans-serif' }}>Design Principle</div>
            <p className="font-bold text-white m-0" style={{ fontSize: 'clamp(24px,3vw,36px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em', lineHeight: 1.35 }}>
              Software for high-stakes decisions should <span style={{ color: '#60A5FA' }}>reduce cognitive load</span>, never add to it.
            </p>
            <p className="text-[16px] mt-8 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.8 }}>
              Casimir Intelligence is built by a design-led team with two decades of enterprise UX practice.
              Precision, clarity, and trust are engineered into every screen, because an analyst&rsquo;s attention
              is the scarcest resource in the building.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SBIR / D2P2 context */}
      <section className="py-28 lg:py-32 px-6 lg:px-10" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid lg:grid-cols-2 gap-20 items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5" style={{ background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.2)' }}>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#2563EB]" style={{ fontFamily: 'Inter, sans-serif' }}>Direct-to-Phase II Submission</span>
                  <span className="w-px h-2.5 bg-[rgba(37,99,235,0.2)]" />
                  <span className="text-[11px] text-[#64748B]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>U.S. Space Force · SpaceWERX</span>
                </div>
                <h2 className="font-bold text-[#0B132B] mb-5" style={{ fontSize: 32, fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em', lineHeight: 1.25 }}>Purpose-built for a specific mission requirement.</h2>
                <p className="text-[15px] text-[#64748B] mb-5" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.75 }}>
                  Casimir Intelligence was purpose-built for U.S. Space Force Task Force Futures in response to a Direct-to-Phase II SBIR solicitation, the DoD's fast-track mechanism for companies demonstrating working capability at the time of proposal. Our proposal is submitted; the award decision is pending.
                </p>
                <p className="text-[15px] text-[#64748B] mb-8" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.75 }}>
                  This is a working demonstration of the proposed capability, not a concept sketch. The award decision is pending.
                </p>
                <div className="flex gap-2 flex-wrap">
                  {TAGS.map((tag, i) => {
                    const s = TAG_STYLES[i % 3];
                    return (
                      <span key={i} className="text-[11px] font-medium rounded-full px-2.5 py-1" style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontFamily: 'IBM Plex Sans, sans-serif' }}>{tag}</span>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-semibold tracking-widest uppercase text-[#64748B] mb-5" style={{ fontFamily: 'Inter, sans-serif' }}>Solicitation Requirements → Platform Capabilities</div>
                {SBIR_REQS.map((item, i) => (
                  <div key={i} className="flex gap-4 py-5" style={{ borderBottom: i < SBIR_REQS.length - 1 ? '1px solid #E2E8F0' : 'none' }}>
                    <div className="shrink-0 mt-0.5">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#F0FDF4', border: '1px solid rgba(16,185,129,0.3)' }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#0B132B] mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{item.req}</div>
                      <div className="text-[13.5px] text-[#64748B]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.7 }}>{item.cap}</div>
                    </div>
                  </div>
                ))}
                <div className="mt-6 rounded-xl p-5" style={{ background: '#0B132B' }}>
                  <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>Phase II Feasibility Standard</div>
                  <p className="text-[13px] m-0" style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.7 }}>
                    Direct-to-Phase II requires a functioning capability, not a concept, at the time of proposal. Casimir Intelligence is offered as that working demonstration.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Security */}
      <section className="py-28 lg:py-32 px-6 lg:px-10 text-center" style={{ background: '#0B132B', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="text-[11px] font-semibold tracking-widest uppercase mb-4" style={{ color: '#60A5FA', fontFamily: 'Inter, sans-serif' }}>Security &amp; Compliance</div>
            <h2 className="font-bold text-white mb-5" style={{ fontSize: 'clamp(28px,2.8vw,40px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>Built to operate in the DoD environment.</h2>
            <p className="text-[17px] max-w-xl mx-auto mb-14" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.75 }}>
              Casimir Intelligence is designed to meet the requirements for handling Controlled Unclassified Information in defense acquisition contexts.
            </p>
          </ScrollReveal>
          <StaggerReveal className="flex gap-4 justify-center flex-wrap" staggerMs={80}>
            {SECURITY_BADGES.map((b) => (
              <div key={b.label} className="rounded-xl py-5 px-7 text-center min-w-[140px]" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div className="text-[15px] font-semibold text-white mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{b.label}</div>
                <div className="text-[12px]" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'IBM Plex Sans, sans-serif' }}>{b.sub}</div>
              </div>
            ))}
          </StaggerReveal>
          <ScrollReveal delay={300}>
            <div className="mt-14">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-md font-medium text-white transition-all duration-200 hover:-translate-y-px" style={{ background: '#2563EB', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 15 }}>
                Request Security Documentation
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
