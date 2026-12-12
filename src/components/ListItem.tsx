import React from 'react';

export interface ListItemProps {
  primary: React.ReactNode;
  secondary?: React.ReactNode;
  overline?: React.ReactNode;
  /** Left icon, avatar or image (Figma "Left aligned avatar/icon/image"). */
  leading?: React.ReactNode;
  /** Right icon or caption (Figma "right aligned icon/caption"). */
  trailing?: React.ReactNode;
  /** Three-line items wrap the secondary text to two lines. */
  lines?: 1 | 2 | 3;
  onClick?: () => void;
}

export function ListItem({ primary, secondary, overline, leading, trailing, lines, onClick }: ListItemProps) {
  const n = lines || (secondary ? 2 : 1);
  const Tag: any = onClick ? 'button' : 'div';
  return (
    <Tag type={onClick ? 'button' : undefined} className={'asp-list asp-list--' + n + (onClick ? ' is-interactive' : '')} onClick={onClick}>
      {leading ? <span className="asp-list__lead">{leading}</span> : null}
      <span className="asp-list__text">
        {overline ? <span className="overline asp-muted">{overline}</span> : null}
        <span className="subtitle-1">{primary}</span>
        {secondary ? <span className="body-2 asp-muted asp-list__sec">{secondary}</span> : null}
      </span>
      {trailing ? <span className="asp-list__trail caption asp-muted">{trailing}</span> : null}
    </Tag>
  );
}
