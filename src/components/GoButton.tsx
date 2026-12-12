import React from 'react';
import { Icon } from './Icon';

export interface GoButtonProps {
  /** Figma "Property 1": Non active, Active, Plus, Arrivé. */
  state?: 'inactive' | 'active' | 'plus' | 'arrived';
  /** Accessible name, e.g. "Start the mission". */
  label: string;
  onClick?: () => void;
}

const ICON: Record<string, string> = { inactive: 'arrow-forward', active: 'arrow-forward', plus: 'add', arrived: 'check' };

/** The 64px round action button that moves a flow forward. */
export function GoButton({ state = 'active', label, onClick }: GoButtonProps) {
  return (
    <button type="button" aria-label={label} className={'asp-go asp-go--' + state} disabled={state === 'inactive'} onClick={onClick}>
      <Icon name={ICON[state]} size={28} />
    </button>
  );
}

export interface BottomButtonProps {
  /** Figma "Bottom button Go": Active or Non active. */
  active?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}

/** Full-width bottom action bar with a Go arrow, pinned under a form or card. */
export function BottomButton({ active = true, children, onClick }: BottomButtonProps) {
  return (
    <button type="button" className={'asp-bottom button' + (active ? ' is-active' : '')} disabled={!active} onClick={onClick}>
      <span>{children}</span>
      <span className="asp-bottom__go"><Icon name="arrow-forward" size={22} /></span>
    </button>
  );
}

export interface NumberChoiceProps {
  value: number | string;
  /** Figma "Property 1": Choosen or Not choosen. */
  chosen?: boolean;
  onClick?: () => void;
}

/** A round number picker (64px chosen, 56px otherwise), e.g. number of guards. */
export function NumberChoice({ value, chosen, onClick }: NumberChoiceProps) {
  return (
    <button type="button" aria-pressed={!!chosen} className={'asp-number headline-6' + (chosen ? ' is-chosen' : '')} onClick={onClick}>
      {value}
    </button>
  );
}
