import React from 'react';
import { Button, Icon, TextField, ProfileCard, JobCard, InfoField } from '../../../src';
import { FlowDef, Nav, BottomBar, BottomSheet, PhoneNumberFields, Page } from '../kit';

/** Figma "Company menu": dark drawer with the profile and the menu links. */
export function Menu({ nav, who = 'company' }: { nav: Nav; who?: 'company' | 'employee' | 'security' }) {
  const e = who === 'employee';
  const sec = who === 'security';
  const items = [
    sec ? { icon: 'history', label: 'Jobs completed', to: 'security-jobs' } : { icon: 'history', label: 'History', to: e ? 'employee-history' : 'company-history' },
    { icon: 'notifications', label: 'Notifications', to: sec ? 'security-notifications' : e ? 'employee-notifications' : 'company-notifications' },
    { icon: 'send', label: 'Contact us', to: sec ? 'security-contact-us' : e ? 'employee-contact-us' : 'contact-us' },
    { icon: 'info', label: 'Terms and conditions', to: sec ? 'security-terms' : e ? 'employee-terms' : 'terms' },
  ];
  const me = sec ? { to: 'security-profile', img: 'img/sec-john.jpg', title: 'John Wick', sub: 'SIA N° 488950-2345' }
    : e ? { to: 'employee-profile', img: 'img/empl-mila.jpg', title: 'Your Profile', sub: 'Irish Pub' }
    : { to: 'company-profile', img: 'img/company-photo.jpg', title: 'Your Profile', sub: 'Two Security Asapp' };
  return (
    <div className="proto-menu">
      <div className="proto-menu__edge" aria-hidden="true" />
      <header className="proto-menu__bar">
        <button type="button" className="proto-iconbtn is-light" aria-label="Close menu" onClick={nav.back}><Icon name="close" /></button>
        <h1 className="headline-6">Menu</h1>
      </header>
      <button type="button" className="proto-menu__me" onClick={() => nav.go(me.to)}>
        <img src={me.img} alt="" />
        <span><b className="headline-6">{me.title}</b><span className="body-2">{me.sub}</span></span>
      </button>
      <ul className="proto-menu__list">
        {items.map((i) => <li key={i.to}><button type="button" className="subtitle-2" onClick={() => nav.go(i.to)}><Icon name={i.icon} />{i.label}</button></li>)}
      </ul>
      <p className="proto-menu__foot body-2">Powered by ProFeel Version 1.01</p>
    </div>
  );
}

/** Figma "Profile Company" (+ Empty, + Error): the profile card with the settings links. */
function Profile({ nav, state }: { nav: Nav; state: 'done' | 'empty' | 'error' }) {
  const [photo, setPhoto] = React.useState(state === 'done' ? 'img/company-photo.jpg' : '');
  const file = React.useRef<HTMLInputElement>(null);
  const todo = state === 'empty';
  return (
    <Page nav={nav} title="Your Profile" pattern>
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
      <div className="proto-page__card">
        <ProfileCard
          name={state === 'empty' ? <span className="proto-ink">Asapp Security</span> : 'Irish Pub'}
          photo={photo || undefined}
          onAddPhoto={() => file.current?.click()}
          detail={state === 'empty' ? 'Choose your plan' : 'Two Security Asapp'}
          note={state === 'empty' ? '0 active users' : '6 active users'}
          confirmed={state === 'done'}
          warning={state !== 'done'}
          message={state === 'empty' ? <>Please, fill the informations below<br />to activate your Asapp button</>
            : state === 'error' ? 'Oops! Your payment card is not valid anymore. Please update your payment information.' : undefined}
          links={[
            { icon: 'person', label: 'Your Information', onClick: () => nav.go('company-your-info') },
            { icon: 'phone', label: 'Phone number', onClick: () => nav.go('company-phone-change') },
            { icon: 'settings', label: 'Company Information', accent: todo, onClick: () => nav.go(todo ? 'company-info-edit' : 'company-info-full') },
            { icon: 'place-outline', label: 'Acces Information', accent: todo, onClick: () => nav.go(todo ? 'company-access' : 'company-access-done') },
            { icon: 'credit-card', label: 'Payment Information', accent: todo, onClick: () => nav.go('todo-choose-payment-plan') },
            { icon: 'group', label: 'Team members', accent: todo, onClick: () => nav.go('todo-team-members') },
          ]}
          image="img/profile-layers.jpg"
          footerAction="Log out"
          onFooterAction={() => nav.go('load')}
        />
      </div>
    </Page>
  );
}

const REPORT = <>At 5:22 p.m. on May 12, 2010, I was dispatched to 239 Carol Avenue regarding a theft. Lawrence Cooper (DOB 7-15-1987) reported that his son David’s bicycle had been stolen.<br /><br />They don’t remember whether it was in the carport this morning. They did not hear any unusual noises last night.</>;
const JOBS = [
  {
    place: 'Damien Paliro', avatar: 'img/av-damien.png', rate: '£ 130',
    text: REPORT,
    security: 'David went to the carport after school to ride the bicycle. He saw the bicycle was missing. When his father came home, David told him that the bike had been stolen. Lawrence called the police at 5:20.',
  },
  { place: 'John Wick', avatar: 'img/av-john.png', rate: '£ 30/h', text: 'Lawrence Cooper (DOB 7-15-1987) reported that his son David’s bicycle had been stolen. They don’t remember whether it was in the carport this morning. They did not hear any unusual noises last night.' },
  { place: 'Colin Andersen', avatar: 'img/av-colin.png', rate: '£ 30/h', text: REPORT },
];

/** Figma "History" / "History Open": completed jobs; tap a card to open the full report. */
export function History({ nav, openFirst }: { nav: Nav; openFirst?: boolean }) {
  const [open, setOpen] = React.useState<number | null>(openFirst ? 0 : null);
  const [info, setInfo] = React.useState(false);
  return (
    <Page nav={nav} title="History">
      <div className="proto-history">
        {JOBS.map((j, i) => (
          <JobCard key={j.place} place={j.place} when={<>8 April 2021<br />11:15 pm</>} avatar={<img src={j.avatar} alt="" />}
            open={open === i} onToggle={() => setOpen(open === i ? null : i)}
            action={<button type="button" className="proto-iconbtn" aria-label="About audio and video evidence" onClick={() => setInfo(true)}><Icon name="info" /></button>}
            fields={<>
              <InfoField value="21.02.21" label="Date" />
              <InfoField value="15:30" label="Call time" />
              <InfoField value="Gangndo Nguinabe" label="Caller" accent wide />
              <InfoField value="08 46 71 18 70" label="Number" wide />
              <InfoField value="533 Yardley Green Road Stechford" label="Location" wide />
              <InfoField value="John Wick" label="Security officer" accent />
              <InfoField value="1234567890123" label="SIA №" />
              <InfoField value="15:41" label="Time of arrival" />
              <InfoField value="17:30" label="End of intervention" />
            </>}
            sections={[{ title: 'Your Report', text: j.text }, ...(j.security ? [{ title: 'Security report', text: j.security }] : [])]}
            meta={[{ icon: 'place-outline', label: '8 min' }, { icon: 'schedule', label: '1 hour' }, { icon: 'credit-card', label: open === i ? j.rate : '£ 30/h' }]}
          />
        ))}
      </div>
      {info ? (
        <BottomSheet title="Audio and Video evidence" onClose={() => setInfo(false)}
          action={<a className="asp-btn asp-btn--contained button" href="mailto:evidence@pro-feel.co.uk?subject=Evidence%20request">Send a request</a>}>
          Evidence are stored in a safe place and can be requested by local authority.<br />Contact us at evidence@pro-feel.co.uk
        </BottomSheet>
      ) : null}
    </Page>
  );
}

/** Figma "History Company Notifications". */
export function Notifications({ nav, who }: { nav: Nav; who?: 'security' }) {
  const N = ({ img, title, icon, map, text, actions }: { img: string; title: string; icon: string; map?: string; text?: string; actions?: React.ReactNode }) => (
    <article className="proto-ncard">
      <header><img src={img} alt="" /><div><div className="subtitle-1">{title}</div><div className="body-2 asp-muted">8 April 2021, 11:15 pm</div></div><Icon name={icon} /></header>
      {map ? <img className="proto-ncard__map" src={map} alt="Map of the area" /> : null}
      {text ? <p className="body-2">{text}</p> : null}
      {actions ? <div className="proto-ncard__actions">{actions}</div> : null}
    </article>
  );
  return (
    <Page nav={nav} title="Notifications" pattern>
      <div className="proto-history">
        <N img="img/pub-logo.png" title="Irish Pub: Minor accident" icon="error-outline" map="img/notif-map-1.jpg" text="Irish Pub notified the neighborhood about a minor accident around the area." />
        {who === 'security' ? (
          <>
            <N img="img/pub-logo.png" title="Irish Pub evaluated the intervention" icon="check-circle-outline" actions={<Button variant="text" onClick={() => nav.go('security-jobs-open')}>See the intervention</Button>} />
            <N img="img/pub-logo.png" title="Irish Pub confirmed the intervention" icon="check-circle-outline" actions={<><Button variant="text" onClick={() => nav.go('security-cancelled')}>Cancel</Button><Button variant="text" onClick={() => nav.go('security-navigation')}>Start</Button></>} />
            <N img="img/pub-logo.png" title="Irish Pub cancelled the intervention" icon="error-outline" />
          </>
        ) : (
          <>
            <N img="img/av-john.png" title="John arrived on site" icon="check-circle-outline" actions={<><Button variant="text" onClick={() => nav.go('intervention-on-site')}>Confirm</Button><a className="asp-btn asp-btn--text button" href="tel:+440000000000">Call John</a></>} />
            <N img="img/av-john.png" title="John confirmed the intervention" icon="check-circle-outline" actions={<><a className="asp-btn asp-btn--text button" href="tel:+440000000000">Call John</a><Button variant="text" onClick={() => nav.go('intervention-messages')}>Send the message</Button></>} />
            <N img="img/av-alice.png" title="Alice cancelled the intervention" icon="error-outline" />
          </>
        )}
        <N img="img/av-johnwick-dark.png" title="John Wick: Minor accident" icon="error-outline" map="img/notif-map-2.jpg" text="John Wick notified the neighborhood about a minor accident around the area." />
      </div>
    </Page>
  );
}

/** Figma "Contact us". */
export function ContactUs({ nav, phone = '+44 754 0725 853', mail = 'asapp@pro-feel.co.uk' }: { nav: Nav; phone?: string; mail?: string }) {
  return (
    <Page nav={nav} title="Contact us">
      <h2 className="subtitle-1 asp-accent proto-page__h">Any question?</h2>
      <p className="body-2">Asapp is a security mobile application based in London and providing door supervisors and security guards. If you have any suggestions or questions, please do not hesitate to contact our team</p>
      <div className="proto-contact">
        <a href={'tel:' + phone.replace(/\s/g, '')}><b className="subtitle-1">{phone}</b><span className="body-2 asp-muted">Number</span></a>
        <a href={'mailto:' + mail}><b className="subtitle-1">{mail}</b><span className="body-2 asp-muted">Mail</span></a>
      </div>
    </Page>
  );
}

export const TERMS = `Pro-Feel is a security company based in London and providing door supervisors and security guards manly in the retail and hospitality sectors.

Description du poste

We are growing our community of security operatives based in London.

Our clients are Hotels, Restaurants, bars, retails, warehouses, offices and residential properties. They might be in your area and need your help from time to time to deal with anti-social behaviours.

THIS IS NOT A PERMANENT POSITION, please consider this opportunity as an extra source of income. Pro-Feel is using a mobile application to contact you and you are free to accept or decline the call.

If accepted, you will be expected to get to the clients site in just a few minutes. (always less than a mile from your location)

RATE: £30ph

Monthly payments by bank transfer. The duration of an intervention is considered to be for an hour minimum and can be extended until Client feels safe and declare the job completed.

TYPE OF INTERVENTIONS:

-Antisocial behaviours: diffuse situations in the most professional way and under the rules taught by the SIA to make our clients feel safe.

-Extra security : You may be contacted to support an existing security team during peak time.

-Alarm response: You might be called to inspect an empty premises and ensure it is secured.

Please get in touch if you are SIA licensed (Door Supervision, Security Guard, Close Protection) and looking for this extra source of income.

Our application Form:

https://eu.jotform.com/70904291952358

Durée du contrat : 1 jour

Nombre d'heures : 10 par semaine

Posted 18 days ago`;

const BUSINESS = ['Art Gallery', 'Bar/Pub', 'Cinema', 'Event/Music venue', 'Hospital', 'Hotel', 'Lone & Mobile Workers', 'Market', 'Museum', 'Night club', 'Office', 'Private security', 'Residential area', 'Restaurant', 'Retail shop', 'Supermarket', 'Sport venue', 'Warehouse', 'Other'];
const ADDRESSES = ['533', '535', '537', '539'].map((n) => n + ' Yardley Green Road Stechford');

/** Figma "Company Information" with the "Type of business" and "Post Code list" sheets; fills in as you pick. */
function CompanyInfo({ nav, full }: { nav: Nav; full?: boolean }) {
  const [name, setName] = React.useState(full ? 'Irish Pub' : '');
  const [type, setType] = React.useState(full ? 'Bar/Pub' : '');
  const [address, setAddress] = React.useState(full ? ADDRESSES[0] : '');
  const [sheet, setSheet] = React.useState<'type' | 'post' | null>(null);
  const [post, setPost] = React.useState('B338TH');
  const pickerBtn = (label: string, value: string, icon: string, open: () => void) => (
    <button type="button" className="proto-picker" onClick={open}>
      <TextField variant="outlined" label={value ? label : undefined} placeholder={label} value={value} trailing={<span className="asp-muted" aria-hidden="true"><Icon name={icon} /></span>} />
    </button>
  );
  return (
    <Page nav={nav} title="Company Information" bottom={<BottomBar align="end"><Button variant="contained" onClick={nav.back}>Save changes</Button></BottomBar>}>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your details as the account holder</h2>
      <div className="proto-form">
        <TextField variant="outlined" label={name ? 'Company name' : undefined} placeholder="Company Name" value={name} onChange={setName} />
        {pickerBtn('Type of business', type, 'expand-more', () => setSheet('type'))}
      </div>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your company address{address ? '' : ':'}</h2>
      <div className="proto-form">
        {address ? (
          <>
            <div className="proto-two">
              {pickerBtn('UK Postcode', 'B338TH', 'search', () => setSheet('post'))}
              <TextField variant="outlined" label="City" defaultValue="Birmingham" />
            </div>
            <TextField variant="outlined" label="Address" value={address} onChange={setAddress} />
          </>
        ) : pickerBtn('UK Postcode', '', 'search', () => setSheet('post'))}
      </div>
      {sheet === 'type' ? (
        <div className="proto-sheet" role="dialog" aria-modal="true" aria-label="Type of business">
          <div className="proto-sheet__scrim" onClick={() => setSheet(null)} />
          <div className="proto-sheet__card is-tall">
            <span className="proto-sheet__handle" aria-hidden="true" />
            <TextField variant="outlined" label="Type of business" value={type || 'Choose your type of business'} trailing={<Icon name="expand-more" />} className="is-open" />
            <ul className="proto-options" role="listbox">
              {BUSINESS.map((b) => <li key={b}><button type="button" role="option" aria-selected={type === b} className="body-2" onClick={() => { setType(b); setSheet(null); }}>{b}</button></li>)}
            </ul>
          </div>
        </div>
      ) : null}
      {sheet === 'post' ? (
        <div className="proto-sheet" role="dialog" aria-modal="true" aria-label="UK Postcode">
          <div className="proto-sheet__scrim" onClick={() => setSheet(null)} />
          <div className="proto-sheet__card is-tall">
            <span className="proto-sheet__handle" aria-hidden="true" />
            <TextField variant="outlined" label="UK Postcode" value={post} onChange={(v) => setPost(v.toUpperCase())} autoFocus trailing={<Icon name="search" />} />
            <ul className="proto-options is-address" role="listbox">
              {post.replace(/\s/g, '').length >= 5 ? ADDRESSES.map((a) => (
                <li key={a}><button type="button" role="option" aria-selected={address === a} onClick={() => { setAddress(a); setSheet(null); }}>
                  <b className="subtitle-1">{a}</b><span className="body-2 asp-muted">Birmingham, B33 8TH</span></button></li>
              )) : <li className="body-2 asp-muted proto-options__hint">Type a full postcode to see the addresses.</li>}
            </ul>
          </div>
        </div>
      ) : null}
    </Page>
  );
}

/** Photos, then the upload tile, then empty dashed tiles up to `slots`. */
function Slots({ photos, slots, onAdd }: { photos: string[]; slots: number; onAdd: () => void }) {
  const empty = Math.max(0, slots - photos.length - 1);
  return (
    <div className="asp-photos proto-slots-edit">
      {photos.map((src, i) => <img key={i} src={src} alt="" />)}
      <button type="button" className="asp-photos__add" onClick={onAdd} aria-label="Add photo"><Icon name="add-photo" /></button>
      {Array.from({ length: empty }, (_, i) => <span key={i} className="proto-slot" aria-hidden="true" />)}
    </div>
  );
}

/** Figma "Acces Info Company" (+ "Compleet"): photos and notes that guards see on arrival. */
function AccessEdit({ nav, done }: { nav: Nav; done?: boolean }) {
  const [front, setFront] = React.useState(done ? ['img/access-1.jpg', 'img/access-2.jpg', 'img/access-3.jpg'] : []);
  const [staff, setStaff] = React.useState(done ? ['img/access-4.jpg'] : []);
  const [logo, setLogo] = React.useState(done ? ['img/access-5.jpg', 'img/access-6.jpg'] : []);
  const pick = (set: React.Dispatch<React.SetStateAction<string[]>>) => () => {
    const i = document.createElement('input');
    i.type = 'file'; i.accept = 'image/*';
    i.onchange = () => { const f = i.files?.[0]; if (f) set((l) => [...l, URL.createObjectURL(f)]); };
    i.click();
  };
  return (
    <Page nav={nav} title="Acces Information">
      <h2 className="subtitle-1 asp-accent proto-page__h">Acces Photos</h2>
      <p className="body-2">Please share visuals that will help our security officer locate you. (We only share in case of emergency).</p>
      <p className="body-2">Front entrance, street, best access in case of emergency:</p>
      <Slots photos={front} slots={3} onAdd={pick(setFront)} />
      <h2 className="subtitle-1 asp-accent proto-page__h">Your picture or picture of your main staff</h2>
      <p className="body-2">(We need to recognise you):</p>
      <Slots photos={staff} slots={3} onAdd={pick(setStaff)} />
      <h2 className="subtitle-1 asp-accent proto-page__h">Your company logo</h2>
      <Slots photos={logo} slots={1} onAdd={pick(setLogo)} />
      <h2 className="subtitle-1 asp-accent proto-page__h">Acces Information</h2>
      <p className="body-2">Describe your regular security issues and how our operatives can provide the best response:</p>
      <textarea className="proto-textarea body-1" rows={5} aria-label="Acces information"
        defaultValue={done ? 'Regular security issues and how our operatives can provide the best response' : ''} />
      <BottomBar align="end"><Button variant="contained" onClick={nav.back}>Save changes</Button></BottomBar>
    </Page>
  );
}

export const companyProfile: FlowDef = {
  id: 'company-profile',
  title: 'Company profile, history, contact, terms',
  screens: [
    { id: 'company-menu', title: 'Company menu', node: '2363:23413', render: (nav) => <Menu nav={nav} /> },
    { id: 'company-profile', title: 'Profile Company', node: '2363:26673', render: (nav) => <Profile nav={nav} state="done" /> },
    { id: 'company-profile-empty', title: 'Profile Company Empty', node: '2363:25598', render: (nav) => <Profile nav={nav} state="empty" /> },
    { id: 'company-profile-error', title: 'Profile Company Error', node: '2363:34014', render: (nav) => <Profile nav={nav} state="error" /> },
    { id: 'company-history', title: 'History', node: '2363:54232', render: (nav) => <History nav={nav} /> },
    { id: 'company-history-open', title: 'History Open', node: '2363:54980', render: (nav) => <History nav={nav} openFirst /> },
    { id: 'company-notifications', title: 'History Company Notifications', node: '2363:45296', render: (nav) => <Notifications nav={nav} /> },
    { id: 'contact-us', title: 'Contact us', node: '2363:32507', render: (nav) => <ContactUs nav={nav} /> },
    { id: 'terms', title: 'Terms and conditions', node: '2363:34759', render: (nav) => <Page nav={nav} title="Terms and conditions"><p className="body-1 proto-terms">{TERMS}</p></Page> },
    {
      id: 'company-your-info', title: 'Your information change', node: '2363:21426',
      render: (nav) => (
        <Page nav={nav} title="Your Information" bottom={<BottomBar align="end"><Button variant="contained" onClick={nav.back}>Save changes</Button></BottomBar>}>
          <h2 className="subtitle-1 asp-accent proto-page__h">Your Information</h2>
          <div className="proto-form">
            <div className="proto-two"><TextField variant="outlined" label="Your First Name" defaultValue="John" /><TextField variant="outlined" label="Your Surname" defaultValue="Wick" /></div>
            <TextField variant="outlined" placeholder="Adresse e-mail" type="email" inputMode="email" />
          </div>
        </Page>
      ),
    },
    {
      id: 'company-phone-change', title: 'Phone number change', node: '2363:25132',
      render: (nav) => (
        <Page nav={nav} title="Phone number" bottom={<BottomBar align="end"><Button variant="contained" onClick={nav.back}>Modify</Button></BottomBar>}>
          <h2 className="subtitle-1 asp-accent proto-page__h">Check your phone number</h2>
          <PhoneNumberFields />
        </Page>
      ),
    },
    { id: 'company-info-edit', title: 'Company Information', node: '2363:30924', render: (nav) => <CompanyInfo nav={nav} /> },
    { id: 'company-info-full', title: 'Company Information full', node: '2363:29349', render: (nav) => <CompanyInfo nav={nav} full /> },
    { id: 'company-access', title: 'Acces Info Company', node: '2363:29368', render: (nav) => <AccessEdit nav={nav} /> },
    { id: 'company-access-done', title: 'Acces Info Company Compleet', node: '2363:30137', render: (nav) => <AccessEdit nav={nav} done /> },
  ],
};

