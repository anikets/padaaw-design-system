// Entry for the Vite library build only. It pulls tokens.css (variables and
// .pd-text-* classes) into dist/styles.css next to the component styles.
// Type declarations come from src/index.ts, which has no CSS import, so
// consumers' TypeScript never sees a .css module.
import './styles/tokens.css';

export * from './index';
