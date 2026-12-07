import { aliasOf, colourTokens, resolveToken, themes } from '../../tokens';
import styles from './blocks.module.css';

/**
 * Every colour token with a light and a dark swatch. Swatches are painted with
 * `var(--name)` inside a `data-theme` wrapper, so this table shows what the
 * generated CSS really does, aliases included.
 */
export function ColourTable() {
  return (
    <div className={styles.block} data-theme="light">
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Token</th>
            {themes.map((theme) => (
              <th key={theme}>{theme}</th>
            ))}
            <th>Usage</th>
          </tr>
        </thead>
        <tbody>
          {colourTokens.map((token) => {
            const alias = aliasOf(token.name);
            return (
              <tr key={token.name}>
                <td>
                  <code className={styles.code}>--{token.name}</code>
                  {alias && <div className={styles.meta}>alias of --{alias}</div>}
                </td>
                {themes.map((theme) => (
                  <td key={theme}>
                    <div className={styles.ground} data-theme={theme}>
                      <div className={styles.swatch} style={{ background: `var(--${token.name})` }} />
                    </div>
                    <div className={`${styles.meta} ${styles.code}`}>{resolveToken(token.name, theme)}</div>
                  </td>
                ))}
                <td>{token.usage}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
