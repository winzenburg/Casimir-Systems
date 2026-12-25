interface RiskBadgeProps {
  level: 'high' | 'medium' | 'low';
  label?: string;
  surface?: 'light' | 'dark';
}

const RISK_CONFIG = {
  light: {
    high:   { bg: '#F3E7EC', text: '#822335', dot: '#B9273F', defaultLabel: 'High Risk' },
    medium: { bg: '#F1EBE5', text: '#72420C', dot: '#A15600', defaultLabel: 'Review' },
    low:    { bg: '#E1EFEF', text: '#085B47', dot: '#007C5A', defaultLabel: 'Verified' },
  },
  dark: {
    high:   { bg: '#48353A', text: '#F69199', dot: '#FF7F87', defaultLabel: 'High Risk' },
    medium: { bg: '#483C34', text: '#F6B27D', dot: '#FFA965', defaultLabel: 'Review' },
    low:    { bg: '#2D433F', text: '#71D6B3', dot: '#58D6A8', defaultLabel: 'Verified' },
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
        ? { dot: '#58D6A8', bg: '#2D433F', text: '#71D6B3' }
        : trl >= 4
          ? { dot: '#FFA965', bg: '#483C34', text: '#F6B27D' }
          : { dot: '#FF7F87', bg: '#48353A', text: '#F69199' }
      : trl >= 7
        ? { dot: '#007C5A', bg: '#E1EFEF', text: '#085B47' }
        : trl >= 4
          ? { dot: '#A15600', bg: '#F1EBE5', text: '#72420C' }
          : { dot: '#B9273F', bg: '#F3E7EC', text: '#822335' };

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
    active:     { color: '#085B47', bg: '#E1EFEF', border: 'rgba(0, 124, 90, 0.28)',   defaultLabel: 'Active' },
    submitted:  { color: '#72420C', bg: '#F1EBE5', border: 'rgba(161, 86, 0, 0.28)',   defaultLabel: 'Submitted' },
    targeted:   { color: '#1F4597', bg: '#DEE6F7', border: 'rgba(37, 99, 235, 0.28)',  defaultLabel: 'Targeted' },
    monitoring: { color: '#3C414B', bg: '#E3E6EA', border: 'rgba(87, 93, 104, 0.24)',  defaultLabel: 'Monitoring' },
    future:     { color: '#575D68', bg: '#ECEEF1', border: 'rgba(129, 135, 147, 0.28)', defaultLabel: 'Future' },
  },
  dark: {
    active:     { color: '#71D6B3', bg: '#2D433F', border: 'rgba(88, 214, 168, 0.34)', defaultLabel: 'Active' },
    submitted:  { color: '#F6B27D', bg: '#483C34', border: 'rgba(255, 169, 101, 0.36)', defaultLabel: 'Submitted' },
    targeted:   { color: '#9CC3FF', bg: 'rgba(120, 172, 255, 0.14)', border: 'rgba(120, 172, 255, 0.36)', defaultLabel: 'Targeted' },
    monitoring: { color: '#D3D7DF', bg: 'rgba(155, 172, 200, 0.14)', border: 'rgba(155, 172, 200, 0.28)', defaultLabel: 'Monitoring' },
    future:     { color: '#AFB3BB', bg: 'rgba(155, 172, 200, 0.10)', border: 'rgba(155, 172, 200, 0.22)', defaultLabel: 'Future' },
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
          aligned:   { bg: '#34434D', text: '#91D5F8', dot: '#81D4FE', icon: '◎', caption: null as string | null },
          pending:   { bg: '#483C34', text: '#F6B27D', dot: '#FFA965', icon: '◌', caption: null },
          na:        { bg: 'rgba(155, 172, 200, 0.12)', text: '#AFB3BB', dot: '#9BACC8', icon: '–', caption: null },
          targeting: { bg: 'rgba(155, 172, 200, 0.12)', text: '#D3D7DF', dot: '#9BACC8', icon: '○', caption: 'Design target' },
        }
      : {
          aligned:   { bg: '#E6ECF6', text: '#264779', dot: '#2E5DA5', icon: '◎', caption: null as string | null },
          pending:   { bg: '#F1EBE5', text: '#72420C', dot: '#A15600', icon: '◌', caption: null },
          na:        { bg: '#ECEEF1', text: '#575D68', dot: '#696F7A', icon: '–', caption: null },
          targeting: { bg: '#ECEEF1', text: '#3C414B', dot: '#575D68', icon: '○', caption: 'Design target' },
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
