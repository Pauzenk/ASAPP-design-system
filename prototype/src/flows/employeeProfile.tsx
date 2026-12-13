import React from 'react';
import { Button, Icon, TextField, ProfileCard } from '../../../src';
import { FlowDef, Nav, BottomBar, BottomSheet, PhoneNumberFields, Page } from '../kit';
import { Menu, History, Notifications, ContactUs, TERMS } from './companyProfile';

/**
 * Figma "Employee Profile" (+ Error) with the "Edit profile photo" sheet (Message Photo Change)
 * and its "Are you sure?" step (Message Photo Change Confirm).
 */
function Profile({ nav, error, sheet: initial }: { nav: Nav; error?: boolean; sheet?: 'edit' | 'confirm' }) {
  const [photo, setPhoto] = React.useState('img/empl-mila.jpg');
  const [sheet, setSheet] = React.useState<'edit' | 'confirm' | null>(initial || null);
  const file = React.useRef<HTMLInputElement>(null);
  const close = () => setSheet(null);
  return (
    <Page nav={nav} title="Your Profile" pattern>
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); close(); }} />
      <div className="proto-page__card proto-emplcard">
        {photo ? <button type="button" className="proto-emplcard__photo" aria-label="Edit profile photo" onClick={() => setSheet('edit')} /> : null}
        <ProfileCard
          name="Mila Zubaro"
          photo={photo || undefined}
          onAddPhoto={() => file.current?.click()}
          detail="Irish Pub"
          note="Royal Mail, Mount Pleasant Mail Center"
          confirmed={!error}
          warning={error}
          message={error ? 'Oops! Your payment card is not valid anymore. Please update your payment information in the menu.' : undefined}
          links={[
            { icon: 'person', label: 'Your Information', onClick: () => nav.go('employee-info') },
            { icon: 'phone', label: 'Phone number', onClick: () => nav.go('employee-phone-change') },
          ]}
          image="img/profile-layers.jpg"
          footerAction="Log out"
          onFooterAction={() => nav.go('load')}
        />
      </div>
      {sheet === 'edit' ? (
        <BottomSheet title="Edit profile photo" onClose={close}
          action={[
            <Button key="r" variant="text" onClick={() => setSheet('confirm')}>Remouve photo</Button>,
            <Button key="c" variant="contained" onClick={() => file.current?.click()}>Change photo</Button>,
          ]}>
          Please share your photo that will help our security officer to recognise you.
        </BottomSheet>
      ) : null}
      {sheet === 'confirm' ? (
        <BottomSheet title="Are you sure?" onClose={close}
          action={[
            <Button key="k" variant="text" onClick={close}>Keep photo</Button>,
            <Button key="r" variant="contained" onClick={() => { setPhoto(''); close(); }}>Remove anyway</Button>,
          ]}>
          Do you really want to remove your photo? This photo will help our security officer to recognise you during the emergency intervention.
        </BottomSheet>
      ) : null}
    </Page>
  );
}

/** Figma "Employee Profile Information": name, e-mail and the company postcode. */
function Info({ nav }: { nav: Nav }) {
  return (
    <Page nav={nav} title="Your Information" bottom={<BottomBar align="end"><Button variant="contained" onClick={nav.back}>Save changes</Button></BottomBar>}>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your Information</h2>
      <div className="proto-form">
        <div className="proto-two"><TextField variant="outlined" label="Your First Name" defaultValue="John" /><TextField variant="outlined" label="Your Surname" defaultValue="Wick" /></div>
        <TextField variant="outlined" placeholder="Adresse e-mail" type="email" inputMode="email" />
      </div>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your company address</h2>
      <div className="proto-form">
        <TextField variant="outlined" placeholder="UK Postcode" trailing={<span className="asp-muted" aria-hidden="true"><Icon name="search" /></span>} />
      </div>
    </Page>
  );
}

export const employeeProfile: FlowDef = {
  id: 'employee-profile',
  title: 'Employee profile, history, contact, terms',
  screens: [
    { id: 'employee-menu', title: 'Employee menu', node: '2363:23876', render: (nav) => <Menu nav={nav} who="employee" /> },
    { id: 'employee-profile', title: 'Employee Profile', node: '2363:28604', render: (nav) => <Profile nav={nav} /> },
    { id: 'employee-profile-error', title: 'Employee Profile Error', node: '2363:36249', render: (nav) => <Profile nav={nav} error /> },
    { id: 'employee-photo-change', title: 'Message Photo Change', node: '2363:49663', render: (nav) => <Profile nav={nav} sheet="edit" /> },
    { id: 'employee-photo-confirm', title: 'Message Photo Change Confirm', node: '2363:49678', render: (nav) => <Profile nav={nav} sheet="confirm" /> },
    { id: 'employee-info', title: 'Employee Profile Information', node: '2363:31682', render: (nav) => <Info nav={nav} /> },
    {
      id: 'employee-phone-change', title: 'Phone number change Empl', node: '2363:25145',
      render: (nav) => (
        <Page nav={nav} title="Phone number" bottom={<BottomBar align="end"><Button variant="contained" onClick={nav.back}>Modify</Button></BottomBar>}>
          <h2 className="subtitle-1 asp-accent proto-page__h">Check your phone number</h2>
          <PhoneNumberFields />
        </Page>
      ),
    },
    { id: 'employee-history', title: 'History Empl', node: '2363:43798', render: (nav) => <History nav={nav} /> },
    { id: 'employee-history-open', title: 'History Empl Open', node: '2363:46796', render: (nav) => <History nav={nav} openFirst /> },
    { id: 'employee-notifications', title: 'History Empl Notifications', node: '2363:44546', render: (nav) => <Notifications nav={nav} /> },
    { id: 'employee-contact-us', title: 'Contact us Empl', node: '2363:33255', render: (nav) => <ContactUs nav={nav} /> },
    { id: 'employee-terms', title: 'Terms and conditions Empl', node: '2363:35504', render: (nav) => <Page nav={nav} title="Terms and conditions"><p className="body-1 proto-terms">{TERMS}</p></Page> },
  ],
};
