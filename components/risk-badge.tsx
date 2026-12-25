interface RiskBadgeProps {
  level: 'high' | 'medium' | 'low';
  label?: string;
  surface?: 'light' | 'dark';
}

const RISK_CONFIG = {
  light: {
    high:   { bg: '#F2E8EC', text: '#7e2937', dot: '#B53042', defaultLabel: 'High Risk' },
    medium: { bg: '#EFECE5', text: '#664A0C', dot: '#916100', defaultLabel: 'Review' },
    low:    { bg: '#E0EFEF', text: '#095B47', dot: '#047C5A', defaultLabel: 'Verified' },
  },
  dark: {
    high:   { bg: '#47363A', text: '#F3939A', dot: '#FC8289', defaultLabel: 'High Risk' },
    medium: { bg: '#453E31', text: '#ECBA6B', dot: '#F3B24E', defaultLabel: 'Review' },
    low:    { bg: '#2E443F', text: '#79D6B4', dot: '#63D5AA', defaultLabel: 'Verified' },
  },
};

export function RiskBadge({ level, label, surface = 'light' }: RiskBadgeProps) {
  const c = RISK_CONFIG[surface][level];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full text-[11px] font-semibold tracking-wide"
      style={{
        background: c.bg,
        color: c.text,
        padding: '4px 12px',
        fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif',
      }}
    >
      <span
        className="rounded-full shrink-0"
        style={{ width: 6, height: 6, background: c.dot }}
        aria-hidden="true"
      />
      {label ?? c.defaultLabel}
    </span>
  );
}

interface TrlBadgeProps {
  trl: number;
  label?: string;
  surface?: 'light' | 'dark';
}

export function TrlBadge({ trl, label, surface = 'light' }: TrlBadgeProps) {
  const palette =
    surface === 'dark'
      ? trl >= 7
        ? { dot: '#63D5AA', bg: '#2E443F', text: '#79D6B4' }
        : trl >= 4
          ? { dot: '#F3B24E', bg: '#453E31', text: '#ECBA6B' }
          : { dot: '#FC8289', bg: '#47363A', text: '#F3939A' }
      : trl >= 7
        ? { dot: '#047C5A', bg: '#E0EFEF', text: '#095B47' }
        : trl >= 4
          ? { dot: '#916100', bg: '#EFECE5', text: '#664A0C' }
          : { dot: '#B53042', bg: '#F2E8EC', text: '#7e2937' };

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full text-[11px] font-medium mono-metric"
      style={{ background: palette.bg, color: palette.text, padding: '4px 12px' }}
    >
      <span className="rounded-full shrink-0" style={{ width: 6, height: 6, background: palette.dot }} aria-hidden="true" />
      TRL {trl}{label ? ` · ${label}` : ''}
    </span>
  );
}

export type EngagementStatus = 'active' | 'targeted' | 'monitoring' | 'future' | 'submitted';

interface StatusBadgeProps {
  status: EngagementStatus;
  label?: string;
  surface?: 'light' | 'dark';
}

const STATUS_CONFIG: Record<
  'light' | 'dark',
  Record<EngagementStatus, { color: string; bg: string; border: string; defaultLabel: string }>
> = {
  light: {
    active:     { color: '#095B47', bg: '#E0EFEF', border: 'rgba(4, 124, 90, 0.28)',   defaultLabel: 'Active' },
    submitted:  { color: '#664A0C', bg: '#EFECE5', border: 'rgba(145, 97, 0, 0.28)',   defaultLabel: 'Submitted' },
    targeted:   { color: '#1F4597', bg: '#DEE6F7', border: 'rgba(0, 118, 180, 0.28)',  defaultLabel: 'Targeted' },
    monitoring: { color: '#3C414B', bg: '#E3E6EA', border: 'rgba(84, 95, 103, 0.24)',  defaultLabel: 'Monitoring' },
    future:     { color: '#545F67', bg: '#EBEEF1', border: 'rgba(126, 137, 146, 0.28)', defaultLabel: 'Future' },
  },
  dark: {
    active:     { color: '#79D6B4', bg: '#2E443F', border: 'rgba(99, 213, 170, 0.34)', defaultLabel: 'Active' },
    submitted:  { color: '#ECBA6B', bg: '#453E31', border: 'rgba(243, 178, 78, 0.36)', defaultLabel: 'Submitted' },
    targeted:   { color: '#94C2E6', bg: 'rgba(91, 180, 243, 0.14)', border: 'rgba(91, 180, 243, 0.36)', defaultLabel: 'Targeted' },
    monitoring: { color: '#D1D8DE', bg: 'rgba(156, 173, 201, 0.14)', border: 'rgba(156, 173, 201, 0.28)', defaultLabel: 'Monitoring' },
    future:     { color: '#ADB4BA', bg: 'rgba(156, 173, 201, 0.10)', border: 'rgba(156, 173, 201, 0.22)', defaultLabel: 'Future' },
  },
};

/** Engagement-tier pill used for defense domains and innovation pathways. */
export function StatusBadge({ status, label, surface = 'light' }: StatusBadgeProps) {
  const c = STATUS_CONFIG[surface][status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase whitespace-nowrap"
      style={{
        color: c.color,
        background: c.bg,
        border: `1px solid ${c.border}`,
        padding: '4px 12px',
        fontFamily: 'var(--font-inter), Inter, sans-serif',
      }}
    >
      <span className="rounded-full shrink-0" style={{ width: 5, height: 5, background: c.color }} aria-hidden="true" />
      {label ?? c.defaultLabel}
    </span>
  );
}

interface ComplianceBadgeProps {
  standard: string;
  status?: 'aligned' | 'pending' | 'na' | 'targeting';
  surface?: 'light' | 'dark';
}

/**
 * Architecture target pill for compliance frameworks (design targets, never achieved certifications).
 */
export function ComplianceBadge({ standard, status = 'aligned', surface = 'light' }: ComplianceBadgeProps) {
  const map =
    surface === 'dark'
      ? {
          aligned:   { bg: '#3A414D', text: '#B6CAF8', dot: '#AFC7FF', icon: '◎', caption: null as string | null },
          pending:   { bg: '#453E31', text: '#ECBA6B', dot: '#F3B24E', icon: '◌', caption: null },
          na:        { bg: 'rgba(156, 173, 201, 0.12)', text: '#ADB4BA', dot: '#9CADC9', icon: '–', caption: null },
          targeting: { bg: 'rgba(156, 173, 201, 0.12)', text: '#D1D8DE', dot: '#9CADC9', icon: '○', caption: 'Design target' },
        }
      : {
          aligned:   { bg: '#E0EBF1', text: '#074259', dot: '#005575', icon: '◎', caption: null as string | null },
          pending:   { bg: '#EFECE5', text: '#664A0C', dot: '#916100', icon: '◌', caption: null },
          na:        { bg: '#EBEEF1', text: '#545F67', dot: '#667179', icon: '–', caption: null },
          targeting: { bg: '#EBEEF1', text: '#3C414B', dot: '#545F67', icon: '○', caption: 'Design target' },
        };

  const c = map[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full text-[11px] font-medium"
      style={{
        background: c.bg,
        color: c.text,
        padding: '5px 12px',
        fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif',
      }}
    >
      <span style={{ color: c.dot, fontWeight: 700 }} aria-hidden="true">{c.icon}</span>
      {c.caption ?? standard}
    </span>
  );
}
