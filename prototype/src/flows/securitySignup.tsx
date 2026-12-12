import React from 'react';
import { Button, TextField, Checkbox, PatternSurface, Logo, Icon } from '../../../src';
import { FlowDef, Nav, Screen, BottomBar, PhoneNumberFields, Tuto } from '../kit';

const TUTOS = [
  { img: 'img/sec-tuto-1.png', title: 'Join the community', body: 'Create your profile and be ready for your first mission' },
  { img: 'img/sec-tuto-2.png', title: 'Pick up the mission', body: 'Receive incoming calls when clients need a fast response in your area' },
  { img: 'img/sec-tuto-3.png', title: 'Get greater income', body: 'Fill the report and get paid £30 per hour for your valuable work' },
];
const TUTO_NODES = ['2363:49858', '2363:49866', '2363:49875'];

/** Figma "Phone code Security": the code we texted, with resend and change number. */
function PhoneCode({ nav }: { nav: Nav }) {
  const [code, setCode] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <Screen bottom={<BottomBar><Button variant="text" onClick={nav.back}>Change number</Button><Button variant="contained" disabled={code.trim().length < 4} onClick={() => nav.go('security-info')}>Confirm</Button></BottomBar>}>
      <h1 className="headline-6 proto-title is-tight">Confirm your phone number</h1>
      <p className="body-2 proto-sub">We sent you a message at <b className="asp-accent">07 69 42 64 41</b>.<br />Please enter your code Asapp.</p>
      <div className="proto-form">
        <TextField variant="outlined" placeholder="Code Asapp" value={code} onChange={setCode} inputMode="numeric" />
        <div><Button variant="text" onClick={() => setSent(true)}>{sent ? 'New code sent' : 'Send new code'}</Button></div>
      </div>
    </Screen>
  );
}

/** Figma "Adress Security": name, e-mail, UK postcode and the terms checkbox. */
function SecurityInfo({ nav }: { nav: Nav }) {
  const [agree, setAgree] = React.useState(false);
  const [postcode, setPostcode] = React.useState('');
  return (
    <Screen bottom={<BottomBar align="end"><Button variant="contained" disabled={!agree} onClick={() => nav.go('security-welcome')}>Create my account</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Your information</h1>
      <div className="proto-form">
        <div className="proto-two">
          <TextField variant="outlined" label="Your First Name" defaultValue="John" />
          <TextField variant="outlined" label="Your Surname" defaultValue="Wick" />
        </div>
        <TextField variant="outlined" placeholder="Adresse e-mail" type="email" inputMode="email" />
        <TextField variant="outlined" placeholder="UK Postcode" value={postcode} onChange={(v) => setPostcode(v.toUpperCase())}
          trailing={<span className="asp-muted" aria-hidden="true"><Icon name="expand-more" /></span>} />
        <Checkbox checked={agree} onChange={setAgree} label={<span className="body-1">Ok, I agree with <a className="proto-link" href="#/todo-terms-and-conditions">terms and conditions</a></span>} />
      </div>
    </Screen>
  );
}

export const securitySignup: FlowDef = {
  id: 'security-signup',
  title: 'Intro and sign up for security',
  screens: [
    ...TUTOS.map((t, i) => ({
      id: 'security-tuto-' + (i + 1), title: 'Security Tuto' + (i + 1), node: TUTO_NODES[i],
      render: (nav: Nav) => (
        <Tuto step={i + 1} of={3} {...t} onBack={nav.back} onSkip={() => nav.go('security-phone')}
          onNext={() => nav.go(i < 2 ? 'security-tuto-' + (i + 2) : 'security-phone')} />
      ),
    })),
    {
      id: 'security-phone', title: 'Your Account Security', node: '2363:26343',
      render: (nav) => (
        <Screen bottom={<BottomBar align="end"><Button variant="contained" onClick={() => nav.go('security-code')}>Verify number</Button></BottomBar>}>
          <h1 className="headline-6 proto-title">Enter your phone number</h1>
          <PhoneNumberFields />
        </Screen>
      ),
    },
    { id: 'security-code', title: 'Phone code Security', node: '2363:25158', render: (nav) => <PhoneCode nav={nav} /> },
    { id: 'security-info', title: 'Adress Security', node: '2363:49883', render: (nav) => <SecurityInfo nav={nav} /> },
    {
      id: 'security-welcome', title: 'Welcome to ASAPP Security', node: '2363:57367',
      render: (nav) => (
        <div className="proto-welcome">
          <PatternSurface tone="cream" className="proto-welcome__art">
            <div className="proto-welcome__logo"><Logo mark width={44} /></div>
            <span className="proto-welcome__dot" />
          </PatternSurface>
          <div className="proto-welcome__panel">
            <h1 className="headline-4">Welcome to ASAPP!</h1>
            <p className="body-1">Please, complete your profile in order to get your first job</p>
            <BottomBar align="end"><Button variant="contained" onClick={() => nav.go('todo-security-profile')}>Lets go!</Button></BottomBar>
          </div>
        </div>
      ),
    },
  ],
};
