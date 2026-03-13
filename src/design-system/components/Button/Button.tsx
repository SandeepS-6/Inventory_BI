import React from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className,
  children,
  ...rest
}) => {
  const variantClass = styles[variant] ?? styles.primary;
  const combinedClassName = [styles.button, variantClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={combinedClassName} {...rest}>
      {children}
    </button>
  );
};

