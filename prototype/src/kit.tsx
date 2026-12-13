import React from 'react';
import { Logo, Button, TextField, Icon, PatternSurface } from '../../src';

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
  /** Replaces the logo row, e.g. a Back link or a Later button. */
  top?: React.ReactNode;
  children: React.ReactNode;
  bottom?: React.ReactNode;
  className?: string;
}

/** Cream screen with the optional pattern edge, A mark and bottom buttons. */
export function Screen({ edge = true, logo = true, top, children, bottom, className }: ScreenProps) {
  return (
    <div className={'proto-screen' + (className ? ' ' + className : '')}>
      {edge ? <Edge /> : null}
      {top ? <div className="proto-toprow">{top}</div> : logo ? <TopLogo /> : null}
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

/** +44 code field and mobile number, as on every phone screen in the file. */
export function PhoneNumberFields() {
  return (
    <div className="proto-phone-row">
      <TextField variant="outlined" label="Code" defaultValue="+44" trailing={<FlagUK />} className="proto-code" />
      <TextField variant="outlined" placeholder="Mobile number" type="tel" inputMode="tel" />
    </div>
  );
}

/** Peach disc back button (Figma "back arrow"). */
export function BackDisc({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="proto-backdisc" onClick={onClick} aria-label={label}>
      <Icon name="arrow-back" size={18} />
    </button>
  );
}

/** Navy 40px next button with the peach progress arc around it (tutorial screens). */
export function NextRing({ step, of, onClick, disabled }: { step: number; of: number; onClick: () => void; disabled?: boolean }) {
  const r = 27, c = 2 * Math.PI * r, part = c * (step / of);
  return (
    <button type="button" className="proto-nextring" disabled={disabled} onClick={onClick} aria-label={step === of ? 'Finish' : 'Next'}>
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--secondary-500)" strokeWidth="2" strokeLinecap="round"
          strokeDasharray={part + ' ' + c} transform="rotate(90 32 32)" />
      </svg>
      <span><Icon name="arrow-forward" size={18} /></span>
    </button>
  );
}

/** Step counter "1 . ." with the current step large. */
export function StepDots({ step, of }: { step: number; of: number }) {
  return (
    <span className="proto-steps" aria-label={'Step ' + step + ' of ' + of}>
      {Array.from({ length: of }, (_, i) => i + 1 === step ? <b key={i}>{step}</b> : <i key={i} />)}
    </span>
  );
}

export interface TutoProps {
  step: number;
  of: number;
  /** Position shown in the counter when the file shows more dots than pages. */
  dots?: number;
  img: string;
  title: string;
  body: string;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
}

/** Tutorial page: white illustration top, cream text panel, step counter, skip and the next ring. */
export function Tuto({ step, of, dots, img, title, body, onBack, onNext, onSkip }: TutoProps) {
  return (
    <div className="proto-tuto">
      <div className="proto-tuto__top">
        <div className="proto-tuto__bar">
          <BackDisc onClick={onBack} />
          <StepDots step={step} of={dots || of} />
          <Button variant="text" onClick={onSkip}>Skip</Button>
        </div>
        <img src={img} alt="" />
      </div>
      <div className="proto-tuto__panel">
        <h1 className="headline-6">{title}</h1>
        <p className="body-1">{body}</p>
        <NextRing step={step} of={of} onClick={onNext} />
      </div>
    </div>
  );
}

/** Bottom sheet over a navy scrim (Figma "Message" frames): handle, title, text and one action. */
export function BottomSheet({ title, children, action, onClose }: { title: React.ReactNode; children: React.ReactNode; action: React.ReactNode; onClose: () => void }) {
  React.useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, [onClose]);
  return (
    <div className="proto-sheet" role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined}>
      <div className="proto-sheet__scrim" onClick={onClose} />
      <div className="proto-sheet__card">
        <span className="proto-sheet__handle" aria-hidden="true" />
        <h2 className="headline-6">{title}</h2>
        <div className="body-1">{children}</div>
        <div className="proto-sheet__actions">{action}</div>
      </div>
    </div>
  );
}

/** Top-left text button with a back arrow (Figma "Back"). */
export function BackLink({ onClick }: { onClick: () => void }) {
  return <div className="proto-backlink"><Button variant="text" icon="arrow-back" onClick={onClick}>Back</Button></div>;
}

/** Curved patterned header of the main screens (menu, logo or a title). Tone "blue" while an intervention runs. */
export function MainHead({ onMenu, tone = 'cream', title, subtitle, onSubtitle }: { onMenu: () => void; tone?: 'cream' | 'blue'; title?: string; subtitle?: string; onSubtitle?: () => void }) {
  return (
    <PatternSurface tone="cream" className={'proto-main__head is-' + tone}>
      <button type="button" className="proto-iconbtn" aria-label="Menu" onClick={onMenu}><Icon name="menu" /></button>
      {title ? (
        <div className="proto-main__title"><div className="headline-6">{title}</div>{subtitle ? (onSubtitle ? <button type="button" className="proto-subbtn body-1" onClick={onSubtitle}>{subtitle}</button> : <div className="body-1">{subtitle}</div>) : null}</div>
      ) : <Logo width={96} />}
      <span style={{ width: 40 }} />
    </PatternSurface>
  );
}

/** Full-screen message on the topo pattern with the peach dot (Welcome, Job completed, Cancel your call, Thank you). */
export function Splash({ title, children, actions }: { title: React.ReactNode; children: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div className="proto-welcome">
      <PatternSurface tone="cream" className="proto-welcome__art">
        <div className="proto-welcome__logo"><Logo mark width={44} /></div>
        <span className="proto-welcome__dot" />
      </PatternSurface>
      <div className="proto-welcome__panel">
        <h1 className="headline-4">{title}</h1>
        <div className="body-1 proto-welcome__text">{children}</div>
        <BottomBar align={React.Children.count(actions) > 1 ? 'between' : 'end'}>{actions}</BottomBar>
      </div>
    </div>
  );
}

type Pt = [number, number];

/**
 * Street map (the real London map from the Figma navigation screen) with markers on top.
 * On open the camera eases in on `focus`, like a map app flying to a place.
 */
export function MapView({ children, focus = [207, 448] }: { children?: React.ReactNode; focus?: Pt }) {
  return (
    <div className="proto-map">
      <div className="proto-map__cam" style={{ transformOrigin: `${focus[0]}px ${focus[1]}px` }}>{children}</div>
    </div>
  );
}

/** Google Maps style "you are here": dot, accuracy halo and a ring that keeps spreading. */
export function MapMe({ at, tone }: { at: Pt; tone?: 'blue' }) {
  return <span className={'proto-me' + (tone ? ' is-' + tone : '')} style={{ left: at[0], top: at[1] }} aria-hidden="true" />;
}

/** Radar rings spreading from a point while the app looks for guards. */
export function MapSearch({ at }: { at: Pt }) {
  return <span className="proto-radar" style={{ left: at[0], top: at[1] }} aria-hidden="true"><i /><i /><i /></span>;
}

/**
 * Route line drawn on like a map app (white casing under a coloured line), with an optional
 * marker that drives along it. `points` are map pixels.
 */
export function MapRoute({ points, mover, duration = 9 }: { points: Pt[]; mover?: React.ReactNode; duration?: number }) {
  const d = 'M' + points.map((p) => p.join(' ')).join(' L');
  return (
    <>
      <svg className="proto-route" viewBox="0 0 414 896" aria-hidden="true">
        <path className="proto-route__casing" d={d} pathLength={1} />
        <path className="proto-route__line" d={d} pathLength={1} />
      </svg>
      {mover ? <span className="proto-mover" style={{ offsetPath: `path('${d}')`, animationDuration: `${duration}s` } as React.CSSProperties}>{mover}</span> : null}
    </>
  );
}

/** Press-and-hold: `pressed` while the finger is down, `onDone` after `ms`. Enter or Space skips the wait. */
export function useHold(ms: number, onDone: () => void) {
  const [pressed, setPressed] = React.useState(false);
  const timer = React.useRef<number>();
  const stop = () => { window.clearTimeout(timer.current); setPressed(false); };
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return {
    pressed,
    handlers: {
      onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture?.(e.pointerId); setPressed(true); timer.current = window.setTimeout(onDone, ms); },
      onPointerUp: stop,
      onPointerCancel: stop,
      onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
      onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onDone(); } },
    },
  };
}

export { Button };

/** Cream page with a back arrow and a title (Figma "Top / Back + title"). */
export function Page({ nav, title, children, bottom, pattern }: { nav: Nav; title: string; children: React.ReactNode; bottom?: React.ReactNode; pattern?: boolean }) {
  const body = <div className="proto-page__body">{children}</div>;
  return (
    <div className="proto-page">
      <header className="proto-page__bar">
        <button type="button" className="proto-iconbtn" aria-label="Back" onClick={nav.back}><Icon name="arrow-back" /></button>
        <h1 className="headline-6">{title}</h1>
      </header>
      {pattern ? <PatternSurface tone="cream" className="proto-page__scroll">{body}</PatternSurface> : <div className="proto-page__scroll">{body}</div>}
      {bottom}
    </div>
  );
}
