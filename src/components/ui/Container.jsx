import clsx from 'clsx';
import styles from './Container.module.css';

export default function Container({ children, className, narrow = false, ...props }) {
  return (
    <div className={clsx(styles.container, narrow && styles.narrow, className)} {...props}>
      {children}
    </div>
  );
}
