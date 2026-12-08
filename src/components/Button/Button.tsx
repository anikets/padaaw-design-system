import styles from './Button.module.css';

export type ButtonProps = {
  /** Label, in sentence case. */
  text: string;
  /** Visual style. `primary` for the main action, `summit` for the one amber call to action on a screen. */
  variant?: 'primary' | 'secondary' | 'summit' | 'ghost';
  /** Decorative icon shown before the label. Hidden from screen readers, so the label must stand alone. */
  icon?: React.ReactNode;
  /** Minimum height: `s` 36 px, `m` 44 px, `l` 56 px. */
  size?: 's' | 'm' | 'l';
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /** When set, renders a real `<a>` link instead of a `<button>`. */
  href?: string;
  /** Blocks clicks. A disabled link loses its `href` and gets `aria-disabled`. */
  disabled?: boolean;
  /** Called on click. Not called while disabled. */
  onClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void;
};

function Button({
  text,
  variant = 'primary',
  icon,
  size = 'm',
  href,
  fullWidth = false,
  disabled = false,
  onClick,
}: ButtonProps): React.JSX.Element {
  const className = [
    styles.button,
    styles[`button--${variant}`],
    styles[`button--${size}`],
    fullWidth && styles['button--full-width'],
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{text}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        className={className}
        // Without href an <a> is plain text to assistive tech, so keep the link role
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled || undefined}
        onClick={disabled ? undefined : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

export default Button;
