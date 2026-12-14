import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outlineLight' | 'outlineDark' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
};

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-red text-white hover:bg-brand-red-dark border border-brand-red hover:border-brand-red-dark shadow-sm',
  secondary:
    'bg-brand-charcoal text-white hover:bg-brand-graphite border border-brand-charcoal',
  outlineLight:
    'bg-transparent text-white border border-white/70 hover:bg-white hover:text-brand-charcoal',
  outlineDark:
    'bg-transparent text-brand-charcoal border border-zinc-300 hover:border-brand-red hover:text-brand-red',
  whatsapp:
    'bg-[#15803D] text-white hover:bg-[#166534] border border-[#15803D] shadow-sm',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[46px] px-6 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[52px] px-7 py-3 text-base',
};

export const Button: React.FC<ButtonProps> = (props) => {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonProps } = props;
  return (
    <button type={buttonProps.type ?? 'button'} {...buttonProps} className={classes}>
      {children}
    </button>
  );
};
