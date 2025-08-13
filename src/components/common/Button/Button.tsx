'use client';
import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import styles from './Button.module.scss';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean };

const Button = forwardRef<HTMLButtonElement, Props>(({ children, loading, ...rest }, ref) => (
  <button ref={ref} className={styles.button} disabled={loading || rest.disabled} {...rest}>
    {loading ? 'در حال ورود…' : children}
  </button>
));

Button.displayName = 'Button';
export default Button; 