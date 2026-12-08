import { formatList, typeScale } from '../../video/formats';
import styles from './blocks.module.css';

/** Every canvas with its safe zone, drawn to scale. */
export function FormatTable() {
  return (
    <div className={styles.block} data-theme="light">
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Format</th>
            <th>Canvas</th>
            <th>Safe zone (top, right, bottom, left)</th>
            <th>Shape</th>
          </tr>
        </thead>
        <tbody>
          {formatList.map((format) => {
            const s = 0.08;
            const z = format.safeZone;
            return (
              <tr key={format.id}>
                <td>
                  <strong>{format.name}</strong>
                  <div className={styles.meta}>
                    <code className={styles.code}>{format.id}</code> · {format.usage}
                  </div>
                </td>
                <td>
                  {format.width} x {format.height}
                  <div className={styles.meta}>type x {typeScale(format).toFixed(2)}</div>
                </td>
                <td>
                  {z.top}, {z.right}, {z.bottom}, {z.left}
                </td>
                <td>
                  <div
                    style={{
                      position: 'relative',
                      width: format.width * s,
                      height: format.height * s,
                      background: 'var(--ink)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: z.top * s,
                        right: z.right * s,
                        bottom: z.bottom * s,
                        left: z.left * s,
                        background: 'var(--summit)',
                      }}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
