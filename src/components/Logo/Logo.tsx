import { useId } from 'react';
import logo from '../../../brand/logo.json';
import wordmark from '../../../brand/wordmark.json';
import styles from './Logo.module.css';

export type LogoVariant = 'mark' | 'lockup' | 'app-icon';
export type LogoTone = 'ink' | 'inverse' | 'overlay' | 'brand';

export type LogoProps = {
  /** `mark` is the glyph alone, `lockup` adds the wordmark, `app-icon` is the rounded brand-ink tile. */
  variant?: LogoVariant;
  /**
   * Colour of the mark and wordmark. `ink` follows the theme, `inverse` is for ink fills,
   * `overlay` is white for photos and video, `brand` is the black that never flips (print).
   * Ignored by `app-icon`, which is always brand-ink with a white mark.
   */
  tone?: LogoTone;
  /** Draw the summit dot in amber. Turn off for one-colour use. */
  accent?: boolean;
  /** Height in px. Below 24 px the mark switches to the simplified favicon drawing. */
  size?: number;
  /** Accessible name. Pass an empty string when the logo is decorative (a visible name sits next to it). */
  title?: string;
  className?: string;
};

const TONE: Record<LogoTone, string> = {
  ink: 'var(--ink)',
  inverse: 'var(--ink-inverse)',
  overlay: 'var(--overlay-ink)',
  brand: 'var(--brand-ink)',
};

const GRID = logo.grid;
const round = (n: number) => Math.round(n * 100) / 100;

/** Mark bounds and wordmark placement for the lockup. Same maths as scripts/build-brand.mjs. */
const lockup = (() => {
  const b = logo.mark.bounds;
  const scale = (logo.lockup.ascenderShare * b.height) / -wordmark.bounds.minY;
  const width = b.width + logo.lockup.gap + (wordmark.bounds.maxX - wordmark.bounds.minX) * scale;
  const height = b.height + wordmark.bounds.maxY * scale;
  return {
    viewBox: `${b.x} ${b.y} ${round(width)} ${round(height)}`,
    aspect: width / height,
    transform: `translate(${round(b.x + b.width + logo.lockup.gap - wordmark.bounds.minX * scale)} ${b.y + b.height}) scale(${round(scale * 10000) / 10000})`,
  };
})();

function MarkShapes({ fill, dot, small, maskId }: { fill: string; dot: string; small: boolean; maskId: string }) {
  const g = small ? logo.small : logo.mark;
  const { cx, cy, r, gap } = g.summit;
  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse" x={-10} y={-10} width={GRID + 20} height={GRID + 20}>
        <rect x={-10} y={-10} width={GRID + 20} height={GRID + 20} fill="#fff" />
        {!small && (
          <path
            d={logo.mark.route}
            fill="none"
            stroke="#000"
            strokeWidth={logo.mark.routeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <circle cx={cx} cy={cy} r={r + gap} fill="#000" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <path d={g.mountain} fill={fill} stroke={fill} strokeWidth={g.mountainStroke} strokeLinejoin="round" />
      </g>
      <circle cx={cx} cy={cy} r={r} fill={dot} />
    </>
  );
}

/** The Padaaw logo, drawn from brand/logo.json with colours from the tokens. */
function Logo({ variant = 'mark', tone = 'ink', accent = true, size = 32, title = 'Padaaw', className }: LogoProps) {
  // A unique mask id per instance: two logos on one page must not share a mask.
  const maskId = `padaaw-cut-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const small = variant !== 'lockup' && size < logo.small.maxSize;
  const decorative = title === '';
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': title };
  const classes = [styles.logo, className].filter(Boolean).join(' ');

  if (variant === 'app-icon') {
    const g = small ? logo.small : logo.mark;
    const bounds = small
      ? { x: 4, y: g.summit.cy - g.summit.r, width: 112, height: 104 - (g.summit.cy - g.summit.r) }
      : logo.mark.bounds;
    const cx = bounds.x + bounds.width / 2;
    const cy = bounds.y + bounds.height / 2;
    return (
      <svg className={classes} viewBox={`0 0 ${GRID} ${GRID}`} width={size} height={size} {...a11y}>
        {/* radius-icon is 22.5%; SVG rx needs user units, so it is computed from the grid */}
        <rect width={GRID} height={GRID} rx={GRID * 0.225} fill="var(--brand-ink)" />
        <g transform={`translate(${GRID / 2} ${GRID / 2}) scale(${logo.appIcon.markScale}) translate(${-cx} ${-cy})`}>
          <MarkShapes fill="var(--overlay-ink)" dot={accent ? 'var(--summit)' : 'var(--overlay-ink)'} small={small} maskId={maskId} />
        </g>
      </svg>
    );
  }

  const fill = TONE[tone];
  const dot = accent ? 'var(--summit)' : fill;

  if (variant === 'lockup') {
    return (
      <svg className={classes} viewBox={lockup.viewBox} height={size} width={round(size * lockup.aspect)} {...a11y}>
        <MarkShapes fill={fill} dot={dot} small={false} maskId={maskId} />
        <path transform={lockup.transform} d={wordmark.path} fill={fill} />
      </svg>
    );
  }

  return (
    <svg className={classes} viewBox={`0 0 ${GRID} ${GRID}`} width={size} height={size} {...a11y}>
      <MarkShapes fill={fill} dot={dot} small={small} maskId={maskId} />
    </svg>
  );
}

export default Logo;
