import Link from 'next/link';
import { ReactNode } from 'react';

export { default as OchoKOMLogo } from './OchoKOMLogo';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  ...props
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  [key: string]: any;
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-95 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-opacity-95 focus:ring-secondary',
    outline: 'border-2 border-primary text-primary hover:bg-primary/5 hover:text-primary focus:ring-primary',
    ghost: 'bg-transparent text-primary hover:bg-primary/5 focus:ring-primary',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2 text-base',
    lg: 'px-6 py-2.5 text-lg',
  };

  const classNames = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classNames} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classNames} {...props}>
      {children}
    </button>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-md shadow-sm transition-shadow p-6 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">{title}</h2>
      {subtitle && <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

export function Badge({
  children,
  variant = 'primary',
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
}) {
  const variants: Record<string, string> = {
    primary: 'bg-neutral-100 text-primary',
    secondary: 'bg-neutral-100 text-secondary',
    accent: 'bg-neutral-100 text-accent',
  };

  return (
    <span className={`inline-block px-2 py-1 text-sm font-medium rounded-md ${variants[variant]}`}>
      {children}
    </span>
  );
}
