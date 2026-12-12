import React from 'react';
import { Logo, Button } from '../../src';

/** Navigation handed to every screen: go to a screen id, or back. */
export interface Nav {
  go: (id: string) => void;
  back: () => void;
}

export interface ScreenDef {
  id: string;
  /** Figma frame name, kept verbatim so screens can be found in the file. */
  title: string;
  /** Figma node id of the frame. */
  node: string;
  render: (nav: Nav) => React.ReactElement;
}

export interface FlowDef {
  id: string;
  title: string;
  screens: ScreenDef[];
}

/** 414 x 896 frame with the 40px corners the Figma screens use. Taller screens scroll inside. */
export function Phone({ children }: { children: React.ReactNode }) {
  return <div className="proto-phone">{children}</div>;
}

/** Thin strip of the topographic pattern down the left edge (Figma "Group 72"). */
export function Edge() {
  return <div className="proto-edge" aria-hidden="true" />;
}

/** Figma "1. Top / B. Extended / Logo or Number": the A mark top left. */
export function TopLogo() {
  return (
    <div className="proto-toplogo">
      <Logo mark width={44} />
    </div>
  );
}

/** Figma "Buttons for Cards/Buttons" pinned at the foot of a screen. */
export function BottomBar({ children, align = 'between' }: { children: React.ReactNode; align?: 'between' | 'end' | 'center' }) {
  return <div className={'proto-bottombar is-' + align}>{children}</div>;
}

export interface ScreenProps {
  edge?: boolean;
  logo?: boolean;
  children: React.ReactNode;
  bottom?: React.ReactNode;
  className?: string;
}

/** Cream screen with the optional pattern edge, A mark and bottom buttons. */
export function Screen({ edge = true, logo = true, children, bottom, className }: ScreenProps) {
  return (
    <div className={'proto-screen' + (className ? ' ' + className : '')}>
      {edge ? <Edge /> : null}
      {logo ? <TopLogo /> : null}
      <div className="proto-body">{children}</div>
      {bottom}
    </div>
  );
}

/** Small UK flag used as the trailing icon of the phone code field (Figma "content/united-kingdom"). */
export function FlagUK({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 60 36" aria-label="United Kingdom" role="img" style={{ borderRadius: 2 }}>
      <clipPath id="uk-c"><rect width="60" height="36" rx="2" /></clipPath>
      <g clipPath="url(#uk-c)">
        <rect width="60" height="36" fill="#012169" />
        <path d="M0 0l60 36M60 0L0 36" stroke="#fff" strokeWidth="7" />
        <path d="M0 0l60 36M60 0L0 36" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0v36M0 18h60" stroke="#fff" strokeWidth="11" />
        <path d="M30 0v36M0 18h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

/** Placeholder for a target that belongs to a flow not built yet. */
export function notBuilt(name: string): ScreenDef {
  return {
    id: 'todo-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: name,
    node: '',
    render: (nav) => (
      <Screen bottom={<BottomBar align="end"><Button variant="outlined" onClick={nav.back}>Back</Button></BottomBar>}>
        <div className="proto-todo">
          <div className="headline-6">{name}</div>
          <p className="body-2 asp-muted">This screen is in a flow that is not built yet.</p>
        </div>
      </Screen>
    ),
  };
}

export { Button };
