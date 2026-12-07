import styles from './Tag.module.css';

export type TagTone = 'neutral' | 'summit' | 'success' | 'danger' | 'overlay';

export type TagProps = {
  /** The word on the tag. Shown in ALL CAPS. Colour is never the only signal, so the word must carry the meaning. */
  text: string;
  /** `neutral` for facts, `summit` for highlights, `success` and `danger` for states and grades, `overlay` on photos. */
  tone?: TagTone;
  /** Decorative icon before the word. Hidden from screen readers. */
  icon?: React.ReactNode;
  className?: string;
};

/** A short label: a grade, a state, a day. Not interactive. */
function Tag({ text, tone = 'neutral', icon, className }: TagProps) {
  const classes = [styles.tag, styles[`tag--${tone}`], className].filter(Boolean).join(' ');
  return (
    <span className={classes}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {text}
    </span>
  );
}

export default Tag;
