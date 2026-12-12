import React from 'react';
import { Icon } from './Icon';

export interface TextFieldProps {
  label: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  helper?: string;
  /** Shows the Error state and replaces the helper text. */
  error?: string;
  disabled?: boolean;
  type?: string;
  id?: string;
  onChange?: (value: string) => void;
}

/** Outlined text field. Figma states: Inactive, Input, Focused, Error. Focus is live. */
export function TextField({ label, value, defaultValue, placeholder, helper, error, disabled, type = 'text', id, onChange }: TextFieldProps) {
  const autoId = React.useId ? React.useId() : 'asp-tf';
  const fid = id || autoId;
  return (
    <div className={'asp-field' + (error ? ' is-error' : '') + (disabled ? ' is-disabled' : '')}>
      <label className="asp-field__label caption" htmlFor={fid}>{label}</label>
      <div className="asp-field__box">
        <input id={fid} className="asp-field__input body-1" type={type} value={value} defaultValue={defaultValue}
          placeholder={placeholder} disabled={disabled} aria-invalid={!!error}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
        {error ? <Icon name="error" size={20} className="asp-field__icon" /> : null}
      </div>
      {error || helper ? <div className="asp-field__helper caption">{error || helper}</div> : null}
    </div>
  );
}
