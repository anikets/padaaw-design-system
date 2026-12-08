import { motionTokens, radiusTokens, shadowTokens, spacingTokens, themes } from '../../tokens';
import styles from './blocks.module.css';

/** A bar per spacing token, as wide as the token. */
export function SpacingScale() {
  return (
    <div className={styles.block} data-theme="light">
      <table className={styles.table}>
        <tbody>
          {spacingTokens.map((token) => (
            <tr key={token.name}>
              <td>
                <code className={styles.code}>--{token.name}</code>
                <div className={styles.meta}>{token.value}</div>
              </td>
              <td>
                <div className={styles.bar} style={{ width: `var(--${token.name})` }} />
              </td>
              <td>{token.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A box per radius token. */
export function RadiusSamples() {
  return (
    <div className={`${styles.block} ${styles.shapes}`} data-theme="light">
      {radiusTokens.map((token) => (
        <div key={token.name}>
          <div className={styles.shape} style={{ borderRadius: `var(--${token.name})` }} />
          <code className={styles.code}>--{token.name}</code>
          <div className={styles.meta}>{token.value}</div>
        </div>
      ))}
    </div>
  );
}

/** A card per shadow token, in both themes (shadows are themed). */
export function ShadowSamples() {
  return (
    <div className={`${styles.block} ${styles.themes}`}>
      {themes.map((theme) => (
        <div key={theme} className={styles.themePane} data-theme={theme}>
          {shadowTokens.map((token) => (
            <div key={token.name} className={styles.card} style={{ boxShadow: `var(--${token.name})` }}>
              <code className={styles.code}>--{token.name}</code>
              <div className={styles.meta}>{theme}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Motion tokens. Hover a track to run the dot with that duration and easing. */
export function MotionTable() {
  const durations = motionTokens.filter((t) => t.name.startsWith('duration'));
  const easings = motionTokens.filter((t) => t.name.startsWith('ease'));
  return (
    <div className={styles.block} data-theme="light">
      <table className={styles.table}>
        <tbody>
          {durations.map((token) => (
            <tr key={token.name}>
              <td>
                <code className={styles.code}>--{token.name}</code>
                <div className={styles.meta}>{token.value}</div>
              </td>
              <td>
                <div className={styles.track}>
                  <div
                    className={styles.dot}
                    style={{ transitionDuration: `var(--${token.name})`, transitionTimingFunction: 'var(--ease-out)' }}
                  />
                </div>
              </td>
              <td>{token.usage}</td>
            </tr>
          ))}
          {easings.map((token) => (
            <tr key={token.name}>
              <td>
                <code className={styles.code}>--{token.name}</code>
                <div className={styles.meta}>{token.value}</div>
              </td>
              <td>
                <div className={styles.track}>
                  <div
                    className={styles.dot}
                    style={{ transitionDuration: 'var(--duration-route)', transitionTimingFunction: `var(--${token.name})` }}
                  />
                </div>
              </td>
              <td>{token.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
