import Stat from '../Stat';
import Tag, { type TagTone } from '../Tag';
import styles from './TrekCard.module.css';

export type Difficulty = 'easy' | 'easy-moderate' | 'moderate' | 'moderate-difficult' | 'difficult';

export type TrekStat = { label: string; value: number | string; unit?: string };

export type TrekCardProps = {
  /** Trek name. Shown in Teko ALL CAPS. */
  title: string;
  /** Where it is: "Uttarakhand, Garhwal". */
  region: string;
  /** Grade. Shown as a word on a coloured tag, never colour alone. */
  difficulty: Difficulty;
  /** Photo URL. Cropped to 4:3. Without one, the card shows a plain placeholder. */
  imageSrc?: string;
  /** Describe the photo. Leave empty when it only repeats the title. */
  imageAlt?: string;
  /** Up to three figures, such as days, distance and max altitude. */
  stats: TrekStat[];
  /** Makes the whole card a link to this URL. */
  href?: string;
  /** Heading level for the title, to fit the page outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

const GRADE: Record<Difficulty, { text: string; tone: TagTone }> = {
  easy: { text: 'Easy', tone: 'success' },
  'easy-moderate': { text: 'Easy-moderate', tone: 'success' },
  moderate: { text: 'Moderate', tone: 'summit' },
  'moderate-difficult': { text: 'Moderate-difficult', tone: 'danger' },
  difficult: { text: 'Difficult', tone: 'danger' },
};

/** A trek at a glance: photo, grade, name, region and three figures. */
function TrekCard({
  title,
  region,
  difficulty,
  imageSrc,
  imageAlt = '',
  stats,
  href,
  headingLevel = 3,
  className,
}: TrekCardProps) {
  const Heading = `h${headingLevel}` as const;
  const grade = GRADE[difficulty];
  const classes = [styles.card, href && styles['card--link'], className].filter(Boolean).join(' ');

  return (
    <article className={classes}>
      <div className={styles.media}>
        {imageSrc && <img className={styles.image} src={imageSrc} alt={imageAlt} loading="lazy" />}
      </div>
      <div className={styles.body}>
        <Tag text={grade.text} tone={grade.tone} />
        <Heading className={styles.title}>
          {href ? (
            <a className={styles.link} href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        <p className={styles.region}>{region}</p>
        {stats.length > 0 && (
          <ul className={styles.stats}>
            {stats.slice(0, 3).map((stat) => (
              <li key={stat.label}>
                <Stat {...stat} size="compact" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default TrekCard;
