import React from 'react';
import { Icon } from './Icon';

export interface TextFieldProps {
  /** Required for "stacked". For "outlined" it sits in the border notch; leave it out for a placeholder-only field. */
  label?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  helper?: string;
  /** Shows the Error state and replaces the helper text. */
  error?: string;
  disabled?: boolean;
  /** Focus the input when it mounts. */
  autoFocus?: boolean;
  type?: string;
  id?: string;
  onChange?: (value: string) => void;
  /** "stacked" puts the label above the box; "outlined" is the Figma Material field (56px, label in the border notch, placeholder inside). */
  variant?: 'stacked' | 'outlined';
  /** Node at the end of the box, e.g. a flag or an icon (Figma "Trailing Icon"). */
  trailing?: React.ReactNode;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  className?: string;
}

/** Outlined text field. Figma states: Inactive, Input, Focused, Error. Focus is live. */
export function TextField({ label, value, defaultValue, placeholder, helper, error, disabled, autoFocus, type = 'text', id, onChange, variant = 'stacked', trailing, inputMode, className }: TextFieldProps) {
  const autoId = React.useId ? React.useId() : 'asp-tf';
  const fid = id || autoId;
  if (variant === 'outlined') {
    return (
      <div className={'asp-ofield' + (placeholder ? ' has-placeholder' : '') + (error ? ' is-error' : '') + (disabled ? ' is-disabled' : '') + (className ? ' ' + className : '')}>
        <div className="asp-ofield__box">
          <input id={fid} className="asp-ofield__input body-1" type={type} value={value} defaultValue={defaultValue} inputMode={inputMode}
            placeholder={placeholder || ' '} disabled={disabled} autoFocus={autoFocus} aria-invalid={!!error} aria-label={label ? undefined : placeholder}
            onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
          {label ? <label className="asp-ofield__label caption" htmlFor={fid}>{label}</label> : null}
          {error ? <Icon name="error" size={24} className="asp-ofield__icon" /> : trailing ? <span className="asp-ofield__trailing">{trailing}</span> : null}
        </div>
        {error || helper ? <div className="asp-ofield__helper caption">{error || helper}</div> : null}
      </div>
    );
  }
  return (
    <div className={'asp-field' + (error ? ' is-error' : '') + (disabled ? ' is-disabled' : '') + (className ? ' ' + className : '')}>
      <label className="asp-field__label caption" htmlFor={fid}>{label}</label>
      <div className="asp-field__box">
        <input id={fid} className="asp-field__input body-1" type={type} value={value} defaultValue={defaultValue}
          placeholder={placeholder} disabled={disabled} autoFocus={autoFocus} aria-invalid={!!error}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
        {error ? <Icon name="error" size={20} className="asp-field__icon" /> : null}
      </div>
      {error || helper ? <div className="asp-field__helper caption">{error || helper}</div> : null}
    </div>
  );
}
