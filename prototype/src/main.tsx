import React from 'react';
import { createRoot } from 'react-dom/client';
import { Logo } from '../../src';
import { FlowDef, ScreenDef, Phone, notBuilt } from './kit';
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

function useHash(): [string, (id: string) => void] {
  const read = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || FLOWS[0].screens[0].id;
  const [id, setId] = React.useState(read);
  React.useEffect(() => {
    const on = () => setId(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return [id, (next) => { location.hash = '/' + next; }];
}

function App() {
  const [id, go] = useHash();
  const screen = ALL[ALIAS[id]] || ALL[id] || ALL[FLOWS[0].screens[0].id];
  const nav = React.useMemo(() => ({ go, back: () => history.back() }), []);
  return (
    <div className="proto-app">
      <nav className="proto-nav" aria-label="Screens">
        <div className="proto-nav__brand"><Logo width={120} /><span className="caption asp-muted">App prototype</span></div>
        {FLOWS.map((f) => (
          <div key={f.id} className="proto-nav__flow">
            <div className="overline asp-muted">{f.title}</div>
            {f.screens.map((s) => (
              <a key={s.id} href={'#/' + s.id} className={'body-2' + (s.id === screen.id ? ' is-on' : '')} aria-current={s.id === screen.id ? 'page' : undefined}>{s.title}</a>
            ))}
          </div>
        ))}
      </nav>
      <main className="proto-stage">
        <Phone key={screen.id}>{screen.render(nav)}</Phone>
        <div className="caption asp-muted proto-meta">{screen.title}{screen.node ? ' · Figma ' + screen.node : ''}</div>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
