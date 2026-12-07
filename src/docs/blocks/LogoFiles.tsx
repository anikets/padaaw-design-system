import styles from './blocks.module.css';

const FILES = [
  { file: 'padaaw-mark.svg', usage: 'The mark on light grounds.', ground: 'var(--bg)' },
  { file: 'padaaw-mark-white.svg', usage: 'The mark on photos, video and dark grounds.', ground: 'var(--brand-ink)' },
  { file: 'padaaw-mark-mono.svg', usage: 'One colour: stamps, embroidery, fax-grade print.', ground: 'var(--bg)' },
  { file: 'padaaw-lockup.svg', usage: 'Mark and wordmark on light grounds.', ground: 'var(--bg)' },
  { file: 'padaaw-lockup-white.svg', usage: 'Mark and wordmark on photos and dark grounds.', ground: 'var(--brand-ink)' },
  { file: 'padaaw-app-icon.svg', usage: 'App stores, social avatars.', ground: 'var(--bg-subtle)' },
  { file: 'favicon.svg', usage: 'Browser tabs. The simplified drawing for 16 to 24 px.', ground: 'var(--bg-subtle)' },
];

/** The generated files in public/brand, with download links. */
export function LogoFiles() {
  return (
    <div className={`${styles.block} ${styles.shapes}`} data-theme="light">
      {FILES.map(({ file, usage, ground }) => (
        <figure key={file} style={{ margin: 0, width: 200 }}>
          <div style={{ background: ground, padding: 'var(--space-4)', border: '1px solid var(--line)' }}>
            <img src={`brand/${file}`} alt="" style={{ height: 64, maxWidth: '100%', display: 'block' }} />
          </div>
          <figcaption>
            <a href={`brand/${file}`} download className={styles.code}>
              {file}
            </a>
            <div className={styles.meta}>{usage}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
