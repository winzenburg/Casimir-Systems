'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { href: '/platform', label: 'Casimir Intelligence' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/sbir', label: 'SBIR / Gov' },
  { href: '/about', label: 'Company' },
  { href: '/resources', label: 'Resources' },
];

const CasimirLogo = () => (
  <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" stroke="white" strokeWidth="1.5" fill="none" />
    <circle cx="8" cy="8" r="2" fill="white" />
  </svg>
);

export function Nav() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const toggleMobile = () => {
    setMobileMenuPath((prev) => (prev === pathname ? null : pathname));
  };

  return (
    <>
      <nav
        data-surface="dark"
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
        style={{
          background: scrolled ? 'rgba(11, 19, 43, 0.94)' : '#0B132B',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(155, 172, 200, 0.18)'
            : '1px solid rgba(155, 172, 200, 0.08)',
          boxShadow: scrolled ? '0 8px 28px -8px rgba(4, 9, 22, 0.45)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 shrink-0 min-h-[44px] rounded-full pr-2 transition-transform duration-200 active:scale-[0.96]"
          >
            <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center shadow-[0_2px_10px_rgba(37,99,235,0.4)]">
              <CasimirLogo />
            </div>
            <span
              className="text-[15px] font-bold text-[#F8FAFC] tracking-tight"
              style={{ fontFamily: 'var(--font-inter), Inter, sans-serif', letterSpacing: '-0.02em' }}
            >
              Casimir Systems
            </span>
          </Link>

          {/* Desktop pill links */}
          <div className="hidden md:flex flex-1 items-center justify-center gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium transition-all duration-[220ms] active:scale-[0.96]"
                  style={{
                    fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif',
                    color: active ? '#F8FAFC' : '#D3D7DF',
                    background: active
                      ? 'color-mix(in srgb, #78ACFF 16%, transparent)'
                      : 'transparent',
                    border: active
                      ? '1px solid rgba(120, 172, 255, 0.36)'
                      : '1px solid transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'color-mix(in srgb, #78ACFF 8%, transparent)';
                      e.currentTarget.style.color = '#F8FAFC';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#D3D7DF';
                    }
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <motion.div
            className="hidden md:block shrink-0"
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <Link
              href="/contact"
              className="btn-primary btn-primary-lifted text-[13px] px-5 py-2.5"
              style={{ letterSpacing: '0.01em' }}
            >
              Work With Us
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Mobile toggle (44px touch target) */}
          <button
            type="button"
            onClick={toggleMobile}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F8FAFC] transition-colors active:scale-[0.96]"
            style={{
              background: mobileOpen
                ? 'color-mix(in srgb, #78ACFF 16%, transparent)'
                : 'rgba(155, 172, 200, 0.1)',
              border: '1px solid rgba(155, 172, 200, 0.22)',
            }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu sheet (heavy spring 520ms) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            data-surface="dark"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.52,
              ease: [0.18, 1.22, 0.32, 1],
            }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden border-b px-6 py-6"
            style={{
              background: '#111A36',
              borderColor: 'rgba(155, 172, 200, 0.2)',
              boxShadow: '0 24px 48px -8px rgba(4, 9, 22, 0.65)',
            }}
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href || pathname.startsWith(link.href + '/');
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuPath(null)}
                    aria-current={active ? 'page' : undefined}
                    className="flex items-center min-h-[44px] px-4 py-2.5 rounded-full text-[15px] font-medium transition-colors"
                    style={{
                      color: active ? '#F8FAFC' : '#D3D7DF',
                      background: active
                        ? 'color-mix(in srgb, #78ACFF 16%, transparent)'
                        : 'transparent',
                      border: active
                        ? '1px solid rgba(120, 172, 255, 0.36)'
                        : '1px solid transparent',
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t" style={{ borderColor: 'rgba(155, 172, 200, 0.16)' }}>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuPath(null)}
                  className="btn-primary btn-primary-lifted w-full justify-center"
                >
                  Work With Us
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
