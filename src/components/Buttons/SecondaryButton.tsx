import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import './Buttons.css';

interface BaseProps {
  label: string;
  compact?: boolean;
  showIcon?: boolean;
  className?: string;
}

type AnchorVariant = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonVariant = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type SecondaryButtonProps = AnchorVariant | ButtonVariant;

export function SecondaryButton({
  label,
  compact = false,
  showIcon = false,
  className = '',
  ...rest
}: SecondaryButtonProps) {
  const classes = `btn btn--secondary ${compact ? 'btn--compact' : ''} ${className}`.trim();

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...rest}>
        <span>{label}</span>
        {showIcon && <ArrowRight className="btn__icon btn__icon--arrow-right" aria-hidden="true" />}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      <span>{label}</span>
      {showIcon && <ArrowRight className="btn__icon btn__icon--arrow-right" aria-hidden="true" />}
    </button>
  );
}
