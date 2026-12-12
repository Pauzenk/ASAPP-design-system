import React from 'react';
import { Button, TextField, Checkbox, PatternSurface, Logo, Icon } from '../../../src';
import { FlowDef, Screen, BottomBar, PhoneNumberFields, Tuto } from '../kit';

const TUTOS = [
  { img: 'img/tuto-1.png', title: 'Everywhere at any time', body: 'Your phone becomes your personal security system that can protect you at any time' },
  { img: 'img/tuto-2.png', title: 'Be safer together', body: 'Add multiple users to your account and keep everyone safe' },
  { img: 'img/tuto-3.png', title: 'Stay connected to the community', body: 'Asapp professional SIA guards will always be 1 click away!' },
];
const TUTO_NODES = ['2363:40719', '2363:40727', '2363:40735'];

/** Figma "Information business account": name, surname, e-mail and the terms checkbox. */
function CompanyInfo({ go }: { go: (id: string) => void }) {
  const [agree, setAgree] = React.useState(false);
  return (
    <Screen bottom={<BottomBar align="end"><Button variant="contained" disabled={!agree} onClick={() => go('company-welcome')}>Create my account</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Add your informations</h1>
      <div className="proto-form">
        <div className="proto-two">
          <TextField variant="outlined" label="Your First Name" defaultValue="John" />
          <TextField variant="outlined" label="Your Surname" defaultValue="Wick" />
        </div>
        <TextField variant="outlined" placeholder="Adresse e-mail" type="email" inputMode="email" />
        <Checkbox checked={agree} onChange={setAgree} label={<span className="body-1">Ok, I agree with <a className="proto-link" href="#/todo-terms-and-conditions">terms and conditions</a></span>} />
      </div>
    </Screen>
  );
}

/** Figma "Non active button": main screen before the profile is complete. */
export function NonActiveMain({ go }: { go: (id: string) => void }) {
  return (
    <div className="proto-main">
      <PatternSurface tone="cream" className="proto-main__head">
        <button type="button" className="proto-iconbtn" aria-label="Menu" onClick={() => go('todo-company-menu')}><Icon name="menu" /></button>
        <Logo width={96} />
        <span style={{ width: 40 }} />
      </PatternSurface>
      <div className="proto-main__body">
        <p className="body-1 asp-muted">Your button is not active yet</p>
        <button type="button" className="proto-bigbtn is-inactive" onClick={() => go('company-tuto-1')}>
          <span className="body-1">Please, complete<br />your account</span>
        </button>
        <button type="button" className="proto-alertbtn" onClick={() => go('todo-allert-your-community')}>
          <b className="subtitle-1">Alert</b><span className="body-2">Asapp</span>
        </button>
        <a className="proto-dial body-2" href="tel:999"><Icon name="phone" size={18} />Dial 999</a>
      </div>
    </div>
  );
}

export const companySignup: FlowDef = {
  id: 'company-signup',
  title: 'Sign up for company',
  screens: [
    ...TUTOS.map((t, i) => ({
      id: 'company-tuto-' + (i + 1), title: 'Tuto' + (i + 1), node: TUTO_NODES[i],
      render: (nav: { go: (id: string) => void; back: () => void }) => (
        <Tuto step={i + 1} of={3} {...t} onBack={nav.back} onSkip={() => nav.go('company-phone')}
          onNext={() => nav.go(i < 2 ? 'company-tuto-' + (i + 2) : 'company-phone')} />
      ),
    })),
    {
      id: 'company-phone', title: 'Your Account Company', node: '2363:24802',
      render: (nav) => (
        <Screen bottom={<BottomBar align="end"><Button variant="contained" onClick={() => nav.go('company-info')}>Verify number</Button></BottomBar>}>
          <h1 className="headline-6 proto-title">Enter your phone number</h1>
          <PhoneNumberFields />
        </Screen>
      ),
    },
    { id: 'company-info', title: 'Information business account', node: '2363:20963', render: (nav) => <CompanyInfo go={nav.go} /> },
    {
      id: 'company-welcome', title: 'Welcome to ASAPP Company', node: '2363:54223',
      render: (nav) => (
        <div className="proto-welcome">
          <PatternSurface tone="cream" className="proto-welcome__art">
            <div className="proto-welcome__logo"><Logo mark width={44} /></div>
            <span className="proto-welcome__dot" />
          </PatternSurface>
          <div className="proto-welcome__panel">
            <h1 className="headline-4">Welcome to ASAPP!</h1>
            <p className="body-1">Now, you need to complete your profile in order to active the Asapp button</p>
            <BottomBar align="end"><Button variant="contained" onClick={() => nav.go('company-not-active')}>Lets go!</Button></BottomBar>
          </div>
        </div>
      ),
    },
    { id: 'company-not-active', title: 'Non active button', node: '2363:55773', render: (nav) => <NonActiveMain go={nav.go} /> },
  ],
};
