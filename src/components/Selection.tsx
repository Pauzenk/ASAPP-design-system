import React from 'react';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  /** Figma "Active=No". */
  disabled?: boolean;
  label?: React.ReactNode;
  name?: string;
  value?: string;
  onChange?: (checked: boolean) => void;
}

export function Checkbox({ checked, defaultChecked, disabled, label, name, value, onChange }: CheckboxProps) {
  return (
    <label className={'asp-check body-2' + (disabled ? ' is-disabled' : '')}>
      <input type="checkbox" checked={checked} defaultChecked={defaultChecked} disabled={disabled} name={name} value={value}
        onChange={onChange ? (e) => onChange(e.target.checked) : undefined} />
      <span className="asp-check__box" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" /></svg>
      </span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}

export interface RadioProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  label?: React.ReactNode;
  name: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function Radio({ checked, defaultChecked, disabled, label, name, value, onChange }: RadioProps) {
  return (
    <label className={'asp-radio body-2' + (disabled ? ' is-disabled' : '')}>
      <input type="radio" checked={checked} defaultChecked={defaultChecked} disabled={disabled} name={name} value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
      <span className="asp-radio__dot" aria-hidden="true" />
      {label ? <span>{label}</span> : null}
    </label>
  );
}
