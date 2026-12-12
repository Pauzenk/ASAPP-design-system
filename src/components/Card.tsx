import React from 'react';

export interface CardProps {
  /** Figma "A. Elevated" or "B. Outlined". */
  variant?: 'elevated' | 'outlined';
  /** Figma container states. Interactive cards get hover, focus and press live. */
  state?: 'enabled' | 'selected' | 'dragged' | 'disabled';
  /** Image area on top (Figma "1. Image top"): a URL or a node. */
  media?: React.ReactNode;
  overline?: React.ReactNode;
  title?: React.ReactNode;
  body?: React.ReactNode;
  /** Buttons row at the bottom (Figma "Buttons for Cards"). */
  actions?: React.ReactNode;
  onClick?: () => void;
  children?: React.ReactNode;
}

export function Card({ variant = 'elevated', state = 'enabled', media, overline, title, body, actions, onClick, children }: CardProps) {
  const Tag: any = onClick ? 'button' : 'div';
  return (
    <Tag type={onClick ? 'button' : undefined} className={'asp-card asp-card--' + variant + ' is-' + state + (onClick ? ' is-interactive' : '')}
      onClick={onClick} disabled={onClick && state === 'disabled' ? true : undefined} aria-pressed={onClick ? state === 'selected' : undefined}>
      {media ? <div className="asp-card__media">{typeof media === 'string' ? <img src={media} alt="" /> : media}</div> : null}
      {overline || title || body || children ? (
        <div className="asp-card__body">
          {overline ? <div className="overline asp-muted">{overline}</div> : null}
          {title ? <div className="headline-6">{title}</div> : null}
          {body ? <div className="body-2 asp-muted">{body}</div> : null}
          {children}
        </div>
      ) : null}
      {actions ? <div className="asp-card__actions">{actions}</div> : null}
    </Tag>
  );
}
