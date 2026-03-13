import React from 'react';
import styles from './Card.module.css';

type CardProps = {
  title?: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  headerRight,
  footer,
  children,
  className,
}) => {
  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      {(title || subtitle || headerRight) && (
        <header className={styles.header}>
          <div>
            {title ? <h2 className={styles.title}>{title}</h2> : null}
            {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
          </div>
          {headerRight}
        </header>
      )}

      <div className={styles.body}>{children}</div>

      {footer ? <footer className={styles.footer}>{footer}</footer> : null}
    </section>
  );
};

