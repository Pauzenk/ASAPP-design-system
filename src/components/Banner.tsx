import React from 'react';
import { Icon } from './Icon';

export interface BannerProps {
  children: React.ReactNode;
  /** Figma "B. with image": an icon name or an image node on the left. */
  icon?: string;
  media?: React.ReactNode;
  /** Figma "2. two-line" banners carry text buttons under the message. */
  actions?: React.ReactNode;
}

export function Banner({ children, icon, media, actions }: BannerProps) {
  return (
    <div className={'asp-banner' + (actions ? ' asp-banner--two' : '')} role="status">
      <div className="asp-banner__row">
        {media ? <span className="asp-banner__media">{media}</span> : icon ? <span className="asp-banner__icon"><Icon name={icon} size={20} /></span> : null}
        <div className="body-2">{children}</div>
      </div>
      {actions ? <div className="asp-banner__actions">{actions}</div> : null}
    </div>
  );
}
