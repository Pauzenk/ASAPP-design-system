import React from 'react';

export interface PatternSurfaceProps {
  /** Ground and line colour: cream (default), white, navy or peach. */
  tone?: 'cream' | 'white' | 'navy' | 'peach';
  /** Element to render, e.g. "section" or "header". */
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * A surface of any size covered with the topographic pattern, repeated at its original 300px tile.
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
