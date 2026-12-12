import React from 'react';
import { Icon } from './Icon';
import { Avatar } from './Misc';
import { Logo } from './Logo';

/** Figma "ΩElements/1. Container" states (a. Enabled … h. disabled). */
export type CardState = 'enabled' | 'hover' | 'focused' | 'pressed' | 'dragged' | 'selected' | 'disabled';

export interface CardContainerProps {
  /** Figma "A. Elevated" (shadow) or "B. Outlined" (hairline). */
  variant?: 'elevated' | 'outlined';
  /** Shows a state on purpose (specs, drag previews). Clickable cards also get hover, focus and press live. */
  state?: CardState;
  /** Corner radius: "lg" (16px) for full cards, "sm" (4px) for the bare tile container. */
  radius?: 'sm' | 'lg';
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** The bare surface every card is built on (Figma "ΩElements/1. Container"). */
export function CardContainer({ variant = 'elevated', state = 'enabled', radius = 'lg', onClick, className, style, children }: CardContainerProps) {
  const interactive = !!onClick && state !== 'disabled';
  return (
    <div
      className={'asp-card asp-card--' + variant + ' asp-card--r-' + radius + ' is-' + state + (interactive ? ' is-interactive' : '') + (className ? ' ' + className : '')}
      style={style}
      onClick={interactive ? onClick : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={onClick ? state === 'selected' : undefined}
      aria-disabled={state === 'disabled' || undefined}
      onKeyDown={interactive ? (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick!(); } } : undefined}
    >
      {children}
      {state === 'selected' ? <span className="asp-card__check"><Icon name="check-circle" /></span> : null}
    </div>
  );
}

export interface CardProps extends Omit<CardContainerProps, 'children' | 'radius'> {
  /** Avatar image URL, or a node. A string that is not a URL is used as initials. */
  avatar?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Orange headline, as on the Figma "Account switcher" card. */
  accentTitle?: boolean;
  /** Icon at the end of the header: "close", "share", or any node. Hidden while selected (the check takes its place). */
  headerAction?: 'close' | 'share' | React.ReactNode;
  onHeaderAction?: () => void;
  /** Divider under the header (Figma "Account switcher" card). */
  headerDivider?: boolean;
  /** Image area (Figma "1. Image top"): a URL, a node, or true for the grey A-mark placeholder. */
  media?: React.ReactNode | true;
  /** Main text. Muted grey under an image, navy otherwise (as in Figma). */
  body?: React.ReactNode;
  /** Buttons row (Figma "Buttons"), usually text Buttons. */
  actions?: React.ReactNode;
  actionsAlign?: 'start' | 'end';
  children?: React.ReactNode;
}

function isUrl(v: unknown): v is string {
  return typeof v === 'string' && /^(https?:|data:|\/|\.\/)/.test(v);
}

/** Full card from the Figma Cards page: header, optional image, text and buttons. */
export function Card({
  avatar, title, subtitle, accentTitle, headerAction, onHeaderAction, headerDivider, media, body, actions, actionsAlign, children, ...container
}: CardProps) {
  const selected = container.state === 'selected';
  let action: React.ReactNode = null;
  if (!selected && headerAction) {
    if (headerAction === 'close' || headerAction === 'share') {
      action = (
        <button type="button" className="asp-card__action" aria-label={headerAction === 'close' ? 'Close' : 'Share'}
          onClick={(e) => { e.stopPropagation(); onHeaderAction && onHeaderAction(); }}>
          <Icon name={headerAction as string} />
        </button>
      );
    } else action = headerAction;
  }
  const hasHeader = avatar || title || subtitle || action;
  return (
    <CardContainer {...container} radius="lg">
      {hasHeader ? (
        <div className={'asp-card__header' + (headerDivider ? ' has-divider' : '')}>
          {avatar ? (typeof avatar === 'string' ? <Avatar shape="square" name={isUrl(avatar) ? String(title || '') : String(avatar)} src={isUrl(avatar) ? avatar : undefined} /> : avatar) : null}
          <div className="asp-card__heading">
            {title ? <div className={'headline-6' + (accentTitle ? ' asp-accent' : '')}>{title}</div> : null}
            {subtitle ? <div className="body-2">{subtitle}</div> : null}
          </div>
          {action}
        </div>
      ) : null}
      {media ? (
        <div className="asp-card__media">
          {media === true ? <span className="asp-card__placeholder"><Logo mark variant="mono-navy" width={128} /></span> : isUrl(media) ? <img src={media} alt="" /> : media}
        </div>
      ) : null}
      {body ? <div className={'asp-card__text body-2' + (media ? ' asp-muted' : '')}>{body}</div> : null}
      {children}
      {actions ? <div className={'asp-card__actions' + (actionsAlign === 'end' ? ' is-end' : '')}>{actions}</div> : null}
    </CardContainer>
  );
}
