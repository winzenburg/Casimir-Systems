import type { Metadata } from 'next';
import { Shield, Lock, Eye, FileCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Security Posture: Casimir Systems',
  description: 'Security architecture, compliance posture, and data handling practices for Casimir Systems and the Casimir Intelligence platform.',
  alternates: { canonical: 'https://www.casimirsystems.com/security' },
};

const FRAMEWORKS = [
  { label: 'NIST SP 800-171', desc: 'Protecting Controlled Unclassified Information in Nonfederal Systems' },
  { label: 'CMMC Level 2',    desc: 'Cybersecurity Maturity Model Certification, Advanced Practices' },
  { label: 'DFARS 252.204-7012', desc: 'Safeguarding Covered Defense Information and Cyber Incident Reporting' },
  { label: 'CUI / FOUO',     desc: 'Controlled Unclassified Information and For Official Use Only handling' },
  { label: 'OMB M-26-04',    desc: 'Responsible AI use in federal agency decision-making' },
  { label: 'SBIR Data Rights', desc: 'IP protection per DFARS 252.227-7018 and applicable SBIR clauses' },
];

const CONTROLS = [
  {
    icon: Lock,
    title: 'Access Control',
    items: [
      'Role-based access control (RBAC) with least-privilege enforcement',
      'Designed for role-based access and multi-factor authentication on platform access',
      'Session management with configurable timeout policies',
      'Full audit trail on every data access and mutation event',
    ],
  },
  {
    icon: Eye,
    title: 'Data Handling',
    items: [
      'Designed so CUI and FOUO data can be handled in accordance with NIST 800-171',
      'Designed for encryption at rest and in transit',
      'No commingling of government data with commercial analytics systems',
      'Structured retention and deletion policies per contract requirements',
    ],
  },
  {
    icon: Shield,
    title: 'AI / LLM Governance',
    items: [
      'Designed to log LLM inputs and outputs in an auditable record',
      'Model outputs are advisory only, human-in-the-loop for all decisions',
      'No training on government-provided data without explicit authorization',
      'Designed to support OMB M-26-04 AI-use documentation when a contract requires it',
    ],
  },
  {
    icon: FileCheck,
    title: 'Supply Chain & Vendor Risk',
    items: [
      'Authorized software bill of materials (SBOM) maintained for all components',
      'Third-party dependencies reviewed for FOCI exposure and known vulnerabilities',
      'Targeting hosting on FedRAMP-authorized cloud providers',
      'Targeting an incident response plan consistent with DFARS 252.204-7012',
    ],
  },
];

export default function SecurityPage() {
  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      {/* Header */}
      <section data-surface="dark" className="pt-36 pb-20 px-6 lg:px-10" style={{ background: '#0B132B' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-[11px] font-semibold tracking-widest uppercase text-[#5BB4F3] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Trust & Compliance</div>
          <h1 className="text-white font-bold mb-4" style={{ fontSize: 'clamp(28px,3vw,42px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.025em' }}>
            Security Posture
          </h1>
          <p className="max-w-2xl" style={{ color: '#D1D8DE', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 16, lineHeight: 1.75 }}>
            Casimir Systems is designed compliance-first. Security and data handling requirements are not afterthoughts. They are treated as design constraints from the first sprint.
          </p>
        </div>
      </section>

      {/* Compliance Frameworks */}
      <section data-surface="light" className="py-24 lg:py-28 px-6 lg:px-10" style={{ background: '#F9FCFF' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-[11px] font-semibold tracking-widest uppercase text-[#0076B4] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Applicable Frameworks</div>
          <h2 className="font-bold text-[#0B132B] mb-10" style={{ fontSize: 'clamp(24px,2.5vw,34px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>
            Standards we architect against
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {FRAMEWORKS.map((f) => (
              <div key={f.label} className="flex gap-4 p-5 rounded-[20px]" style={{ background: '#F2F5F8', border: '1px solid #DFE2E5' }}>
                <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: '#0076B4' }} />
                <div>
                  <div className="font-semibold text-[#0B132B] mb-1" style={{ fontSize: 14, fontFamily: 'Inter, sans-serif' }}>{f.label}</div>
                  <div className="text-[#545F67]" style={{ fontSize: 13, fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Controls */}
      <section data-surface="light" className="py-24 lg:py-28 px-6 lg:px-10" style={{ background: '#F2F5F8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-[11px] font-semibold tracking-widest uppercase text-[#0076B4] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Platform Controls</div>
          <h2 className="font-bold text-[#0B132B] mb-10" style={{ fontSize: 'clamp(24px,2.5vw,34px)', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>
            How the architecture is designed to protect data
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {CONTROLS.map(({ icon: Icon, title, items }) => (
              <div key={title} className="p-8 rounded-[20px]" style={{ background: '#F9FCFF', border: '1px solid #DFE2E5' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(0,118,180,0.08)', border: '1px solid rgba(0,118,180,0.15)' }}>
                    <Icon className="w-5 h-5 text-[#0076B4]" />
                  </div>
                  <h3 className="font-semibold text-[#0B132B]" style={{ fontSize: 16, fontFamily: 'Inter, sans-serif' }}>{title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[#545F67]" style={{ fontSize: 13, fontFamily: 'IBM Plex Sans, sans-serif', lineHeight: 1.6 }}>
                      <span className="text-[#047C5A] mt-0.5 shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section data-surface="dark" className="py-24 px-6 lg:px-10 text-center" style={{ background: '#0B132B' }}>
        <div className="max-w-lg mx-auto">
          <h2 className="font-bold text-white mb-4" style={{ fontSize: 24, fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>
            Security questions or concerns?
          </h2>
          <p className="mb-6" style={{ color: '#D1D8DE', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 15, lineHeight: 1.75 }}>
            For security inquiries, vulnerability disclosures, or compliance documentation requests, contact us at{' '}
            <a href="mailto:security@casimirsystems.com" className="text-[#5BB4F3] hover:text-[#5ba3d7] transition-colors">
              security@casimirsystems.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
