import React from 'react';
import { createRoot } from 'react-dom/client';
import { Logo } from '../../src';
import { FlowDef, ScreenDef, Phone, notBuilt, Nav } from './kit';
import { signin } from './flows/signin';
import { companySignup } from './flows/companySignup';
import { employeeSignup } from './flows/employeeSignup';
import { intervention } from './flows/intervention';
import { teamPayment } from './flows/teamPayment';
import { securityIntervention } from './flows/securityIntervention';
import { securitySignup } from './flows/securitySignup';
import { companyProfile } from './flows/companyProfile';
import { employeeProfile } from './flows/employeeProfile';
import { securityProfile } from './flows/securityProfile';
import { securityIdentity } from './flows/securityIdentity';

/** Flows in the order of the Figma "UI Design" page. Each PR adds one. */
const FLOWS: FlowDef[] = [signin, companySignup, employeeSignup, intervention, securitySignup, securityIntervention, companyProfile, teamPayment, employeeProfile, securityProfile, securityIdentity];

/** Targets in flows that are not built yet: they show a placeholder. */
const PENDING = ['Allert your community'].map(notBuilt);

/** Placeholder ids used by earlier flows, now pointing at the built screens. */
const ALIAS: Record<string, string> = { 'todo-contact-us': 'contact-us', 'todo-terms-and-conditions': 'terms', 'todo-company-menu': 'company-menu', 'todo-team-members': 'team-members', 'todo-choose-payment-plan': 'payment-plans', 'todo-security-profile': 'security-profile-empty', 'todo-security-menu': 'security-menu' };

const ALL: Record<string, ScreenDef> = {};
for (const f of FLOWS) for (const s of f.screens) ALL[s.id] = s;
for (const s of PENDING) if (!ALL[s.id]) ALL[s.id] = s;

/** Screen id from the address: "#screen-id" (older links used "#/screen-id"). */
const readHash = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || FLOWS[0].screens[0].id;
const resolve = (id: string) => (ALL[ALIAS[id]] || ALL[id] || ALL[FLOWS[0].screens[0].id]);

type Layer = { key: string; el: React.ReactNode; anim: string };

/**
 * Keeps the screen history so the app can tell forward from back, and keeps the old screen
 * on stage for a moment so it can slide away under the new one, like a native app.
 */
function useScreens(nav: Nav) {
  const stack = React.useRef<string[]>([]);
  const make = (id: string, anim: string): Layer => { const s = resolve(id); return { key: s.id + ':' + Date.now(), el: s.render(nav), anim }; };
  const [layers, setLayers] = React.useState<Layer[]>(() => { const id = resolve(readHash()).id; stack.current = [id]; return [make(id, 'is-still')]; });
  React.useEffect(() => {
    const on = () => {
      const id = resolve(readHash()).id;
      const st = stack.current;
      if (st[st.length - 1] === id) return;
      const back = st.length > 1 && st[st.length - 2] === id;
      const from = st[st.length - 1];
      if (back) st.pop(); else st.push(id);
      if (st.length > 50) st.splice(0, st.length - 50);
      // A menu slides in from the left; the screen under it moves the other way.
      const side = /menu$/.test(back ? from : id);
      setLayers((ls) => [
        { ...ls[ls.length - 1], anim: (back ? 'is-leave-back' : 'is-leave') + (side ? (back ? ' is-side' : ' is-under-side') : '') },
        make(id, (back ? 'is-enter-back' : 'is-enter') + (side ? (back ? ' is-under-side' : ' is-side') : '')),
      ]);
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const settle = (key: string) => setLayers((ls) => (ls[ls.length - 1].key === key ? [{ ...ls[ls.length - 1], anim: 'is-still' }] : ls));
  return { layers, settle, current: resolve(stack.current[stack.current.length - 1]) };
}

/** A soft ink ripple from the point a button is pressed, on every button in the app. */
function useRipples() {
  React.useEffect(() => {
    const on = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('.proto-phone button, .proto-phone a.asp-btn, .proto-phone .asp-chip') as HTMLElement | null;
      if (!t || t.classList.contains('proto-bigbtn') || (t as HTMLButtonElement).disabled) return;
      const r = t.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const ink = document.createElement('span');
      ink.className = 'proto-ink';
      ink.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
      t.style.overflow = t.style.overflow || 'hidden';
      t.appendChild(ink);
      setTimeout(() => ink.remove(), 650);
    };
    addEventListener('pointerdown', on);
    return () => removeEventListener('pointerdown', on);
  }, []);
}

function App() {
  const nav = React.useMemo<Nav>(() => ({ go: (next: string) => { location.hash = next; }, back: () => history.back() }), []);
  const { layers, settle, current } = useScreens(nav);
  const [menu, setMenu] = React.useState(false);
  useRipples();
  React.useEffect(() => setMenu(false), [current.id]);
  React.useLayoutEffect(() => {
    // Fill the whole screen: scale to the full width, then stretch the height to whatever is left.
    const fit = () => {
      const k = innerWidth / 414;
      document.documentElement.style.setProperty('--k', String(k));
      document.documentElement.style.setProperty('--ph', innerHeight / k + 'px');
    };
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  const links = FLOWS.map((f) => (
    <div key={f.id} className="proto-nav__flow">
      <div className="overline asp-muted">{f.title}</div>
      {f.screens.map((s) => (
        <a key={s.id} href={'#' + s.id} onClick={() => setMenu(false)} className={'body-2' + (s.id === current.id ? ' is-on' : '')} aria-current={s.id === current.id ? 'page' : undefined}>{s.title}</a>
      ))}
    </div>
  ));
  return (
    <div className="proto-app">
      <nav className={'proto-nav' + (menu ? ' is-open' : '')} aria-label="Screens">
        <div className="proto-nav__brand"><Logo width={120} /><span className="caption asp-muted">App prototype</span></div>
        {links}
      </nav>
      {menu ? <div className="proto-nav__scrim" onClick={() => setMenu(false)} /> : null}
      <main className="proto-stage">
        <Phone>
          {layers.map((l) => (
            <div key={l.key} className={'proto-layer ' + l.anim} onAnimationEnd={(e) => { if (e.target === e.currentTarget && l.anim.startsWith('is-enter')) settle(l.key); }}
              aria-hidden={l.anim.startsWith('is-leave') || undefined}>{l.el}</div>
          ))}
        </Phone>
        <div className="caption asp-muted proto-meta">{current.title}{current.node ? ' · Figma ' + current.node : ''}</div>
      </main>
      <button type="button" className="proto-screens" aria-label="All screens" aria-expanded={menu} onClick={() => setMenu(!menu)}><span /><span /><span /></button>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
