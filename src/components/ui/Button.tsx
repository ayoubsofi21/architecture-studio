import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'solid' | 'outline' | 'light';

const variants: Record<Variant, string> = {
  solid: 'border-clay bg-clay text-ivory hover:border-charcoal hover:bg-charcoal',
  outline: 'border-charcoal hover:bg-charcoal hover:text-ivory',
  light: 'border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal',
};

const base =
  'group inline-flex min-h-13 items-center justify-center gap-3 border px-7 py-3 text-sm font-medium transition-colors duration-300 disabled:opacity-60';

type Props = { variant?: Variant; className?: string; children: ReactNode } & (
  | (ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined })
  | { to: string }
);

export function Button({ variant = 'solid', className = '', children, ...props }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
    </>
  );
  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    );
  }
  const { to: _to, type = 'button', ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
