import Logo from '../../components/Logo';
import Stat from '../../components/Stat';
import type { TrekStat } from '../../components/TrekCard';
import { formats, safeArea, typeScale, type FormatId } from '../formats';
import { useFitText } from '../useFitText';
import styles from './SocialPost.module.css';

export type SocialPostProps = {
  /** Canvas size and safe zone. See `formats`. */
  format: FormatId;
  /** Full-bleed photo. */
  imageSrc?: string;
  /** Describe the photo when the post is shown on a page. */
  imageAlt?: string;
  /** Amber line above the title, such as "Day 3 · Summit". */
  eyebrow?: string;
  /** Teko ALL CAPS title. Two lines at most. A word too long for the panel shrinks the title to fit. */
  title: string;
  /** One short line under the title: "4 days. 20 km. One summit." */
  subtitle?: string;
  /** Up to three figures. */
  stats?: TrekStat[];
  /** Co-brand partner logo, top right (an <img> or SVG). Sized to the Padaaw lockup's height. */
  partnerLogo?: React.ReactNode;
  /** Preview scale. 1 renders the real pixel size, for export. */
  scale?: number;
  /** Draw the safe zone and shade what platforms may cover. For design only, never for export. */
  showSafeZone?: boolean;
  className?: string;
};

/** A social post at its real pixel size: photo, white lockup, optional partner logo, bottom panel. */
function SocialPost({
  format: formatId,
  imageSrc,
  imageAlt = '',
  eyebrow,
  title,
  subtitle,
  stats = [],
  partnerLogo,
  scale = 1,
  showSafeZone = false,
  className,
}: SocialPostProps) {
  const format = formats[formatId];
  const safe = safeArea(format);
  const k = typeScale(format);
  const logoHeight = Math.round(72 * k);
  const titleRef = useFitText<HTMLHeadingElement>([title, formatId]);

  return (
    <div
      className={[styles.frame, className].filter(Boolean).join(' ')}
      style={{ width: format.width * scale, height: format.height * scale }}
    >
      <div
        className={styles.canvas}
        style={{ width: format.width, height: format.height, transform: `scale(${scale})` }}
        data-format={format.id}
      >
        {imageSrc && <img className={styles.photo} src={imageSrc} alt={imageAlt} />}

        <div className={styles.top} style={{ top: safe.y, left: safe.x, width: safe.width, height: logoHeight }}>
          <Logo variant="lockup" tone="overlay" size={logoHeight} />
          {partnerLogo && (
            <div className={styles.partner} style={{ height: logoHeight }}>
              {partnerLogo}
            </div>
          )}
        </div>

        <div
          className={styles.bottom}
          style={{ left: safe.x, bottom: format.safeZone.bottom, width: safe.width }}
        >
          <div className={styles.content} style={{ transform: `scale(${k})`, width: safe.width / k }}>
            <div className={styles.panel}>
              {eyebrow && (
                <p className={`${styles.eyebrow} pd-text-video-label`}>
                  <span className={styles.dot} aria-hidden="true" />
                  {eyebrow}
                </p>
              )}
              <h2 ref={titleRef} className={`${styles.title} pd-text-video-title`}>
                {title}
              </h2>
              {subtitle && <p className={`${styles.subtitle} pd-text-video-subtitle`}>{subtitle}</p>}
              {stats.length > 0 && (
                <ul className={styles.stats}>
                  {stats.slice(0, 3).map((stat) => (
                    <li key={stat.label}>
                      <Stat {...stat} size="video" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {showSafeZone && (
          <div
            className={styles.safeZone}
            style={{ top: safe.y, left: safe.x, width: safe.width, height: safe.height }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}

export default SocialPost;
