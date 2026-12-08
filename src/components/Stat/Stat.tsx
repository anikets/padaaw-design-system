import { formatFigure } from './format';
import styles from './Stat.module.css';

export type StatSize = 'compact' | 'web' | 'video';

export type StatProps = {
  /** What the figure is: "Altitude", "Distance". Shown in ALL CAPS above the figure. */
  label: string;
  /** The figure. Numbers get Indian digit grouping (1,23,456); strings are shown as they are. */
  value: number | string;
  /** Unit after the figure, smaller: "m", "km", "days". */
  unit?: string;
  /** `compact` for cards and tables, `web` for pages, `video` for 1080 px canvases. */
  size?: StatSize;
  /** Most decimals to show for a number. */
  maximumFractionDigits?: number;
  className?: string;
};

const VALUE_CLASS: Record<StatSize, string> = {
  compact: 'pd-text-stat-sm',
  web: 'pd-text-stat',
  video: 'pd-text-video-stat',
};

/** One figure with its label and unit, set in Teko. A one-item description list. */
function Stat({ label, value, unit, size = 'web', maximumFractionDigits = 1, className }: StatProps) {
  const classes = [styles.stat, styles[`stat--${size}`], className].filter(Boolean).join(' ');
  return (
    <dl className={classes}>
      <dt className={`${styles.label} ${size === 'video' ? 'pd-text-video-label' : 'pd-text-label'}`}>{label}</dt>
      <dd className={`${styles.value} ${VALUE_CLASS[size]}`}>
        {formatFigure(value, maximumFractionDigits)}
        {unit && <span className={styles.unit}> {unit}</span>}
      </dd>
    </dl>
  );
}

export default Stat;
