import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Logo, PatternSurface, Button, Chip, Icon, Notification, RouteCard, BottomButton, GoButton, Card,
  JobCard, InfoField, ProfileCard, Banner, TextField, Tabs, Checkbox,
} from '../../src';

/* Security Asapp marketing landing page. Every visual comes from the design system:
   tokens, text styles, components, the approved logo and the 300px topographic pattern. */

const NAV = [
  { href: '#how', label: 'How it works' },
  { href: '#who', label: 'Who it is for' },
  { href: '#reports', label: 'Reports' },
  { href: '#contact', label: 'Contact' },
];

const STEPS = [
  { title: 'Raise an alert', body: 'Press one button in the app. Your location is shared with the Security Asapp community straight away.' },
  { title: 'A guard is matched', body: 'The nearest available SIA-licensed guard accepts the job, and you see who is coming.' },
  { title: 'Follow them to you', body: 'Track the guard on the map with a live arrival time until they reach your door.' },
];

const WHY = [
  { img: 'img/tuto-1.png', title: 'Everywhere, at any time', body: 'Your phone becomes your personal security system, with you on every shift and every journey.' },
  { img: 'img/tuto-2.png', title: 'Be safer together', body: 'Add your team members to one company account and keep everyone covered by the same plan.' },
  { img: 'img/tuto-3.png', title: 'Stay connected to the community', body: 'Professional SIA-licensed guards are always one tap away.' },
];

const WHO = [
  { img: './img/account-manager.png', title: 'Managers', sub: 'Company account', body: 'Create the account, choose a payment plan and invite your staff with a company code.', cta: 'Set up my company' },
  { img: './img/account-staff.png', title: 'Staff', sub: 'Company account', body: 'Join with the code from your manager and raise an alert whenever you feel unsafe at work.', cta: 'Join my team' },
  { img: './img/account-guard.png', title: 'Security guards', sub: 'SIA licensed', body: 'Join the community, accept jobs near you and file your report from the app.', cta: 'Join as a guard' },
];

function go(hash: string) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="lp-header">
      <div className="lp-wrap lp-header__row">
        <a href="#top" className="lp-header__logo" aria-label="Security Asapp home"><Logo width={112} /></a>
        <nav className={'lp-nav' + (open ? ' is-open' : '')} aria-label="Main">
          {NAV.map((n) => <a key={n.href} href={n.href} className="subtitle-2" onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <div className="lp-header__cta"><Button onClick={() => go('#contact')}>Request a demo</Button></div>
        <button type="button" className="lp-menu asp-iconbtn asp-iconbtn--dark" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}

/** Phone showing the "guards on the way" moment of the app, built from DS components. */
function Phone() {
  return (
    <div className="lp-phone" aria-label="Security Asapp app: a guard on the way">
      <div className="lp-phone__screen">
        <img className="lp-phone__map" src="img/map.svg" alt="" />
        <span className="lp-pin lp-pin--you" aria-hidden="true" />
        <span className="lp-pin lp-pin--guard" aria-hidden="true"><img src="img/guard-john.png" alt="" /></span>
        <div className="lp-phone__top">
          <Notification title="2 guards on the way!" icon="shield">John accepted your alert.</Notification>
        </div>
        <div className="lp-phone__bottom">
          <RouteCard step={6} title="Arrival in 6 min" subtitle="John · SIA licensed · 450 m away" />
          <BottomButton>Call John</BottomButton>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <PatternSurface as="section" tone="cream" className="lp-hero">
      <div className="lp-wrap lp-hero__grid" id="top">
        <div className="lp-hero__text">
          <h1 className="lp-h1">Professional security, one tap away.</h1>
          <p className="lp-lead">Security Asapp connects your business and your team with SIA-licensed security guards nearby. Raise an alert from your phone and follow help as it arrives.</p>
          <div className="lp-actions">
            <Button onClick={() => go('#contact')}>Request a demo</Button>
            <Button variant="outlined" onClick={() => go('#how')}>How it works</Button>
          </div>
          <div className="lp-chips">
            <Chip icon="shield" state="on-surface">SIA-licensed guards</Chip>
            <Chip icon="place-outline" state="on-surface">Live arrival tracking</Chip>
            <Chip icon="person-add" state="on-surface">Whole-team accounts</Chip>
          </div>
        </div>
        <div className="lp-hero__visual">
          <img className="lp-hero__art" src="img/tuto-1.png" alt="" />
          <Phone />
        </div>
      </div>
    </PatternSurface>
  );
}

function How() {
  return (
    <section className="lp-band lp-band--white" id="how">
      <div className="lp-wrap">
        <h2 className="lp-h2">From alert to arrival in three steps</h2>
        <p className="lp-intro body-1 asp-muted">No phone trees and no waiting on hold. The whole job happens in the app.</p>
        <ol className="lp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <RouteCard step={i + 1} title={s.title} subtitle={s.body} />
            </li>
          ))}
        </ol>
        <div className="lp-go">
          <GoButton label="Raise an alert" onClick={() => go('#contact')} />
          <span className="subtitle-1">One button starts it all</span>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="lp-band lp-band--cream">
      <div className="lp-wrap lp-why">
        {WHY.map((w) => (
          <article key={w.title} className="lp-why__item">
            <img src={w.img} alt="" />
            <h3 className="headline-6">{w.title}</h3>
            <p className="body-1 asp-muted">{w.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Who() {
  return (
    <PatternSurface as="section" tone="peach" className="lp-band">
      <div className="lp-wrap" id="who">
        <h2 className="lp-h2">One app for everyone involved</h2>
        <div className="lp-who">
          {WHO.map((w) => (
            <Card key={w.title} variant="elevated" title={w.title} subtitle={w.sub} media={w.img} body={w.body}
              actions={<Button variant="text" icon="arrow-forward" onClick={() => go('#contact')}>{w.cta}</Button>} />
          ))}
        </div>
      </div>
    </PatternSurface>
  );
}

function Reports() {
  return (
    <PatternSurface as="section" tone="navy" className="lp-band">
      <div className="lp-wrap lp-reports" id="reports">
        <div className="lp-reports__text">
          <h2 className="lp-h2">Every job ends with a report</h2>
          <p className="body-1">When the guard closes the intervention, you get a written report with times, location and notes, kept in the app for your records.</p>
          <p className="body-1">You also see who came: every guard on Security Asapp shows their SIA licence on their profile.</p>
        </div>
        <div className="lp-reports__cards">
          <ProfileCard name="John Smith" photo="img/guard-john.png" detail="SIA licence checked" note="Close protection · Door supervision" confirmed />
          <JobCard
            place="Northside Pharmacy"
            when="Tuesday · 21:40 to 22:15"
            fields={<>
              <InfoField label="Time of arrival" value="21:46" accent />
              <InfoField label="Security officer" value="John Smith" />
              <InfoField label="Location" value="Rear entrance, loading bay" wide />
            </>}
            sections={[{ title: 'Your report', text: 'Person refusing to leave the shop. Spoke with him calmly and walked him off site. No injuries, no damage.' }]}
            meta={[{ icon: 'schedule', label: '35 min' }, { icon: 'place-outline', label: '450 m' }]}
          />
          <p className="caption lp-sample">Sample report</p>
        </div>
      </div>
    </PatternSurface>
  );
}

function Contact() {
  const [role, setRole] = React.useState('For my company');
  const [agree, setAgree] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState('');
  const [sent, setSent] = React.useState(false);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address'); return; }
    setError('');
    setSent(true);
  }
  return (
    <PatternSurface as="section" tone="white" className="lp-band">
      <div className="lp-wrap lp-contact" id="contact">
        <div>
          <h2 className="lp-h2">Bring Security Asapp to your team</h2>
          <p className="body-1 asp-muted">Tell us who you are and we will walk you through the app, the plans and how guards are vetted.</p>
          <Banner icon="error-outline">Security Asapp does not replace the emergency services. If someone is in danger, always dial 999.</Banner>
        </div>
        <form className="lp-form" onSubmit={submit} noValidate>
          {sent ? (
            <Notification title="Thank you!" icon="check-circle" onClose={() => setSent(false)}>We will be in touch at {email} within one working day.</Notification>
          ) : (
            <>
              <Tabs label="I am" options={['For my company', 'As a guard']} value={role} onChange={setRole} />
              <div className="lp-form__two">
                <TextField variant="outlined" label="First name" />
                <TextField variant="outlined" label="Surname" />
              </div>
              <TextField variant="outlined" label="Email address" type="email" value={email} onChange={setEmail} error={error || undefined} />
              <TextField variant="outlined" label={role === 'As a guard' ? 'SIA licence number' : 'Company name'} />
              <Checkbox label="I agree to be contacted about Security Asapp" checked={agree} onChange={setAgree} />
              <Button type="submit" fullWidth disabled={!agree}>{role === 'As a guard' ? 'Join the community' : 'Request a demo'}</Button>
            </>
          )}
        </form>
      </div>
    </PatternSurface>
  );
}

function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap lp-footer__row">
        <Logo variant="reversed" width={120} />
        <nav aria-label="Footer">
          {NAV.map((n) => <a key={n.href} href={n.href} className="body-2">{n.label}</a>)}
        </nav>
        <p className="caption">© 2026 Security Asapp. In an emergency, dial 999.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <How />
        <Why />
        <Who />
        <Reports />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
