import React from 'react';
import styles from './Input.module.css';

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string;
  error?: string;
  optionalLabel?: string;
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  optionalLabel,
  className,
  id,
  disabled,
  ...rest
}) => {
  const inputId = id ?? rest.name ?? undefined;

  const inputClassNames = [
    styles.input,
    error ? styles.inputError : '',
    disabled ? styles.inputDisabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.field}>
      {label ? (
        <div className={styles.labelRow}>
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
          {optionalLabel ? <span className={styles.optional}>{optionalLabel}</span> : null}
        </div>
      ) : null}

      <input id={inputId} className={inputClassNames} disabled={disabled} {...rest} />

      {error ? <p className={styles.errorText}>{error}</p> : null}
    </div>
  );
};

