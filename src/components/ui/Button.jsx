import clsx from 'clsx';
import { Link } from '@/i18n/navigation';
import styles from './Button.module.css';

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const classes = clsx(styles.btn, styles[variant], styles[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
