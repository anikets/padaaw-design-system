import styles from './LowerThird.module.css';

export type LowerThirdProps = {
  /** Small amber line above the place, such as "Day 3 · Campsite". Shown in ALL CAPS. */
  eyebrow?: string;
  /** The place name. */
  place: string;
  /** One line of figures, joined with " · ": ["3,810 m", "12 km from the start"]. */
  figures?: string[];
  /**
   * Play the entrance (duration-slow, ease-out) when it mounts. Turn off when a
   * video renderer drives the timing frame by frame (pass your own style instead).
   */
  animate?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** A caption panel for video frames, sized for a 1080 px canvas. */
function LowerThird({ eyebrow, place, figures = [], animate = true, className, style }: LowerThirdProps) {
  const classes = [styles.panel, animate && styles.animate, className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style}>
      {eyebrow && (
        <p className={`${styles.eyebrow} pd-text-video-label`}>
          <span className={styles.dot} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <p className={`${styles.place} pd-text-video-subtitle`}>{place}</p>
      {figures.length > 0 && <p className={`${styles.figures} pd-text-video-body`}>{figures.join(' · ')}</p>}
    </div>
  );
}

export default LowerThird;
