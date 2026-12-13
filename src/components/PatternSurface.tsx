import React from 'react';

export interface PatternSurfaceProps {
  /** cream (default), white and peach show the beige town; navy shows the navy town. */
  tone?: 'cream' | 'white' | 'navy' | 'peach';
  /** Element to render, e.g. "section" or "header". */
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * A surface of any size covered with the town pattern, repeated at its fixed 800 x 400 tile.
 * The pattern never scales with the surface; it only repeats. Content sits above it.
 */
export function PatternSurface({ tone = 'cream', as = 'div', className, style, children }: PatternSurfaceProps) {
  const Tag: any = as;
  return (
    <Tag className={'asp-pattern asp-pattern--' + tone + (className ? ' ' + className : '')} style={style}>
      {children}
    </Tag>
  );
}
