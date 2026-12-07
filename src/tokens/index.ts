// Typed access to the design tokens for JavaScript: docs blocks, canvas and
// video code that can't read CSS variables. tokens.json stays the only source
// of truth; this file only reads it.
import tokensJson from '../../tokens/tokens.json';
import motionJson from '../../tokens/motion.json';

export const tokens = tokensJson;
export const motion = motionJson;

export type ThemeId = 'light' | 'dark';
export const themes: ThemeId[] = tokensJson.color.themes.map((theme) => theme.id as ThemeId);

type ThemedToken = { name: string; value: string | Record<string, string>; usage: string };
type FlatToken = { name: string; value: string; usage: string };

export const colourTokens: ThemedToken[] = tokensJson.color.tokens;
export const shadowTokens: ThemedToken[] = tokensJson.shadow.tokens;
export const spacingTokens: FlatToken[] = tokensJson.spacing.tokens;
export const radiusTokens: FlatToken[] = tokensJson.radius.tokens;
export const motionTokens: FlatToken[] = motionJson.tokens;

const ALIAS = /^\{([A-Za-z0-9_.-]+)\}$/;

const rawValue = (token: ThemedToken, theme: ThemeId): string =>
  typeof token.value === 'string' ? token.value : (token.value[theme] ?? token.value[themes[0]]);

/** The alias target of a themed token in a theme ("focus" -> "glacier"), or undefined. */
export function aliasOf(name: string, theme: ThemeId = 'light'): string | undefined {
  const token = [...colourTokens, ...shadowTokens].find((t) => t.name === name);
  if (!token) return undefined;
  return ALIAS.exec(rawValue(token, theme))?.[1];
}

/**
 * The final value of a colour or shadow token in a theme, with aliases followed.
 * Use it where CSS variables aren't available, such as canvas drawing or video frames.
 * In the DOM, prefer `var(--name)`.
 */
export function resolveToken(name: string, theme: ThemeId = 'light'): string {
  const seen = new Set<string>();
  let current = name;
  for (;;) {
    if (seen.has(current)) throw new Error(`Alias loop at token "${current}"`);
    seen.add(current);
    const token = [...colourTokens, ...shadowTokens].find((t) => t.name === current);
    if (!token) throw new Error(`Unknown token "${current}"`);
    const value = rawValue(token, theme);
    const match = ALIAS.exec(value);
    if (!match) return value;
    current = match[1];
  }
}

export type TypeStyle = {
  name: string;
  group: string;
  /** Key of tokens.type.families: display, sans or deva. */
  family: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing?: string;
  textTransform?: string;
  sample: string;
  usage: string;
};

const families: Record<string, string> = tokensJson.type.families;

/** Every type style, flattened, with its family resolved. Class name: `pd-text-<name>`. */
export const typeStyles: TypeStyle[] = tokensJson.type.groups.flatMap((group) =>
  group.styles.map((style) => {
    const family = ('family' in style && style.family) || group.family;
    return { ...style, group: group.name, family, fontFamily: families[family] } as TypeStyle;
  }),
);

/** Look up one type style by name, for canvas and video code (font shorthand, sizes). */
export function typeStyle(name: string): TypeStyle {
  const style = typeStyles.find((s) => s.name === name);
  if (!style) throw new Error(`Unknown type style "${name}"`);
  return style;
}
