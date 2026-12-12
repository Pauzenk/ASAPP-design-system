import React from 'react';
import { Button, Icon, Chip, RouteCard, PatternSurface, Logo, InfoGrid, InfoField } from '../../../src';
import { FlowDef, Nav, BottomBar, MapView, MainHead, BottomSheet, Screen, NextRing } from '../kit';

const PINS: [number, number][] = [[38, 278], [230, 265], [338, 360], [110, 433], [253, 520], [366, 553], [68, 633], [28, 758], [321, 748]];

/** Dark header of the security main screen: menu, logo and the Demo switch. */
function SecHead({ nav }: { nav: Nav }) {
  return (
    <PatternSurface tone="navy" className="proto-sechead">
      <button type="button" className="proto-iconbtn is-light" aria-label="Menu" onClick={() => nav.go('todo-security-menu')}><Icon name="menu" /></button>
      <Logo variant="reversed" width={96} />
      <button type="button" className="proto-sechead__demo subtitle-1" onClick={() => nav.go('security-call')}>Demo</button>
    </PatternSurface>
  );
}

/** Figma "Main screen Security Black" (+ "Black Card"): map of clients; tap a pin to see the client card. */
function SecMain({ nav, card }: { nav: Nav; card?: boolean }) {
  const [open, setOpen] = React.useState(!!card);
  return (
    <div className="proto-secmain">
      <MapView>
        {PINS.map(([x, y], i) => <button key={i} type="button" className="proto-pin is-btn" style={{ left: x, top: y }} aria-label="Client" onClick={() => setOpen(true)} />)}
        {open ? <span className="proto-pin is-guard" style={{ left: 110, top: 433 }} /> : null}
        <span className="proto-pin is-guard is-shield" style={{ left: 205, top: 455 }}><Icon name="shield" size={16} /></span>
      </MapView>
      <SecHead nav={nav} />
      {open ? (
        <div className="proto-guard proto-clientcard" role="dialog" aria-label="Irish Pub">
          <div className="proto-guard__photo"><img src="img/pub-card.png" alt="" /></div>
          <div className="headline-6 asp-accent">Irish Pub</div>
          <div className="body-2">497 Evergreen Rd. Roseville</div>
          <div className="body-2 asp-muted">Bar / Pub</div>
          <button type="button" className="proto-iconbtn asp-accent" aria-label="Close" onClick={() => setOpen(false)}><Icon name="check-circle-outline" /></button>
        </div>
      ) : null}
      <div className="proto-secmain__bar">
        <Button variant="contained" icon="error-outline" onClick={() => nav.go('todo-allert-your-community')}>Asapp alert</Button>
      </div>
    </div>
  );
}

/** Figma "Call Full Screen Security": incoming mission. */
function IncomingCall({ nav }: { nav: Nav }) {
  return (
    <div className="proto-call">
      <img className="proto-call__photo" src="img/pub-front.jpg" alt="Irish Pub, front" />
      <div className="proto-call__body">
        <h1 className="headline-4">Irish Pub needs<br />your help ASAP!</h1>
        <div className="proto-call__facts subtitle-2">
          <span><Icon name="place-outline" size={20} /><b>0.7 miles</b></span>
          <span><Icon name="credit-card" size={20} />30£/h</span>
        </div>
      </div>
      <div className="proto-call__bar">
        <BottomBar>
          <Button variant="text" icon="close" onClick={() => nav.go('security-main')}>Decline</Button>
          <Button variant="contained" icon="check" onClick={() => nav.go('security-confirming')}>Accept the mission</Button>
        </BottomBar>
      </div>
    </div>
  );
}

/** Map with the client and the guard, plus the client logo above a cream panel. */
function MapPanel({ route, children }: { route?: boolean; children: React.ReactNode }) {
  return (
    <div className="proto-mappanel">
      <MapView>
        {route ? <svg className="proto-route" viewBox="0 0 414 896" aria-hidden="true"><polyline points="161,421 270,264 228,246" /></svg> : null}
        <span className="proto-maplabel subtitle-2" style={{ left: 80, top: 190 }}>Irish Pub: 497 Evergreen Rd. Roseville</span>
        <span className={'proto-pin' + (route ? '' : ' is-blue')} style={{ left: 228, top: 246 }} />
        <span className="proto-maplabel subtitle-2" style={{ left: 122, top: 354 }}>0.7 miles</span>
        <span className={'proto-pin is-shield' + (route ? ' is-guard' : '')} style={{ left: 161, top: 421 }}><Icon name="shield" size={16} /></span>
      </MapView>
      <img className="proto-mappanel__logo" src="img/pub-logo.png" alt="O'Donaghue's Irish Pub" />
      <div className="proto-mappanel__panel">{children}</div>
    </div>
  );
}

/** Figma "Call comfirmation": waiting for the client to confirm; moves on by itself. */
function Confirming({ nav }: { nav: Nav }) {
  React.useEffect(() => { const t = setTimeout(() => nav.go('security-confirmed'), 3000); return () => clearTimeout(t); }, []);
  return (
    <MapPanel>
      <h1 className="headline-4">We are confirming...</h1>
      <p className="body-1"><span className="asp-accent">Pick your SIA Bagde and get ready.</span><br />The intervention will be confirmed very shortly.</p>
      <BottomBar><Button variant="text" onClick={() => nav.go('security-main')}>Cancel the job</Button><span className="proto-spinner" role="status" aria-label="Waiting for confirmation" /></BottomBar>
    </MapPanel>
  );
}

/** Figma "Security Navigation": turn-by-turn card, client card and Arrived on site. */
function Navigation({ nav }: { nav: Nav }) {
  return (
    <div className="proto-coming">
      <MapView>
        <svg className="proto-route" viewBox="0 0 414 896" aria-hidden="true"><polyline points="196,470 304,314 262,297" /></svg>
        <span className="proto-maplabel subtitle-2" style={{ left: 150, top: 240 }}>497 Evergreen Rd. Roseville</span>
        <span className="proto-pin" style={{ left: 262, top: 297 }} />
        <span className="proto-pin is-guard is-shield" style={{ left: 196, top: 470 }}><Icon name="shield" size={16} /></span>
      </MapView>
      <div className="proto-coming__top proto-turn"><RouteCard title="Turn left in 200 m" subtitle="Arrival in 800m · 19:35" /></div>
      <div className="proto-clientrow">
        <div className="proto-clientrow__who">
          <img src="img/client-helene.png" alt="" />
          <div><button type="button" className="proto-linkbtn headline-6 asp-accent" onClick={() => nav.go('security-access')}>Helene Gomez</button><div className="body-2">497 Evergreen Rd. Roseville</div></div>
        </div>
        <div className="proto-guard__actions">
          <Chip icon="check" onClick={() => nav.go('todo-security-messages')}>Send a message</Chip>
          <Chip state="selected" icon="check" onClick={() => { location.href = 'tel:+440000000000'; }}>Call</Chip>
        </div>
      </div>
      <div className="proto-secmain__bar">
        <BottomBar>
          <Button variant="text" onClick={() => nav.go('todo-mission-cancelled-by-secuurity')}>Cancel</Button>
          <Button variant="contained" icon="verified-user" onClick={() => nav.go('security-arrived')}>Arrived on site</Button>
        </BottomBar>
      </div>
    </div>
  );
}

/** Photo splash with the client's picture (You arrived, Helene completed the mission). */
function ClientSplash({ nav, top, title, children, actions }: { nav: Nav; top?: React.ReactNode; title: React.ReactNode; children: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div className="proto-welcome">
      <PatternSurface tone="cream" className="proto-welcome__art proto-onsite">
        {top ?? <div className="proto-welcome__logo"><Logo mark width={44} /></div>}
        <img className="proto-onsite__photo" src="img/client-helene-big.png" alt="Helene Gomez" />
      </PatternSurface>
      <div className="proto-welcome__panel">
        <h1 className="headline-4">{title}</h1>
        <div className="body-1 proto-welcome__text">{children}</div>
        <BottomBar align={React.Children.count(actions) > 1 ? 'between' : 'end'}>{actions}</BottomBar>
      </div>
    </div>
  );
}

/** Figma "Access Information for Security": photos, staff, logo and access notes from the client. */
function AccessInfo({ nav }: { nav: Nav }) {
  const Slots = ({ photos, empty }: { photos: number[]; empty: number }) => (
    <div className="proto-slots">
      {photos.map((n) => <img key={n} src={'img/access-' + n + '.jpg'} alt="" />)}
      {Array.from({ length: empty }, (_, i) => <span key={i} className="proto-slot" aria-hidden="true" />)}
    </div>
  );
  return (
    <div className="proto-access">
      <header className="proto-chat__head is-short">
        <div className="proto-chat__bar">
          <button type="button" className="proto-iconbtn is-light" aria-label="Back" onClick={nav.back}><Icon name="arrow-back" /></button>
          <h1 className="headline-6">Access Information</h1>
          <span style={{ width: 40 }} />
        </div>
      </header>
      <div className="proto-access__body">
        <h2 className="subtitle-1 asp-accent">Acces Photos</h2>
        <p className="body-2">Front entrance, street, best access in case of emergency:</p>
        <Slots photos={[1, 2, 3]} empty={1} />
        <h2 className="subtitle-1 asp-accent">Your picture or picture of your main staff</h2>
        <Slots photos={[4]} empty={2} />
        <h2 className="subtitle-1 asp-accent">Company logo</h2>
        <Slots photos={[5, 6]} empty={1} />
        <h2 className="subtitle-1 asp-accent">Acces Information</h2>
        <p className="body-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec senectus odio sit purus ut dictum eget nunc. Nunc, nulla interdum ornare diam. Feugiat pretium sed semper nunc, sed dolor ut blandit tortor.</p>
      </div>
      <BottomBar><Button variant="text" onClick={() => nav.go('todo-security-messages')}>Send a message</Button><a className="asp-btn asp-btn--contained button" href="tel:+440000000000">Call</a></BottomBar>
    </div>
  );
}

/** Figma "Security Intervention Screen" (+ "Gards in action for Security" sheet from the header). */
function OnMission({ nav, sheet }: { nav: Nav; sheet?: boolean }) {
  const [open, setOpen] = React.useState(!!sheet);
  return (
    <div className="proto-main is-blue">
      <MainHead tone="blue" title="Intervention in progress..." subtitle="2 Guards in action" onSubtitle={() => setOpen(true)} onMenu={() => nav.go('todo-security-menu')} />
      <div className="proto-main__body proto-onmission">
        <img src="img/pub-logo.png" alt="" />
        <h1 className="headline-4">Irish Pub</h1>
        <p className="body-2">Audio and video are recording<br />from your phone.</p>
        <div className="proto-onmission__rec" aria-label="Recording audio and video"><Icon name="graphic-eq" size={28} /><Icon name="videocam" size={28} /></div>
      </div>
      <BottomBar>
        <a className="asp-btn asp-btn--text button" href="tel:999">Call police</a>
        <Button variant="contained" icon="error-outline" onClick={() => nav.go('security-job-completed')}>Asapp alert</Button>
      </BottomBar>
      {open ? (
        <BottomSheet title="2 Guards in action" onClose={() => setOpen(false)} action={<Button variant="text" onClick={() => setOpen(false)}>Close</Button>}>
          <ul className="proto-inaction">
            {[{ img: 'img/guard-a.png', name: 'Marcus Lee', text: 'On site', icon: 'check' }, { img: 'img/guard-marina.png', name: 'Marina Engels', text: 'Comming in 3 min', icon: 'schedule' }].map((g, i) => (
              <li key={g.name}>
                <img className="proto-inaction__img" src={g.img} alt="" />
                <div><div className="headline-6 asp-accent">{g.name}</div><div className="body-2">{g.text}</div></div>
                <span className={i === 0 ? 'asp-accent' : 'asp-muted'}><Icon name={g.icon} /></span>
              </li>
            ))}
          </ul>
        </BottomSheet>
      ) : null}
    </div>
  );
}

/** Figma "Security Report": one page, the arrow wakes up once the description is written. */
function SecReport({ nav }: { nav: Nav }) {
  const [text, setText] = React.useState('');
  return (
    <Screen>
      <h1 className="headline-6 proto-title is-tight">Incident report</h1>
      <p className="body-2 proto-sub">It is important to fill this report accurately.</p>
      <div className="proto-inset">
        <InfoGrid>
          <InfoField value="21.02.21" label="Date" />
          <InfoField value="15:30" label="Call time" />
          <InfoField value="Gangndo Nguinabe" label="Caller" accent wide />
          <InfoField value="08 46 71 18 70" label="Number" wide />
          <InfoField value="533 Yardley Green Road Stechford" label="Location" wide />
          <InfoField value="John Wick" label="Security officer" accent />
          <InfoField value="1234567890123" label="SIA №" />
          <InfoField value="15:41" label="Time of arrival" />
          <InfoField value="17:30" label="End of intervention" />
        </InfoGrid>
      </div>
      <p className="body-2">Please leave a full description of the incident in order to complete your mission.</p>
      <textarea className="proto-textarea body-1" placeholder="Your report..." rows={5} aria-label="Your report" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="proto-ringrow"><NextRing step={1} of={1} disabled={!text.trim()} onClick={() => nav.go('todo-thank-you-security-last-screen')} /></div>
    </Screen>
  );
}

export const securityIntervention: FlowDef = {
  id: 'security-intervention',
  title: 'Intervention for security',
  screens: [
    { id: 'security-main', title: 'Main screen Security Black', node: '2363:52787', render: (nav) => <SecMain nav={nav} /> },
    { id: 'security-main-card', title: 'Main screen Security Black Card', node: '2363:52833', render: (nav) => <SecMain nav={nav} card /> },
    { id: 'security-call', title: 'Call Full Screen Security', node: '2363:41676', render: (nav) => <IncomingCall nav={nav} /> },
    { id: 'security-confirming', title: 'Call comfirmation', node: '2363:51252', render: (nav) => <Confirming nav={nav} /> },
    {
      id: 'security-confirmed', title: 'Call picked up', node: '2363:51237',
      render: (nav) => (
        <MapPanel route>
          <h1 className="headline-4">Job confirmed!<br />We need you asap</h1>
          <p className="body-1">Follow the map and check out the access information when you arrive.</p>
          <BottomBar><Button variant="text" onClick={() => nav.go('security-main')}>Cancel</Button><Button variant="contained" onClick={() => nav.go('security-navigation')}>Start</Button></BottomBar>
        </MapPanel>
      ),
    },
    { id: 'security-navigation', title: 'Security Navigation', node: '2363:51269', render: (nav) => <Navigation nav={nav} /> },
    { id: 'security-access', title: 'Access information for Security', node: '2363:51343', render: (nav) => <AccessInfo nav={nav} /> },
    {
      id: 'security-arrived', title: 'Security Arrived', node: '2363:52127',
      render: (nav) => (
        <ClientSplash nav={nav} title="You arrived!" top={<Button variant="text" icon="error-outline" onClick={() => nav.go('todo-contact-us')}>Support</Button>}
          actions={[<a key="c" className="asp-btn asp-btn--text button" href="tel:+440000000000">Call Helene</a>, <Button key="b" variant="contained" onClick={() => nav.go('security-on-mission')}>Confirm</Button>]}>
          Audio and video are recording from your phone. Please confirm that you can see Helene Gomez.
        </ClientSplash>
      ),
    },
    { id: 'security-on-mission', title: 'Security Intervention Screen', node: '2363:52138', render: (nav) => <OnMission nav={nav} /> },
    { id: 'security-guards-in-action', title: 'Gards in action for Security', node: '2363:52177', render: (nav) => <OnMission nav={nav} sheet /> },
    {
      id: 'security-job-completed', title: 'Job completed for Security', node: '2363:52154',
      render: (nav) => (
        <ClientSplash nav={nav} title={<>Helene completed<br />the mission</>} actions={<Button variant="contained" onClick={() => nav.go('security-report')}>Got it</Button>}>
          Please, confirm everyone is safe.
        </ClientSplash>
      ),
    },
    { id: 'security-report', title: 'Security Report', node: '2363:52195', render: (nav) => <SecReport nav={nav} /> },
  ],
};
