import { ArrowUpRight } from 'lucide-react';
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

export type PrimaryButtonProps = AnchorVariant | ButtonVariant;

export function PrimaryButton({
  label,
  compact = false,
  showIcon = true,
  className = '',
  ...rest
}: PrimaryButtonProps) {
  const classes = `btn btn--primary ${compact ? 'btn--compact' : ''} ${className}`.trim();

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...rest}>
        <span>{label}</span>
        {showIcon && <ArrowUpRight className="btn__icon btn__icon--arrow-up-right" aria-hidden="true" />}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      <span>{label}</span>
      {showIcon && <ArrowUpRight className="btn__icon btn__icon--arrow-up-right" aria-hidden="true" />}
    </button>
  );
}
