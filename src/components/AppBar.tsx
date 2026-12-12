import React from 'react';
import { Icon } from './Icon';

export interface AppBarProps {
  title: React.ReactNode;
  /** Figma "A. Regular" (56px) or "B. Extended" (126px, with a logo or big number). */
  variant?: 'regular' | 'extended';
  /** Figma "b. Raised": adds elevation-4. */
  raised?: boolean;
  /** Leading navigation icon: "menu" or "arrow-back". */
  navIcon?: string;
  onNav?: () => void;
  /** Right-side content, e.g. a date in secondary-500 or icon buttons. */
  actions?: React.ReactNode;
  /** Extended only: the large figure under the title (a number or the logo). */
  figure?: React.ReactNode;
}

export function AppBar({ title, variant = 'regular', raised, navIcon = 'menu', onNav, actions, figure }: AppBarProps) {
  return (
    <header className={'asp-appbar asp-appbar--' + variant + (raised ? ' is-raised' : '')}>
      <div className="asp-appbar__row">
        {navIcon ? (
          <button type="button" className="asp-iconbtn" aria-label={navIcon === 'menu' ? 'Open menu' : 'Back'} onClick={onNav}>
            <Icon name={navIcon} />
          </button>
        ) : null}
        <h1 className="asp-appbar__title headline-6">{title}</h1>
        {actions ? <div className="asp-appbar__actions caption">{actions}</div> : null}
      </div>
      {variant === 'extended' && figure ? <div className="asp-appbar__figure headline-4">{figure}</div> : null}
    </header>
  );
}
