import { tokens, typeStyles } from '../../tokens';
import styles from './blocks.module.css';

/** One section per type group; each style set in its own pd-text-<name> class. */
export function TypeSpecimen() {
  return (
    <div className={styles.block} data-theme="light">
      {tokens.type.groups.map((group) => (
        <section key={group.name} className={styles.group}>
          <h3 className={styles.groupTitle}>{group.name}</h3>
          {typeStyles
            .filter((style) => style.group === group.name)
            .map((style) => (
              <div key={style.name} className={styles.styleRow}>
                <p
                  className={`pd-text-${style.name} ${styles.sample}`}
                  lang={style.group === 'Devanagari' ? 'hi' : undefined}
                >
                  {style.sample}
                </p>
                <div>
                  <code className={styles.code}>.pd-text-{style.name}</code>
                  <div className={styles.meta}>
                    {style.fontSize} / {style.lineHeight} · {style.fontWeight}
                    {style.letterSpacing ? ` · tracking ${style.letterSpacing}` : ''}
                    {style.textTransform ? ' · caps' : ''} · {style.fontFamily.split(',')[0].replaceAll('"', '')}
                  </div>
                  <div className={`${styles.meta} ${styles.code}`}>--text-{style.name}-size, -line, -weight</div>
                  <div className={styles.meta}>{style.usage}</div>
                </div>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}
