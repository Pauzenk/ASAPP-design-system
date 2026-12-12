import React from 'react';
import { Button, TextField, Checkbox, PatternSurface, Logo, PhotoStrip } from '../../../src';
import { FlowDef, Nav, Screen, BottomBar, Tuto, BottomSheet, BackLink } from '../kit';

/** Figma "Company code confirmation" with the "How does it work?" sheet (Message Empl). */
function CompanyCode({ nav }: { nav: Nav }) {
  const [help, setHelp] = React.useState(false);
  return (
    <Screen top={<BackLink onClick={nav.back} />} bottom={<BottomBar align="end"><Button variant="contained" onClick={() => nav.go('employee-hello')}>Confirm</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Company code confirmation</h1>
      <p className="body-2 proto-sub">Please enter your company code. This code should be sent by the account holder.</p>
      <TextField variant="outlined" placeholder="Code Asapp" />
      <div className="proto-help"><Button variant="text" onClick={() => setHelp(true)}>How does it work?</Button></div>
      {help ? (
        <BottomSheet title="How does it work?" onClose={() => setHelp(false)} action={<Button variant="contained" onClick={() => setHelp(false)}>Got it</Button>}>
          Your employer or manager must create an account, choose a payment plan and allow you to use Asapp for your security.
          <br />They will be provided with a Company code Asapp and share it with you.
        </BottomSheet>
      ) : null}
    </Screen>
  );
}

/** Figma "Hello David". */
function Hello({ go }: { go: (id: string) => void }) {
  const [agree, setAgree] = React.useState(false);
  return (
    <Screen bottom={<BottomBar align="end"><Button variant="contained" disabled={!agree} onClick={() => go('employee-photo')}>Create my profile</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Hello David!</h1>
      <p className="body-2 proto-sub">You are attached to Irish Pub. Let's complete your registration.</p>
      <div className="proto-form">
        <div className="proto-two">
          <TextField variant="outlined" label="Name" defaultValue="David" />
          <TextField variant="outlined" label="Surname" defaultValue="Hannot" />
        </div>
        <TextField variant="outlined" label="Email address" defaultValue="address@mail.com" type="email" inputMode="email" />
        <Checkbox checked={agree} onChange={setAgree} label={<span className="body-1">Ok, I agree with <a className="proto-link" href="#/todo-terms-and-conditions">terms and conditions</a></span>} />
      </div>
    </Screen>
  );
}

/** Figma "Photo Employee": pick a photo, then finish. */
function Photo({ go }: { go: (id: string) => void }) {
  const [src, setSrc] = React.useState<string | null>(null);
  const input = React.useRef<HTMLInputElement>(null);
  return (
    <Screen top={<><TopLogoSmall /><Button variant="text" onClick={() => go('employee-welcome')}>Later</Button></>}
      bottom={<BottomBar align="end"><Button variant="contained" icon="check" onClick={() => go('employee-welcome')}>Finish the registration</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Your Photo</h1>
      <p className="body-2 proto-sub">Please share your photo that will help our security officer to recognise you.</p>
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) setSrc(URL.createObjectURL(f)); }} />
      <PhotoStrip photos={src ? [src] : []} onAdd={src ? undefined : () => input.current && input.current.click()} />
    </Screen>
  );
}

function TopLogoSmall() {
  return <Logo mark width={44} />;
}

const TUTOS = [
  { img: 'img/tuto-1.png', title: 'Everywhere at any time', body: 'Your phone becomes your personal security system that can protect you at any time', node: '2363:40743' },
  { img: 'img/tuto-2.png', title: 'Be safer together', body: 'Add multiple users to your account and keep everyone safe', node: '2363:40751' },
  { img: 'img/tuto-3.png', title: 'Stay connected to the community', body: 'Asapp professional SIA guards will always be 1 click away!', node: '2363:40759' },
];

export const employeeSignup: FlowDef = {
  id: 'employee-signup',
  title: 'Sign up for employee',
  screens: [
    { id: 'employee-code', title: 'Company code confirmation', node: '2363:40767', render: (nav) => <CompanyCode nav={nav} /> },
    { id: 'employee-hello', title: 'Hello David', node: '2363:41207', render: (nav) => <Hello go={nav.go} /> },
    { id: 'employee-photo', title: 'Photo Employee', node: '2363:22640', render: (nav) => <Photo go={nav.go} /> },
    {
      id: 'employee-welcome', title: 'Success employee', node: '2363:21573',
      render: (nav) => (
        <div className="proto-welcome">
          <PatternSurface tone="cream" className="proto-welcome__art">
            <div className="proto-welcome__logo"><Logo mark width={44} /></div>
            <span className="proto-welcome__dot" />
          </PatternSurface>
          <div className="proto-welcome__panel">
            <h1 className="headline-4">Welcome!</h1>
            <p className="body-1">Your profile is completed.<br />Let me show you how to use Asapp.</p>
            <BottomBar align="end"><Button variant="contained" onClick={() => nav.go('employee-tuto-1')}>Lets go!</Button></BottomBar>
          </div>
        </div>
      ),
    },
    ...TUTOS.map((t, i) => ({
      id: 'employee-tuto-' + (i + 1), title: 'Tuto' + (i + 1) + ' Emp', node: t.node,
      render: (nav: Nav) => (
        <Tuto step={i + 1} of={3} dots={4} img={t.img} title={t.title} body={t.body} onBack={nav.back}
          onSkip={() => nav.go('todo-main-buton-screen')} onNext={() => nav.go(i < 2 ? 'employee-tuto-' + (i + 2) : 'todo-main-buton-screen')} />
      ),
    })),
  ],
};
