import React from 'react';
import { Button, Logo, TextField, CardContainer, Icon } from '../../../src';
import { FlowDef, Screen, BottomBar, FlagUK } from '../kit';

/** Figma "Load": splash with the full logo, then on to login. */
function Load({ go }: { go: (id: string) => void }) {
  React.useEffect(() => {
    const t = setTimeout(() => go('your-account'), 1800);
    return () => clearTimeout(t);
  }, [go]);
  return (
    <Screen edge={false} logo={false} className="is-center">
      <div className="proto-splash">
        <Logo width={160} />
      </div>
      <div className="proto-powered headline-6">Powered by ProFeel</div>
    </Screen>
  );
}

const ACCOUNTS = [
  { key: 'manager', img: 'img/account-manager.png', icon: 'circle', title: 'Company Account\nfor Managers', body: 'I manage a company and want to keep my business and team members safe', next: 'todo-tuto1' },
  { key: 'staff', img: 'img/account-staff.png', icon: 'scatter', title: 'Company Account\nfor Staff', body: 'I received an invitation\nfrom my company', next: 'todo-company-code-confirmation' },
  { key: 'guard', img: 'img/account-guard.png', icon: 'shield', title: 'Licensed\nSecurity Guard', body: 'I am SIA licensed and want to join the community Asapp', next: 'todo-security-tuto1' },
];

function AccountIcon({ kind }: { kind: string }) {
  if (kind === 'circle') return <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="var(--max-accent)" /></svg>;
  if (kind === 'scatter') return <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="var(--max-accent)"><circle cx="7" cy="14" r="3" /><circle cx="11" cy="6" r="3" /><circle cx="16.6" cy="17.6" r="3" /></svg>;
  return <span style={{ color: 'var(--max-accent)', display: 'inline-flex' }}><Icon name="shield" /></span>;
}

export const signin: FlowDef = {
  id: 'signin',
  title: 'Load App and Forgotten Password',
  screens: [
    { id: 'load', title: 'Load', node: '2363:22976', render: (nav) => <Load go={nav.go} /> },
    {
      id: 'your-account', title: 'Your Account', node: '2363:27418',
      render: (nav) => (
        <Screen bottom={
          <BottomBar>
            <Button variant="text" onClick={() => nav.go('company-or-security')}>Create an account</Button>
            <Button variant="contained" onClick={() => nav.go('todo-main-buton-screen')}>Sign in</Button>
          </BottomBar>
        }>
          <h1 className="headline-6 proto-title">Login to Your Account</h1>
          <div className="proto-phone-row">
            <TextField variant="outlined" label="Code" defaultValue="+44" trailing={<FlagUK />} className="proto-code" />
            <TextField variant="outlined" placeholder="Mobile number" type="tel" inputMode="tel" />
          </div>
        </Screen>
      ),
    },
    {
      id: 'company-or-security', title: 'Company or Security', node: '2363:42671',
      render: (nav) => (
        <Screen bottom={<BottomBar align="end"><Button variant="outlined" onClick={() => nav.go('your-account')}>I have an account</Button></BottomBar>}>
          <h1 className="headline-6 proto-title">Choose your type of account</h1>
          <p className="body-2 proto-sub">Are you a company account holder (manager), a staff member or a security guard?</p>
          <div className="proto-carousel" role="list">
            {ACCOUNTS.map((a) => (
              <div role="listitem" key={a.key} className="proto-account">
                <CardContainer>
                  <img className="proto-account__img" src={a.img} alt="" />
                  <div className="proto-account__head">
                    <AccountIcon kind={a.icon} />
                    <div className="headline-6">{a.title}</div>
                    <div className="body-2">{a.body}</div>
                  </div>
                  <div className="proto-account__foot">
                    <Button variant="contained" onClick={() => nav.go(a.next)}>Create</Button>
                  </div>
                </CardContainer>
              </div>
            ))}
          </div>
        </Screen>
      ),
    },
  ],
};
