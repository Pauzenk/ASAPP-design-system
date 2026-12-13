import React from 'react';
import { ProfileCard, JobCard, InfoField } from '../../../src';
import { FlowDef, Nav, Page } from '../kit';
import { Menu, Notifications, ContactUs, TERMS } from './companyProfile';

type State = 'done' | 'id' | 'sia-soon' | 'sia-expired' | 'review' | 'empty';

const STATES: Record<State, { note: string; ok: boolean; message?: string }> = {
  done: { note: 'Valid for 2 years more', ok: true },
  id: { note: 'Valid for 2 years', ok: true, message: 'Your profile doesn’t confirmed yet. Please upload your ID for verification.' },
  'sia-soon': { note: 'Valid for 5 days', ok: true, message: 'Your profile doesn’t confirmed yet. Please upload your SIA badge for verification.' },
  'sia-expired': { note: 'Not valid any more', ok: false, message: 'Your SIA badge is not valid any more. Please upload your SIA badge for verification.' },
  review: { note: 'Processing...', ok: false, message: 'Your profile is under review. We will get back to you within 24hours.' },
  empty: { note: 'Processing...', ok: false, message: 'Please, fill the informations below in order to activate your profile' },
};

/** Figma "Profile Security Done" and "Profile Security 2–5": the officer's profile card in each verification state. */
function Profile({ nav, state }: { nav: Nav; state: State }) {
  const s = STATES[state];
  const review = state === 'review';
  const empty = state === 'empty';
  const [photo, setPhoto] = React.useState(empty ? '' : 'img/sec-john.jpg');
  const file = React.useRef<HTMLInputElement>(null);
  return (
    <Page nav={nav} title="Profile Info" pattern>
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
      <div className="proto-page__card">
        <ProfileCard
          name="John Wick"
          photo={photo || undefined}
          onAddPhoto={() => file.current?.click()}
          detail={empty ? 'SIA N° ---' : 'SIA N° 488950-2345'}
          note={s.note}
          confirmed={s.ok}
          warning={!s.ok}
          message={s.message}
          links={[
            { icon: review || empty ? 'settings' : 'person', label: review ? 'Edit profile' : empty ? 'Your Information' : 'Your information', onClick: () => nav.go(empty ? 'security-your-info' : 'security-your-info-done') },
            { icon: 'phone', label: review ? 'Edit phone number' : 'Phone number', onClick: () => nav.go('security-phone-change') },
            { icon: 'shield', label: 'SIA Information', accent: empty, onClick: () => nav.go(empty ? 'security-sia' : state === 'sia-expired' ? 'security-sia-invalid' : 'security-sia-full') },
            { icon: 'person', label: 'ID card', accent: empty, onClick: () => nav.go(empty || state === 'id' ? 'security-id' : 'security-id-done') },
            { icon: 'credit-card', label: 'Payment information', accent: empty, onClick: () => nav.go('security-payment-info') },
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
const SECURITY = 'David went to the carport after school to ride the bicycle. He saw the bicycle was missing. When his father came home, David told him that the bike had been stolen. Lawrence called the police at 5:20.';
const JOBS = [
  { place: 'Irish Pub', logo: 'img/pub-job.png', text: REPORT, security: SECURITY },
  { place: 'Access Hotel', logo: 'img/hotel-logo.png', text: 'Lawrence Cooper (DOB 7-15-1987) reported that his son David’s bicycle had been stolen. They don’t remember whether it was in the carport this morning. They did not hear any unusual noises last night.' },
  { place: 'Irish Pub', logo: 'img/pub-job.png', text: 'They don’t remember whether it was in the carport this morning. They did not hear any unusual noises last night. At 5:22 p.m. on May 12, 2010, I was dispatched to 239 Carol Avenue regarding a theft. Lawrence Cooper (DOB 7-15-1987) reported that his son David’s bicycle had been stolen.' },
];

/** Figma "Job completed" / "Job completed Open": the officer's jobs, grouped by payment. */
function Jobs({ nav, openFirst }: { nav: Nav; openFirst?: boolean }) {
  const [open, setOpen] = React.useState<number | null>(openFirst ? 0 : null);
  const card = (i: number) => {
    const j = JOBS[i];
    return (
      <JobCard key={i} place={j.place} when={<>8 April 2021<br />11:15 pm</>} avatar={<img src={j.logo} alt="" />}
        open={open === i} onToggle={() => setOpen(open === i ? null : i)}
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
        meta={[{ icon: 'place-outline', label: '8 min' }, { icon: 'schedule', label: '1 hour' }, { icon: 'credit-card', label: '£ 30/h' }]}
      />
    );
  };
  return (
    <Page nav={nav} title="Jobs completed">
      <p className="subtitle-2 proto-jobs__head">Your payments will be processed on the 10th of each month</p>
      <div className="proto-history">
        {card(0)}
        {card(1)}
        <div className="proto-jobs__paid"><b className="subtitle-2">Payment recieved the 20.04</b><b className="subtitle-1 asp-muted">£ 650</b></div>
        {card(2)}
      </div>
    </Page>
  );
}

export const securityProfile: FlowDef = {
  id: 'security-profile',
  title: 'Security profile, jobs, contact, terms',
  screens: [
    { id: 'security-menu', title: 'Security Menu', node: '2363:24340', render: (nav) => <Menu nav={nav} who="security" /> },
    { id: 'security-profile', title: 'Profile Security Done', node: '2363:27859', render: (nav) => <Profile nav={nav} state="done" /> },
    { id: 'security-profile-id', title: 'Profile Security 2', node: '2363:36994', render: (nav) => <Profile nav={nav} state="id" /> },
    { id: 'security-profile-sia-soon', title: 'Profile Security 3', node: '2363:37739', render: (nav) => <Profile nav={nav} state="sia-soon" /> },
    { id: 'security-profile-sia-expired', title: 'Profile Security 4', node: '2363:38484', render: (nav) => <Profile nav={nav} state="sia-expired" /> },
    { id: 'security-profile-review', title: 'Profile Security 5', node: '2363:39229', render: (nav) => <Profile nav={nav} state="review" /> },
    { id: 'security-profile-empty', title: 'Empty Profile Security', node: '2363:39974', render: (nav) => <Profile nav={nav} state="empty" /> },
    { id: 'security-jobs', title: 'Job completed', node: '2363:43030', render: (nav) => <Jobs nav={nav} /> },
    { id: 'security-jobs-open', title: 'Job completed Open', node: '2363:43044', render: (nav) => <Jobs nav={nav} openFirst /> },
    { id: 'security-contact-us', title: 'Contact us Secur', node: '2363:55856', render: (nav) => <ContactUs nav={nav} phone="+44 795 7274 420" mail="sia@pro-feel.co.uk" /> },
    { id: 'security-notifications', title: 'History Security Notifications', node: '2363:46046', render: (nav) => <Notifications nav={nav} who="security" /> },
    { id: 'security-terms', title: 'Terms and conditions', node: '', render: (nav) => <Page nav={nav} title="Terms and conditions"><p className="body-1 proto-terms">{TERMS}</p></Page> },
  ],
};
