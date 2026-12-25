import Link from 'next/link';

const LEGAL_LINKS = [
  { label: 'Privacy Policy',   href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Security',         href: '/security' },
];

const CasimirLogo = () => (
  <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" stroke="white" strokeWidth="1.5" fill="none" />
    <circle cx="8" cy="8" r="2" fill="white" />
  </svg>
);

const COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Casimir Intelligence', href: '/platform' },
      { label: 'Ecosystem Mapping', href: '/platform#ecosystem' },
      { label: 'AI Knowledge Synthesis', href: '/platform#synthesis' },
      { label: 'Security & Compliance', href: '/platform#security' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'S&T Analysts', href: '/solutions#analysts' },
      { label: 'Contracting Officers', href: '/solutions#contracting' },
      { label: 'Innovation Leaders', href: '/solutions#leaders' },
      { label: 'All Use Cases', href: '/solutions' },
    ],
  },
  {
    title: 'Government',
    links: [
      { label: 'SBIR / D2P2', href: '/sbir' },
      { label: 'Space Force / SpaceWERX', href: '/sbir#spacewerx' },
      { label: 'Compliance Posture', href: '/sbir#compliance' },
      { label: 'Work With Us', href: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Casimir Systems', href: '/about' },
      { label: 'Defense Domains', href: '/about#domains' },
      { label: 'Resources & Insights', href: '/resources' },
      { label: 'S&T Glossary', href: '/resources#glossary' },
    ],
  },
];

export function Footer() {
  return (
    <footer
      data-surface="dark"
      className="border-t px-6 lg:px-10 pt-16 pb-10"
      style={{
        background: '#0B132B',
        borderColor: 'rgba(155, 172, 200, 0.16)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-12 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center">
                <CasimirLogo />
              </div>
              <span
                className="text-[15px] font-bold text-[#F8FAFC]"
                style={{ fontFamily: 'var(--font-inter), Inter, sans-serif', letterSpacing: '-0.02em' }}
              >
                Casimir Systems
              </span>
            </div>
            <p
              className="text-[13.5px] leading-relaxed mb-5 max-w-[280px]"
              style={{ color: '#AFB3BB', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
            >
              Agile defense technology firm building AI-powered decision support applications for DoD, across services, branches, and program offices.
            </p>

            {/* Product pill */}
            <div
              className="inline-flex items-center gap-2 rounded-full mb-4"
              style={{
                background: 'rgba(120, 172, 255, 0.12)',
                border: '1px solid rgba(120, 172, 255, 0.3)',
                padding: '6px 14px',
              }}
            >
              <span
                className="text-[10px] font-bold tracking-widest uppercase"
                style={{ color: '#78ACFF', fontFamily: 'var(--font-inter), Inter, sans-serif' }}
              >
                Product
              </span>
              <span style={{ width: 1, height: 10, background: 'rgba(155, 172, 200, 0.25)', display: 'block' }} />
              <span
                className="text-[12px] font-semibold"
                style={{ color: '#D3D7DF', fontFamily: 'var(--font-inter), Inter, sans-serif' }}
              >
                Casimir Intelligence
              </span>
            </div>

            <div
              className="block mt-2 text-[11px] tracking-wider uppercase mono-metric"
              style={{ color: '#9BACC8', letterSpacing: '0.06em' }}
            >
              Designed for CUI and FOUO Handling
            </div>
            <div
              className="block mt-1.5 text-[11px] tracking-wider uppercase mono-metric"
              style={{ color: '#9BACC8', letterSpacing: '0.06em' }}
            >
              Small Business · HUBZone-Eligible
            </div>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/casimir-systems"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 min-h-[44px] px-3 -ml-3 rounded-full text-[13px] transition-colors hover:text-[#F8FAFC]"
              style={{ color: '#AFB3BB', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Nav columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <div
                className="text-[11px] font-bold tracking-widest uppercase mb-4"
                style={{ color: '#9BACC8', fontFamily: 'var(--font-inter), Inter, sans-serif', letterSpacing: '0.1em' }}
              >
                {col.title}
              </div>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center min-h-[36px] text-[13.5px] rounded-full transition-colors duration-150 hover:text-[#78ACFF]"
                      style={{ color: '#D3D7DF', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6"
          style={{ borderTop: '1px solid rgba(155, 172, 200, 0.14)' }}
        >
          <div
            className="text-[12.5px]"
            style={{ color: '#AFB3BB', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
          >
            © 2026 Casimir Systems, LLC. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-6">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center min-h-[44px] text-[12.5px] transition-colors hover:text-[#78ACFF]"
                style={{ color: '#AFB3BB', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
