import React from 'react';
import { Button, Icon, NumberChoice, RouteCard, Chip, Message, TextField, InfoGrid, InfoField, Radio, Avatar } from '../../../src';
import { PatternSurface } from '../../../src';
import { FlowDef, Nav, Screen, BottomBar, MainHead, Splash, MapView, BottomSheet, BackDisc, StepDots, NextRing } from '../kit';

const GUARDS = [
  { name: 'John Wick', sia: 'SIA N° 488950-2345', valid: 'Valid for 2 years', photo: 'img/guard-john.png', eta: 'Arrival in 5 min', dist: '700 m · 19:35' },
  { name: 'Viktor Frikle', sia: 'SIA N° 488954-4337', valid: 'Valid for 1 years', photo: 'img/guard-viktor.png', eta: 'Arrival in 8 min', dist: '1.2 km · 19:38' },
  { name: 'Ellen Ripley', sia: 'SIA N° 330871-1290', valid: 'Valid for 3 years', photo: '', eta: 'Arrival in 11 min', dist: '1.9 km · 19:41' },
];

/** Figma "Main buton screen": hold the big button to start the emergency call. */
function MainButton({ nav }: { nav: Nav }) {
  const timer = React.useRef<number>();
  const start = () => { timer.current = window.setTimeout(() => nav.go('intervention-3s'), 600); };
  const stop = () => window.clearTimeout(timer.current);
  return (
    <div className="proto-main">
      <MainHead onMenu={() => nav.go('todo-company-menu')} />
      <div className="proto-main__body">
        <p className="body-1 asp-muted" aria-hidden="true">&nbsp;</p>
        <button type="button" className="proto-bigbtn is-active" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') nav.go('intervention-3s'); }}>
          <span><b className="headline-6">Hold to activate</b><br /><span className="body-1">the emergency call</span></span>
        </button>
        <button type="button" className="proto-alertbtn" onClick={() => nav.go('todo-allert-your-community')}>
          <b className="subtitle-1">Alert</b><span className="body-2">Asapp</span>
        </button>
        <a className="proto-dial body-2" href="tel:999"><Icon name="phone" size={18} />Dial 999</a>
      </div>
    </div>
  );
}

/** Figma "Intervention 3s / 2s / 1s": countdown before the call goes out. Tap the button to stop. */
function Countdown({ nav, from, recall }: { nav: Nav; from: number; recall?: boolean }) {
  const [n, setN] = React.useState(from);
  React.useEffect(() => {
    if (n === 0) { nav.go('intervention-guards'); return; }
    const t = setTimeout(() => setN(n - 1), 1000);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className={'proto-main' + (recall ? ' is-blue' : '')}>
      {recall ? <MainHead tone="blue" title="Intervention in progress..." subtitle="2 Guards in action" onMenu={() => nav.go('todo-company-menu')} />
        : <MainHead onMenu={() => nav.go('todo-company-menu')} />}
      <div className="proto-main__body">
        <div className="proto-count" aria-live="assertive"><b className="headline-4">{Math.max(n, 1)}s</b><span className="body-1">to emergency call</span></div>
        {recall ? (
          <button type="button" className="proto-bigbtn is-blue" aria-label="Stop calling another security" onClick={() => nav.go('intervention-in-progress')}>
            <span><b className="headline-6">Hold to call</b><br /><span className="body-1">another security</span></span>
          </button>
        ) : <button type="button" className="proto-bigbtn is-counting" aria-label="Stop the call" onClick={() => nav.go('intervention-main')} />}
      </div>
    </div>
  );
}

/** Figma "Number of security guards": pick 1 to 5; picks 1 by itself after 20 s. */
function Guards({ nav }: { nav: Nav }) {
  const [v, setV] = React.useState(1);
  const [left, setLeft] = React.useState(20);
  React.useEffect(() => {
    if (left === 0) { nav.go('intervention-searching'); return; }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return (
    <Screen edge={false} top={<Button variant="text" icon="close" onClick={() => nav.go('intervention-main')}>Cancel</Button>}
      bottom={<BottomBar><span className="body-2">We will select {v}<br />automatically in <b className="asp-accent">{left} sec</b></span><Button variant="contained" onClick={() => nav.go('intervention-searching')}>Confirm</Button></BottomBar>}>
      <h1 className="headline-6 proto-title">Please choose the number of security needed:</h1>
      <div className="proto-numbers">{[1, 2, 3, 4, 5].map((n) => <NumberChoice key={n} value={n} chosen={v === n} onClick={() => setV(n)} />)}</div>
    </Screen>
  );
}

/** Map screens with the pulse and a big headline (Searching, Guards on the way). */
function MapStatus({ nav, title, text, next, dots }: { nav: Nav; title: React.ReactNode; text: React.ReactNode; next: string; dots: 'grey' | 'mixed' }) {
  React.useEffect(() => { const t = setTimeout(() => nav.go(next), 3500); return () => clearTimeout(t); }, []);
  return (
    <div className="proto-mapstatus">
      <MapView>
        {[[28, 188], [358, 72], [218, 178], [326, 272], [98, 346], [354, 466], [56, 546]].map(([x, y], i) => (
          <span key={i} className={'proto-pin' + (dots === 'mixed' && (i === 2 || i === 3) ? ' is-guard' : '')} style={{ left: x, top: y }} />
        ))}
        <span className="proto-pulse" />
        <h1 className="proto-mapstatus__title">{title}</h1>
      </MapView>
      <div className="proto-mapstatus__panel">
        <p className="body-1">{text}</p>
        <BottomBar>
          <Button variant="text" onClick={() => nav.go('intervention-cancel')}>Cancel</Button>
          <a className="asp-btn asp-btn--outlined button" href="tel:999">Call police</a>
        </BottomBar>
      </div>
    </div>
  );
}

/** Figma "3 securities coming": route card, map labels and one card per guard. */
function Coming({ nav, count, calling }: { nav: Nav; count: number; calling?: boolean }) {
  const list = GUARDS.slice(0, calling ? count - 1 : count);
  return (
    <div className="proto-coming">
      <MapView>
        <span className="proto-pin is-shield" style={{ left: 86, top: 232 }}><Icon name="shield" size={16} /></span>
        <span className="proto-pin" style={{ left: 262, top: 297 }} />
        <span className="proto-maplabel subtitle-2" style={{ left: 150, top: 240 }}>497 Evergreen Rd. Roseville</span>
        <span className="proto-maplabel subtitle-2" style={{ left: 126, top: 406 }}>1. Arrival (5 min)</span>
        <span className="proto-pin is-guard is-shield" style={{ left: 196, top: 470 }}><Icon name="shield" size={16} /></span>
      </MapView>
      <div className="proto-coming__top">
        <button type="button" className="proto-routebtn" onClick={() => nav.go('intervention-on-site')} aria-label="Guard arrived (demo)">
          <RouteCard step={1} title={list[0].eta} subtitle={list[0].dist} />
        </button>
        <button type="button" className="proto-plus" aria-label="Call another security" onClick={() => nav.go('intervention-guards')}><span><Icon name="add" /></span></button>
      </div>
      <div className="proto-guards" role="list">
        {list.map((g) => (
          <div key={g.name} className="proto-guard" role="listitem">
            <div className="proto-guard__photo">{g.photo ? <img src={g.photo} alt="" /> : <Avatar shape="square" size={120} name={g.name} />}</div>
            <div className="headline-6 asp-accent">{g.name}</div>
            <div className="body-2">{g.sia}</div>
            <div className="body-2 asp-muted">{g.valid}</div>
            <div className="proto-guard__actions">
              <Chip icon="check" onClick={() => nav.go('intervention-messages')}>Send a message</Chip>
              <Chip state="selected" icon="check" onClick={() => { location.href = 'tel:+440000000000'; }}>Call</Chip>
            </div>
          </div>
        ))}
        {calling ? (
          <div className="proto-guard is-calling" role="listitem">
            <div className="proto-guard__photo"><img src="img/calling.png" alt="" /></div>
            <div className="headline-6 asp-accent">We are calling..</div>
            <div className="body-2">We are calling the security officer.<br />Remain calm, help is on the way.</div>
            <div className="proto-guard__actions">
              <Chip icon="check" state="disabled">Send a message</Chip>
              <Chip icon="check" state="disabled">Call</Chip>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Figma "Messaging with Security": chat with the guard; sending adds your message. */
function Messages({ nav, typing }: { nav: Nav; typing?: boolean }) {
  const [list, setList] = React.useState([
    { side: 'left' as const, text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Scelerisque nunc bibendum nulla.', time: '19:45' },
    { side: 'right' as const, text: 'Lorem ipsum dolor sit amet, consectetur.', time: '19:45' },
  ]);
  const [draft, setDraft] = React.useState(typing ? 'Lorem Ip' : '');
  const send = () => {
    if (!draft.trim()) return;
    const d = new Date();
    setList([...list, { side: 'right', text: draft.trim(), time: d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0') }]);
    setDraft('');
  };
  return (
    <div className="proto-chat">
      <header className="proto-chat__head">
        <div className="proto-chat__bar">
          <button type="button" className="proto-iconbtn is-light" aria-label="Back" onClick={nav.back}><Icon name="arrow-back" /></button>
          <a className="proto-iconbtn is-light" aria-label="Call John" href="tel:+440000000000"><Icon name="phone" /></a>
        </div>
        <div className="proto-chat__who"><img src="img/guard-john.png" alt="" /><span className="headline-6">John Wick</span></div>
      </header>
      <div className="proto-chat__list">{list.map((m, i) => <Message key={i} side={m.side} time={m.time}>{m.text}</Message>)}</div>
      <form className="proto-chat__input" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <TextField variant="outlined" label={typing ? 'Your message' : undefined} autoFocus={typing} placeholder="Type your message.." value={draft} onChange={setDraft}
          trailing={<button type="submit" className="proto-iconbtn" aria-label="Send"><Icon name="send" /></button>} />
      </form>
    </div>
  );
}

/** Figma "Intervention button screen": blue state while guards are on site. */
function InProgress({ nav, inAction }: { nav: Nav; inAction?: 'two' | 'all' }) {
  const [audio, setAudio] = React.useState(false);
  const [sheet, setSheet] = React.useState(inAction);
  const timer = React.useRef<number>();
  const start = () => { timer.current = window.setTimeout(() => nav.go('intervention-recall-3s'), 600); };
  const stop = () => window.clearTimeout(timer.current);
  return (
    <div className="proto-main is-blue">
      <MainHead tone="blue" title="Intervention in progress..." subtitle="2 Guards in action" onSubtitle={() => setSheet('two')} onMenu={() => nav.go('todo-company-menu')} />
      <div className="proto-main__body">
        <button type="button" className="proto-iconbtn proto-wave" aria-label="Audio is recording" onClick={() => setAudio(true)}><Icon name="graphic-eq" /></button>
        <button type="button" className="proto-bigbtn is-blue" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') nav.go('intervention-recall-3s'); }}>
          <span><b className="headline-6">Hold to call</b><br /><span className="body-1">another security</span></span>
        </button>
        <button type="button" className="proto-alertbtn is-blue" onClick={() => nav.go('todo-allert-your-community')}>
          <b className="subtitle-1">Alert</b><span className="body-2">Asapp</span>
        </button>
      </div>
      <BottomBar>
        <a className="asp-btn asp-btn--text button" href="tel:999">Dial 999</a>
        <Button variant="contained" icon="check" onClick={() => nav.go('intervention-job-completed')}>Job completed</Button>
      </BottomBar>
      {audio ? (
        <BottomSheet title="Audio is recording" onClose={() => setAudio(false)} action={<Button variant="contained" onClick={() => setAudio(false)}>Got it</Button>}>
          Your phone is recording audio evidence. Evidences are stored in a safe place and can be requested by local authority.
        </BottomSheet>
      ) : null}
      {sheet ? <InActionSheet all={sheet === 'all'} onClose={() => setSheet(undefined)} onCall={() => nav.go('intervention-recall-3s')} /> : null}
    </div>
  );
}

/** Figma "2 Securities in action" / "All Securities possibles in action": who is where, from the header. */
function InActionSheet({ all, onClose, onCall }: { all: boolean; onClose: () => void; onCall: () => void }) {
  const rows = [
    { name: 'John Wick', text: 'Intervention in progress', icon: 'check-circle' as const, on: true },
    { name: 'Marina Engels', text: 'Coming in 3 min', icon: all ? 'schedule' as const : 'turn-right' as const, on: all },
    ...(all ? [{ name: 'We are searching..', text: 'We are calling the closest seurity', icon: 'schedule' as const, on: false }] : []),
  ];
  return (
    <BottomSheet title={(all ? 3 : 2) + ' Securities are in action'} onClose={onClose} action={<Button variant="contained" onClick={onCall}>Call another security</Button>}>
      <ul className="proto-inaction">
        {rows.map((r, i) => (
          <li key={r.name}>
            <div><div className={'subtitle-1' + (i === 0 ? ' asp-accent' : '')}>{r.name}</div><div className="body-2 asp-muted">{r.text}</div></div>
            <span className={r.on ? 'asp-accent' : 'asp-muted'}><Icon name={r.icon} /></span>
          </li>
        ))}
      </ul>
    </BottomSheet>
  );
}

/** Header of the two report pages: back disc, step counter and Later. */
function ReportBar({ nav, step }: { nav: Nav; step: number }) {
  return (
    <div className="proto-tuto__bar is-screen">
      <BackDisc onClick={nav.back} />
      <StepDots step={step} of={2} />
      <Button variant="text" onClick={() => nav.go('intervention-thanks')}>Later</Button>
    </div>
  );
}

/** Figma "Incident report Company". */
const OFFICERS = [
  { name: 'John Wick', sia: '1234567890123' },
  { name: 'Damien Paliro', sia: '3454678902120' },
  { name: 'Colin Andersen', sia: '4567890123756' },
];

function Report({ nav, officers = 1, editing }: { nav: Nav; officers?: number; editing?: boolean }) {
  const [end, setEnd] = React.useState('17:30');
  const [edit, setEdit] = React.useState(editing ? end : null as string | null);
  return (
    <div className="proto-screen">
      <div className="proto-edge" aria-hidden="true" />
      <ReportBar nav={nav} step={1} />
      <div className="proto-body">
        <h1 className="headline-6 proto-title is-tight">Incident report</h1>
        <p className="body-2 proto-sub">It is important for your protection to fill this report accurately.</p>
        <div className="proto-inset">
          <InfoGrid>
            <InfoField value="21.02.21" label="Date" />
            <InfoField value="15:30" label="Call time" />
            <InfoField value="Gangndo Nguinabe" label="Caller" accent wide />
            <InfoField value="08 46 71 18 70" label="Number" wide />
            <InfoField value="533 Yardley Green Road Stechford" label="Location" wide />
            {OFFICERS.slice(0, officers).map((o) => (
              <React.Fragment key={o.name}>
                <InfoField value={o.name} label="Security officer" accent />
                <InfoField value={o.sia} label="SIA №" />
              </React.Fragment>
            ))}
            <InfoField value="15:41" label="Time of arrival" />
            <InfoField value={<span className="proto-editable">{end}<button type="button" className="proto-iconbtn" aria-label="Edit the end of intervention" onClick={() => setEdit(end)}><Icon name="edit" /></button></span>} label="End of intervention" />
          </InfoGrid>
        </div>
        <p className="body-2">Please describe the incident adding any key information such as witness names and details, car registration numbers, damage caused, description of people involved, injuries.</p>
        <textarea className="proto-textarea body-1" placeholder="Your report..." rows={5} aria-label="Your report" />
        <div className="proto-yesno"><span className="body-2">CCTV footage available:</span><Radio name="cctv" label="Yes" defaultChecked /><Radio name="cctv" label="No" /></div>
        <div className="proto-yesno"><span className="body-2">Local authority contacted:</span><Radio name="auth" label="Yes" defaultChecked /><Radio name="auth" label="No" /></div>
        <div className="proto-ringrow"><NextRing step={1} of={2} onClick={() => nav.go('intervention-rating')} /></div>
      </div>
      {edit !== null ? (
        <BottomSheet title="Edit the end of intervention?" onClose={() => setEdit(null)}
          action={<Button variant="contained" onClick={() => { if (edit.trim()) setEnd(edit.trim()); setEdit(null); }}>Confirm</Button>}>
          <p className="proto-sheet__text">Please don’t forget to explain why you edited the end of intervention.</p>
          <TextField variant="outlined" label="End of intervention" value={edit} onChange={setEdit} inputMode="numeric" />
        </BottomSheet>
      ) : null}
    </div>
  );
}

/** Figma "Security rating Company": stars, comment and tip. */
function Rating({ nav }: { nav: Nav }) {
  const [stars, setStars] = React.useState(3.5);
  const [tip, setTip] = React.useState('£10');
  return (
    <div className="proto-screen">
      <div className="proto-edge" aria-hidden="true" />
      <ReportBar nav={nav} step={2} />
      <div className="proto-body">
        <h1 className="headline-6 proto-title is-tight">Security rating</h1>
        <p className="body-2 proto-sub">How was the guard performance?<br />Your feedback is confidential and will help us improve our service.</p>
        <div className="proto-rated"><img src="img/guard-john.png" alt="" /><div><div className="headline-6 asp-accent">John Wick</div><div className="body-2">SIA N° 488950-2345</div></div></div>
        <div className="proto-stars" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={Math.ceil(stars) === n} aria-label={n + ' stars'} onClick={() => setStars(n)}>
              <Icon name={stars >= n ? 'star' : stars >= n - 0.5 ? 'star-half' : 'star-border'} size={36} />
            </button>
          ))}
        </div>
        <label className="body-2" htmlFor="rate-c">Comments:</label>
        <textarea id="rate-c" className="proto-textarea body-1" placeholder="Your comments..." rows={4} />
        <div className="subtitle-1 asp-accent proto-tips-title">Tips for security guard:</div>
        <div className="proto-tips">{['£0', '£10', '£25', '£50', '£100'].map((t) => <Chip key={t} icon="check" state={tip === t ? 'selected' : 'outlined'} onClick={() => setTip(t)}>{t}</Chip>)}</div>
        <div className="proto-ringrow"><NextRing step={2} of={2} onClick={() => nav.go('intervention-thanks')} /></div>
      </div>
    </div>
  );
}

export const intervention: FlowDef = {
  id: 'intervention',
  title: 'Intervention',
  screens: [
    { id: 'intervention-main', title: 'Main buton screen', node: '2363:55755', render: (nav) => <MainButton nav={nav} /> },
    { id: 'intervention-3s', title: 'Intervention 3s', node: '2363:55790', render: (nav) => <Countdown nav={nav} from={3} /> },
    { id: 'intervention-2s', title: 'Intervention 2s', node: '2363:55809', render: (nav) => <Countdown nav={nav} from={2} /> },
    { id: 'intervention-1s', title: 'Intervention 1s', node: '2363:55830', render: (nav) => <Countdown nav={nav} from={1} /> },
    { id: 'intervention-guards', title: 'Number of security guards', node: '2363:21552', render: (nav) => <Guards nav={nav} /> },
    {
      id: 'intervention-searching', title: 'Searching for security', node: '2363:21590',
      render: (nav) => <MapStatus nav={nav} next="intervention-on-the-way" dots="grey" title={<>Keep calm.<br />Searching...</>}
        text={<>We are calling the nearest security officer.<br />Avoid confrontation<br />Call 999 if you are at high risk.<br /><br />Your phone is recording audio evidence.</>} />,
    },
    {
      id: 'intervention-cancel', title: 'Cacel your call Intervention', node: '2363:47578',
      render: (nav) => <Splash title="Cancel your call ?" actions={<><Button variant="text" onClick={nav.back}>Back to order</Button><Button variant="contained" onClick={() => nav.go('intervention-main')}>Cancel</Button></>}>
        <span className="body-2">Are you sure? The order will definitely be canceled.</span></Splash>,
    },
    {
      id: 'intervention-on-the-way', title: 'Guards on the way', node: '2363:21646',
      render: (nav) => <MapStatus nav={nav} next="intervention-coming-3" dots="mixed" title={<>2 Guards<br />on the way!</>}
        text={<>Avoid confrontation<br />Call 999 if you are at high risk.<br /><br />Your phone is recording audio evidence.</>} />,
    },
    { id: 'intervention-coming-3', title: '3 securities coming', node: '2363:21609', render: (nav) => <Coming nav={nav} count={3} /> },
    { id: 'intervention-coming-calling', title: '3 securities coming (still calling)', node: '2363:21628', render: (nav) => <Coming nav={nav} count={3} calling /> },
    { id: 'intervention-coming-1', title: '1 security coming', node: '2363:21665', render: (nav) => <Coming nav={nav} count={1} /> },
    { id: 'intervention-messages', title: 'Messaging with Security', node: '2363:21690', render: (nav) => <Messages nav={nav} /> },
    { id: 'intervention-message-typing', title: 'Send a message to Security', node: '2363:21681', render: (nav) => <Messages nav={nav} typing /> },
    {
      id: 'intervention-on-site', title: 'Jhon is on site', node: '2363:21582',
      render: (nav) => (
        <div className="proto-welcome">
          <PatternSurface tone="cream" className="proto-welcome__art proto-onsite">
            <Button variant="text" icon="error-outline" onClick={() => nav.go('todo-contact-us')}>Contact support team</Button>
            <img className="proto-onsite__photo" src="img/guard-john.png" alt="John Wick" />
          </PatternSurface>
          <div className="proto-welcome__panel">
            <h1 className="headline-4">John is on site!</h1>
            <div className="body-1 proto-welcome__text">Can you see him?</div>
            <BottomBar><a className="asp-btn asp-btn--text button" href="tel:+440000000000">Call John</a><Button variant="contained" onClick={() => nav.go('intervention-in-progress')}>Confirm</Button></BottomBar>
          </div>
        </div>
      ),
    },
    { id: 'intervention-in-progress', title: 'Intervention button screen', node: '2363:56604', render: (nav) => <InProgress nav={nav} /> },
    { id: 'intervention-in-action-2', title: '2 Securities in action', node: '2363:49800', render: (nav) => <InProgress nav={nav} inAction="two" /> },
    { id: 'intervention-in-action-all', title: 'All Securities in action', node: '2363:49819', render: (nav) => <InProgress nav={nav} inAction="all" /> },
    { id: 'intervention-recall-3s', title: 'Intervention recall 3s', node: '2363:56623', render: (nav) => <Countdown nav={nav} from={3} recall /> },
    { id: 'intervention-recall-2s', title: 'Intervention recall 2s', node: '2363:56645', render: (nav) => <Countdown nav={nav} from={2} recall /> },
    { id: 'intervention-recall-1s', title: 'Intervention recall 1s', node: '2363:56670', render: (nav) => <Countdown nav={nav} from={1} recall /> },
    {
      id: 'intervention-job-completed', title: 'Job completed for Company', node: '2363:47544',
      render: (nav) => <Splash title="Job completed!" actions={<><Button variant="text" onClick={nav.back}>Cancel &amp; keep security</Button><Button variant="contained" onClick={() => nav.go('intervention-evidence')}>Confirm</Button></>}>
        Are you sure the problem won’t be back?<br />Please, confirm only if you are safe.</Splash>,
    },
    {
      id: 'intervention-evidence', title: 'Sending evidence (audio upload)', node: '2363:55745',
      render: (nav) => <Splash title="Sending evidence.." actions={[<span key="s" className="proto-spinner" role="status" aria-label="Uploading" />, <Button key="b" variant="contained" onClick={() => nav.go('intervention-report')}>I got it</Button>]}>
        The intervention can’t be finished without upload. Please don’t close the application and wait for uploading.<br /><br /><span className="asp-muted">Audio.zip (340 mb)</span></Splash>,
    },
    { id: 'intervention-report', title: 'Incident report Company', node: '2363:47610', render: (nav) => <Report nav={nav} /> },
    { id: 'intervention-report-team', title: 'Incident report, 2+ securities', node: '2363:48312', render: (nav) => <Report nav={nav} officers={3} /> },
    { id: 'intervention-edit-end', title: 'Edit the end of intervention', node: '2363:49780', render: (nav) => <Report nav={nav} editing /> },
    { id: 'intervention-rating', title: 'Security rating Company', node: '2363:49020', render: (nav) => <Rating nav={nav} /> },
    {
      id: 'intervention-thanks', title: 'Last screen Thank you', node: '2363:47552',
      render: (nav) => <Splash title="Thank You!" actions={<Button variant="contained" onClick={() => nav.go('intervention-main')}>Finish</Button>}>
        Your report is saved and won’t be shared without your approval. Information can be added at any time in your MENU.</Splash>,
    },
  ],
};
