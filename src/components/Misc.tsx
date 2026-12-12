import React from 'react';
import { Icon } from './Icon';

export interface DividerProps {
  /** Centered word, as in the file's "or" divider. */
  label?: string;
}

export function Divider({ label }: DividerProps) {
  if (!label) return <hr className="asp-divider" />;
  return (
    <div className="asp-divider-label caption" role="separator">
      <span /> <b>{label}</b> <span />
    </div>
  );
}

export interface ProgressCircularProps {
  size?: number;
  label?: string;
}

export function ProgressCircular({ size = 44, label = 'Loading' }: ProgressCircularProps) {
  return (
    <svg className="asp-progress" width={size} height={size} viewBox="0 0 44 44" role="progressbar" aria-label={label}>
      <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" className="asp-progress__track" />
      <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" strokeLinecap="round" className="asp-progress__bar" strokeDasharray="80 200" />
    </svg>
  );
}

export interface MenuProps {
  items: string[];
  selected?: string;
  onSelect?: (item: string) => void;
}

/** Dropdown menu surface (Figma "1. Dropdown"). Position it yourself under its trigger. */
export function Menu({ items, selected, onSelect }: MenuProps) {
  return (
    <ul className="asp-menu" role="menu">
      {items.map((it) => (
        <li key={it} role="menuitem" tabIndex={0} className={'body-1' + (it === selected ? ' is-on' : '')}
          onClick={() => onSelect && onSelect(it)} onKeyDown={(e) => { if (e.key === 'Enter' && onSelect) onSelect(it); }}>{it}</li>
      ))}
    </ul>
  );
}

export interface MessageProps {
  /** Figma "Message left" (received) or "Message right" (sent). */
  side?: 'left' | 'right';
  children: React.ReactNode;
  time?: string;
  author?: string;
}

export function Message({ side = 'left', children, time, author }: MessageProps) {
  return (
    <div className={'asp-msg asp-msg--' + side}>
      {author ? <div className="caption asp-muted">{author}</div> : null}
      <div className="asp-msg__bubble body-2">{children}</div>
      {time ? <div className="caption asp-muted asp-msg__time">{time}</div> : null}
    </div>
  );
}

export interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
  /** "circle" for people in lists and chat; "square" (8px corners) as used in the Figma cards. */
  shape?: 'circle' | 'square';
}

export function Avatar({ name, src, size = 40, shape = 'circle' }: AvatarProps) {
  const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <span className={'asp-avatar subtitle-2' + (shape === 'square' ? ' asp-avatar--square' : '')} style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }} aria-label={name} role="img">
      {src ? <img src={src} alt="" /> : initials}
    </span>
  );
}

export interface NotificationProps {
  title: React.ReactNode;
  children?: React.ReactNode;
  icon?: string;
  onClose?: () => void;
}

/** Pop-up notification card with the warm card glow. */
export function Notification({ title, children, icon = 'notifications', onClose }: NotificationProps) {
  return (
    <div className="asp-notif" role="alert">
      <span className="asp-notif__icon"><Icon name={icon} size={22} /></span>
      <div className="asp-notif__text">
        <div className="subtitle-1">{title}</div>
        {children ? <div className="body-2 asp-muted">{children}</div> : null}
      </div>
      {onClose ? <button type="button" className="asp-iconbtn asp-iconbtn--dark" aria-label="Dismiss" onClick={onClose}><Icon name="close" size={20} /></button> : null}
    </div>
  );
}
