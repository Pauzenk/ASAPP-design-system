import React from 'react';
import { Icon } from './Icon';

export interface ButtonProps {
  /** Figma "Style": 1. Text, 2. Outlined, 3. Contained. */
  variant?: 'text' | 'outlined' | 'contained';
  /** Figma "Icon=Yes": an icon name shown before the label. */
  icon?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
}

export function Button({ variant = 'contained', icon, disabled, fullWidth, type = 'button', onClick, children }: ButtonProps) {
  const cls = ['asp-btn', 'button', 'asp-btn--' + variant, fullWidth ? 'asp-btn--full' : ''].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {icon ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
    </button>
  );
}
