import React from 'react';
import { Button, Icon, TextField, Tabs, Avatar } from '../../../src';
import { FlowDef, Nav, BottomBar, BottomSheet, PhoneNumberFields, Page, Splash } from '../kit';

type Member = { name: string; phone: string; img?: string; pending?: boolean };
const START: Member[] = [
  { name: 'Mila Zubaro', phone: '+44 20 7234 3456', img: 'img/tm-mila.png' },
  { name: 'Coline Palinok', phone: '+44 20 7234 3456', img: 'img/tm-coline.png' },
  { name: 'David Ranger', phone: '+44 20 7234 3456', img: 'img/tm-david.png' },
  { name: 'Zoe Ferniyak', phone: '+44 20 7234 3456', pending: true },
  { name: 'Victor Palou', phone: '+44 20 7234 3456', img: 'img/tm-victor.png' },
];
const MAX = 10;

/** Dark plan banner with the price (Figma "image/rounded" in "card-image/1"). */
function PlanBanner({ price, sub }: { price: string; sub: string }) {
  return <div className="proto-plan__banner"><b className="headline-4">{price}</b><span className="body-2">{sub}</span></div>;
}

/** Figma "pop up More Info Company": what the plan includes. */
function MoreInfo({ onClose, onChoose }: { onClose: () => void; onChoose: () => void }) {
  return (
    <BottomSheet title="" onClose={onClose} action={<><Button variant="text" onClick={onClose}>Close</Button><Button variant="contained" onClick={onChoose}>Choose</Button></>}>
      <div className="proto-moreinfo">
        <PlanBanner price="£99 pm" sub="1 emergency response/month" />
        <h3 className="subtitle-2 proto-dot">1 emergency response included each month:</h3>
        <p>1 response = 1 hour performed by 1 officer. Extra officers for the same response will be invoiced at <span className="asp-accent">£50 + VAT per hour.</span></p>
        <p>Emergency response cannot be transferred from one month to another.</p>
        <p>Extra emergency calls will be invoiced at <span className="asp-accent">£75 + VAT</span> for the first hour of intervention then <span className="asp-accent">£50 + VAT</span> per officer and per hour.</p>
        <p>Contracts can be cancelled at anytime.</p>
        <h3 className="subtitle-2 proto-dot">Audio, Video &amp; Report stored safely.</h3>
        <h3 className="subtitle-2 proto-dot">Alert ASAPP when incidents occur in your area:</h3>
        <p>ALERT ASAPP is a collaborative system shared by the ASAPP community. Our SIA officers will warn you when incidents occur in your area.</p>
      </div>
    </BottomSheet>
  );
}

/** Figma "Team members" (+ "Add team member" sheet): remove, pending invite, add a member. */
function Team({ nav, adding }: { nav: Nav; adding?: boolean }) {
  const [list, setList] = React.useState(START);
  const [add, setAdd] = React.useState(!!adding);
  const [first, setFirst] = React.useState('');
  const [last, setLast] = React.useState('');
  const left = MAX - list.length;
  return (
    <Page nav={nav} title="Team members">
      <ul className="proto-team">
        {list.map((m) => (
          <li key={m.name}>
            {m.img ? <img src={m.img} alt="" /> : <span className="proto-team__ph" aria-hidden="true"><Avatar shape="square" size={40} name="A" /></span>}
            <div><div className="subtitle-1">{m.name}</div><div className="body-2 asp-muted">{m.phone}</div></div>
            {m.pending ? <span className="proto-team__wait" aria-label="Invitation sent, waiting"><Icon name="schedule" /></span> : null}
            <button type="button" className="proto-iconbtn" aria-label={'Remove ' + m.name} onClick={() => setList(list.filter((x) => x !== m))}><Icon name="close" /></button>
          </li>
        ))}
        {left > 0 ? (
          <li className="is-add">
            <button type="button" onClick={() => setAdd(true)}>
              <span><b className="subtitle-1">Add a new team member</b><span className="body-2 asp-muted">{left} more left</span></span>
              <Icon name="person-add" />
            </button>
          </li>
        ) : null}
      </ul>
      {add ? (
        <BottomSheet title="" onClose={() => setAdd(false)}
          action={<Button variant="contained" disabled={!first.trim()} onClick={() => { setList([...list, { name: (first + ' ' + last).trim(), phone: '+44 20 7234 3456', pending: true }]); setAdd(false); setFirst(''); setLast(''); nav.go('team-added'); }}>Add a member</Button>}>
          <PlanBanner price="£99 pm" sub="1 emergency response/month" />
          <h2 className="headline-6 proto-sheet__h">Add a team member</h2>
          <p className="proto-sheet__text">Your team member will be able to call security officers under your company account.</p>
          <div className="proto-form">
            <div className="proto-two"><TextField variant="outlined" placeholder="First Name" value={first} onChange={setFirst} /><TextField variant="outlined" placeholder="Surname" value={last} onChange={setLast} /></div>
            <PhoneNumberFields />
          </div>
        </BottomSheet>
      ) : null}
    </Page>
  );
}

const PLANS = [
  { price: '£99 pm', sub: '1 emergency response/month', name: 'One Security Asapp', first: '1 emergency response included' },
  { price: '£129 pm', sub: '2 emergency responses/month', name: 'Two Security Asapp', first: '2 emergency responses included' },
  { price: '£199 pm', sub: '3 emergency responses/month', name: 'Three Security Asapp', first: '3 emergency responses included.' },
];

/** Figma "Choose Payment Plan". */
function Plans({ nav }: { nav: Nav }) {
  const [info, setInfo] = React.useState(false);
  return (
    <Page nav={nav} title="Payment Information">
      <h2 className="subtitle-1 asp-accent proto-page__h">Payment plan</h2>
      <p className="body-2">The contract of your payment plan can be cancelled at any time</p>
      <div className="proto-plans">
        {PLANS.map((p) => (
          <article key={p.name} className="proto-plan">
            <PlanBanner price={p.price} sub={p.sub} />
            <h3 className="subtitle-1">{p.name}</h3>
            <ul className="proto-plan__list body-1">
              <li>{p.first}</li><li>Audio, Video &amp; Report stored safely</li><li>Alert ASAPP when incidents occur in your area</li>
            </ul>
            <BottomBar><Button variant="text" onClick={() => setInfo(true)}>More info</Button><Button variant="contained" onClick={() => nav.go('payment-chosen')}>Choose</Button></BottomBar>
          </article>
        ))}
      </div>
      {info ? <MoreInfo onClose={() => setInfo(false)} onChoose={() => nav.go('payment-chosen')} /> : null}
    </Page>
  );
}

/** Figma "Chosen Payment Plan" (Direct debit / Debit card tabs). */
function Chosen({ nav, tab }: { nav: Nav; tab: 'Direct debit' | 'Debit card' }) {
  const [t, setT] = React.useState<string>(tab);
  const [info, setInfo] = React.useState(false);
  return (
    <Page nav={nav} title="Payment plan">
      <h2 className="subtitle-1 asp-accent proto-page__h">Payment plan</h2>
      <p className="body-2">The contract of your payment plan can be cancelled at any time</p>
      <article className="proto-plan is-short">
        <PlanBanner price="£99 pm+VAT" sub="1 emergency response/month" />
        <BottomBar><Button variant="text" onClick={() => setInfo(true)}>More info</Button><Button variant="contained" onClick={() => nav.go('payment-plans')}>Change</Button></BottomBar>
      </article>
      <h2 className="subtitle-1 asp-accent proto-page__h">Payment method</h2>
      <p className="body-2">You may change it at anytime</p>
      <div className="proto-tabs"><Tabs options={['Direct debit', 'Debit card']} value={t} onChange={setT} label="Payment method" /></div>
      {t === 'Direct debit' ? (
        <>
          <div className="proto-form">
            {['Branch Sort code', 'Bank Account Number', 'Name of account holder', 'Date', 'Name of your bank', 'Address of your bank'].map((l) => <TextField key={l} variant="outlined" placeholder={l} inputMode={/code|Number/.test(l) ? 'numeric' : undefined} />)}
          </div>
          <h3 className="subtitle-1 asp-accent proto-page__h">Payment date is on the 1st of the month</h3>
          <p className="caption proto-dd">Instruction to your bank or building society<br />Please pay Metro Bank Plc Direct Debits from the account detailed in this Instruction subject to the safeguards assured by the Direct Debit Guarantee.<br /><br />I understand that this Instruction may remain with Metro Bank Plc and, if so, details will be passed electronically to my bank/building society.</p>
          <div className="proto-ddg"><p className="body-1">Your payments are protected by the <a className="proto-link" href="https://www.directdebit.co.uk/direct-debit-explained/direct-debit-guarantee/" target="_blank" rel="noreferrer">Direct Debit Guarantee</a>.</p><span className="proto-ddg__mark" aria-label="Direct Debit">DIRECT<br />Debit</span></div>
        </>
      ) : (
        <div className="proto-form">
          <TextField variant="outlined" placeholder="Card Number" inputMode="numeric" />
          <div className="proto-two"><TextField variant="outlined" placeholder="Expiry date" inputMode="numeric" /><TextField variant="outlined" placeholder="CVV code" inputMode="numeric" /></div>
          <TextField variant="outlined" placeholder="Name on the card" />
        </div>
      )}
      <BottomBar align="end"><Button variant="contained" onClick={() => nav.go('payment-plan-changed')}>Save changes</Button></BottomBar>
      {info ? <MoreInfo onClose={() => setInfo(false)} onChoose={() => setInfo(false)} /> : null}
    </Page>
  );
}

export const teamPayment: FlowDef = {
  id: 'team-payment',
  title: 'Team members and payment plans',
  screens: [
    { id: 'team-members', title: 'Team members', node: '2363:34003', render: (nav) => <Team nav={nav} /> },
    { id: 'team-add', title: 'Add team member', node: '2363:49606', render: (nav) => <Team nav={nav} adding /> },
    {
      id: 'team-added', title: 'Success add member', node: '2363:49840',
      render: (nav) => <Splash title="Done" actions={<Button variant="contained" onClick={() => nav.go('team-members')}>Got it</Button>}>
        You have successfully added a team member. A code Asapp and instructions will be texted to his/her mobile number.</Splash>,
    },
    { id: 'payment-plans', title: 'Choose Payment Plan', node: '2363:32442', render: (nav) => <Plans nav={nav} /> },
    {
      id: 'payment-more-info', title: 'pop up More Info Company', node: '2363:21723',
      render: (nav) => <><Plans nav={nav} /><MoreInfo onClose={nav.back} onChoose={() => nav.go('payment-chosen')} /></>,
    },
    { id: 'payment-chosen', title: 'Chosen Payment Plan (direct debit)', node: '2363:32453', render: (nav) => <Chosen nav={nav} tab="Direct debit" /> },
    { id: 'payment-card', title: 'Chosen Payment Plan (debit card)', node: '2363:32485', render: (nav) => <Chosen nav={nav} tab="Debit card" /> },
    {
      id: 'payment-plan-changed', title: 'Success plan changed', node: '2363:49849',
      render: (nav) => <Splash title="New payment plan" actions={<Button variant="contained" onClick={() => nav.go('company-complete')}>Got it</Button>}>
        Subscriptions are billed on a cycle. Your new payment plan will be activated on the next billing date.</Splash>,
    },
    {
      id: 'company-complete', title: 'Success Company Account', node: '2363:21564',
      render: (nav) => <Splash title="Profile completed!" actions={<Button variant="contained" onClick={() => nav.go('intervention-main')}>Lets go!</Button>}>
        Your profile is completed. Welcome to the ASAPP community. You are one touch away from Security Guards in your area and ready to be assisted within minutes.</Splash>,
    },
  ],
};
