import React from 'react';
import { Icon } from './Icon';

export interface ChipProps {
  /** Figma "State": a. Disabled, b. Selected, c. Outlined, On Surface. */
  state?: 'outlined' | 'selected' | 'disabled' | 'on-surface';
  /** Figma "Icon=Yes": icon name before the label. */
  icon?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export function Chip({ state = 'outlined', icon, onClick, children }: ChipProps) {
  return (
    <button type="button" className={'asp-chip body-2 asp-chip--' + state} aria-pressed={state === 'selected'} disabled={state === 'disabled'} onClick={onClick}>
      {icon ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
    </button>
  );
}
