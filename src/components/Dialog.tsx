import React from 'react';
import { Icon } from './Icon';

export interface DialogProps {
  /** Figma "1. Title", "2. Title + Icon" or "3. No title". */
  title?: React.ReactNode;
  icon?: string;
  children?: React.ReactNode;
  /** Text buttons, right aligned. */
  actions?: React.ReactNode;
  /** Renders inline when false (for docs); as a modal over a scrim when true. */
  modal?: boolean;
  onClose?: () => void;
}

export function Dialog({ title, icon, children, actions, modal, onClose }: DialogProps) {
  const box = (
    <div className={'asp-dialog' + (icon ? ' has-icon' : '')} role="dialog" aria-modal={modal || undefined} aria-label={typeof title === 'string' ? title : undefined}>
      {icon ? <span className="asp-dialog__icon"><Icon name={icon} /></span> : null}
      {title ? <h2 className="asp-dialog__title headline-6">{title}</h2> : null}
      <div className="asp-dialog__body body-2">{children}</div>
      {actions ? <div className="asp-dialog__actions">{actions}</div> : null}
    </div>
  );
  if (!modal) return box;
  return <div className="asp-scrim" onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}>{box}</div>;
}
