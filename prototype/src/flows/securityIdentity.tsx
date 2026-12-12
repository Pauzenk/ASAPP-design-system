import React from 'react';
import { Button, Icon, TextField } from '../../../src';
import { FlowDef, Nav, BottomBar, PhoneNumberFields, Page, Splash } from '../kit';

const save = (nav: Nav, label = 'Save changes', to?: string) => (
  <BottomBar align="end"><Button variant="contained" onClick={to ? () => nav.go(to) : nav.back}>{label}</Button></BottomBar>
);

/** Pick an image file and hand back a local URL. */
function pickImage(done: (src: string) => void) {
  const i = document.createElement('input');
  i.type = 'file'; i.accept = 'image/*';
  i.onchange = () => { const f = i.files?.[0]; if (f) done(URL.createObjectURL(f)); };
  i.click();
}

/** Photo tiles: a picture where there is one, otherwise the dashed upload tile. */
function Tiles({ photos, onAdd }: { photos: (string | null)[]; onAdd: (i: number) => void }) {
  return (
    <div className="asp-photos proto-slots-edit">
      {photos.map((src, i) => src ? <img key={i} src={src} alt="" />
        : <button key={i} type="button" className="asp-photos__add" aria-label="Add photo" onClick={() => onAdd(i)}><Icon name="add-photo" /></button>)}
    </div>
  );
}

const ADDRESSES = ['Royal Mail, Mount Pleasant Mail Center', '533 Yardley Green Road', '535 Yardley Green Road', '537 Yardley Green Road'];

/** Figma "Your information change Security" → "Post Code Security" → "Post Code list Security" → "Your information UK Done". */
function Info({ nav, done, sheet: initial }: { nav: Nav; done?: boolean; sheet?: boolean }) {
  const [address, setAddress] = React.useState(done ? ADDRESSES[0] : '');
  const [sheet, setSheet] = React.useState(!!initial);
  const [post, setPost] = React.useState('');
  return (
    <Page nav={nav} title="Your Information" bottom={save(nav)}>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your Information</h2>
      <div className="proto-form">
        <div className="proto-two"><TextField variant="outlined" label="Your First Name" defaultValue="John" /><TextField variant="outlined" label="Your Surname" defaultValue="Wick" /></div>
        <TextField variant="outlined" placeholder="Adresse e-mail" type="email" inputMode="email" />
      </div>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your address:</h2>
      <div className="proto-form">
        {address ? (
          <>
            <div className="proto-two">
              <button type="button" className="proto-picker" onClick={() => setSheet(true)}><TextField variant="outlined" label="Post code" value="B338TH" /></button>
              <TextField variant="outlined" label="City" defaultValue="London" />
            </div>
            <TextField variant="outlined" label="Address" value={address} onChange={setAddress} className="proto-strong" />
          </>
        ) : (
          <button type="button" className="proto-picker" onClick={() => setSheet(true)}>
            <TextField variant="outlined" placeholder="UK Postcode" value="" trailing={<span className="asp-muted" aria-hidden="true"><Icon name="expand-more" /></span>} />
          </button>
        )}
      </div>
      {address ? null : (
        <div className="body-2 proto-secinfo">
          <p>Your account is up and running.<br />You can receive Security calls Asapp and send alerts to the community in your area.</p>
          <p>Your rate as a self employed officer is <b className="asp-accent">£30ph</b></p>
        </div>
      )}
      {sheet ? (
        <div className="proto-sheet" role="dialog" aria-modal="true" aria-label="Post code">
          <div className="proto-sheet__scrim" onClick={() => setSheet(false)} />
          <div className="proto-sheet__card is-tall">
            <span className="proto-sheet__handle" aria-hidden="true" />
            <TextField variant="outlined" label="Post code" value={post} onChange={(v) => setPost(v.toUpperCase())} autoFocus trailing={<Icon name="search" />} />
            <ul className="proto-options is-address" role="listbox">
              {post.replace(/\s/g, '').length >= 5 ? ADDRESSES.map((a) => (
                <li key={a}><button type="button" role="option" aria-selected={address === a} onClick={() => { setAddress(a); setSheet(false); }}>
                  <b className="subtitle-1">{a}</b><span className="body-2 asp-muted">London, B33 8TH</span></button></li>
              )) : <li className="body-2 asp-muted proto-options__hint">Type a full postcode to see the addresses.</li>}
            </ul>
          </div>
        </div>
      ) : null}
    </Page>
  );
}

/** Figma "Your SIA Information Security" (+ "Not valid", + "Full"). */
function Sia({ nav, state }: { nav: Nav; state: 'empty' | 'invalid' | 'full' }) {
  const [num, setNum] = React.useState(state === 'empty' ? '' : '124278214466000248');
  const [badge, setBadge] = React.useState<string | null>(state === 'full' ? 'img/sia-badge.jpg' : null);
  const [error, setError] = React.useState(state === 'invalid' ? 'SIA number is not valid' : '');
  const verify = () => {
    if (!/^\d{16,18}$/.test(num.replace(/\s/g, ''))) { setError('SIA number is not valid'); return; }
    if (!badge) { setError('Add a photo of your SIA badge'); return; }
    nav.go('security-thanks');
  };
  return (
    <Page nav={nav} title="SIA Information" bottom={<BottomBar align="end"><Button variant="contained" onClick={verify}>Verify my SIA</Button></BottomBar>}>
      <h2 className="subtitle-1 asp-accent proto-page__h">SIA number</h2>
      <div className="proto-form">
        <div className="proto-two"><TextField variant="outlined" label="Your First Name" defaultValue="John" /><TextField variant="outlined" label="Your Surname" defaultValue="Wick" /></div>
        <TextField variant="outlined" label={num ? 'SIA number' : undefined} placeholder="SIA number" value={num} inputMode="numeric"
          onChange={(v) => { setNum(v); setError(''); }} error={error || undefined} />
      </div>
      <h2 className="subtitle-1 asp-accent proto-page__h">Your SIA badge photo:</h2>
      <Tiles photos={[badge]} onAdd={() => pickImage((s) => { setBadge(s); setError(''); })} />
      <p className="body-2 proto-siainfo">You need a valid SIA license to provide security services. For more information, visit <a href="https://www.gov.uk/guidance/apply-for-an-sia-licence" target="_blank" rel="noreferrer">https://www.gov.uk/guidance/apply-for-an-sia-licence</a></p>
    </Page>
  );
}

/** Figma "ID Security" (+ "UK postecode" with both sides uploaded). Tiles open the camera. */
function IdCard({ nav, done }: { nav: Nav; done?: boolean }) {
  return (
    <Page nav={nav} title="ID card" bottom={save(nav, 'Save changes', 'security-thanks')}>
      <h2 className="subtitle-1 asp-accent proto-page__h">Passport or UK driving licence</h2>
      <p className="body-2">Your identity must match the details of your SIA licence</p>
      <Tiles photos={done ? ['img/id-front.jpg', 'img/id-back.jpg'] : [null, null]} onAdd={() => nav.go('security-id-camera')} />
    </Page>
  );
}

/** Figma "Photo camera Security Identity": the phone camera framing the document. */
function Camera({ nav }: { nav: Nav }) {
  return (
    <div className="proto-camera">
      <div className="proto-camera__top" aria-hidden="true"><Icon name="close" /></div>
      <p className="body-2">Take a picture of your passport / UK driving license<br />or choose from your gallery.</p>
      <div className="proto-camera__frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="proto-camera__modes body-2" aria-hidden="true"><span>Pro</span><span>Vidéo</span><b>Photo</b><span>Portrait</span></div>
      <div className="proto-camera__bar">
        <button type="button" className="proto-camera__gallery" aria-label="Choose from gallery" onClick={() => pickImage(() => nav.go('security-id-done'))} />
        <button type="button" className="proto-camera__shutter" aria-label="Take the picture" onClick={() => nav.go('security-id-done')} />
        <button type="button" className="proto-camera__flip" aria-label="Back" onClick={nav.back}><Icon name="arrow-back" /></button>
      </div>
    </div>
  );
}

export const securityIdentity: FlowDef = {
  id: 'security-identity',
  title: 'Security identity, SIA, payment info',
  screens: [
    { id: 'security-your-info', title: 'Your information change Security', node: '2363:58121', render: (nav) => <Info nav={nav} /> },
    { id: 'security-postcode', title: 'Post Code Security', node: '2363:50844', render: (nav) => <Info nav={nav} sheet /> },
    { id: 'security-your-info-done', title: 'Your information UK Done', node: '2363:58375', render: (nav) => <Info nav={nav} done /> },
    {
      id: 'security-phone-change', title: 'Phone number change Security', node: '2363:58759',
      render: (nav) => (
        <Page nav={nav} title="Phone number" bottom={save(nav, 'Modify')}>
          <h2 className="subtitle-1 asp-accent proto-page__h">Check your phone number</h2>
          <PhoneNumberFields />
        </Page>
      ),
    },
    { id: 'security-sia', title: 'Your SIA Information Security', node: '2363:57376', render: (nav) => <Sia nav={nav} state="empty" /> },
    { id: 'security-sia-invalid', title: 'Not valid SIA Information Security', node: '2363:57619', render: (nav) => <Sia nav={nav} state="invalid" /> },
    { id: 'security-sia-full', title: 'Full SIA Information Security', node: '2363:57862', render: (nav) => <Sia nav={nav} state="full" /> },
    { id: 'security-id', title: 'ID Security', node: '2363:58254', render: (nav) => <IdCard nav={nav} /> },
    { id: 'security-id-camera', title: 'Photo camera Security Identity', node: '2363:57351', render: (nav) => <Camera nav={nav} /> },
    { id: 'security-id-done', title: 'ID Security UK postecode', node: '2363:58511', render: (nav) => <IdCard nav={nav} done /> },
    {
      id: 'security-payment-info', title: 'Payment Info Security', node: '2363:58632',
      render: (nav) => (
        <Page nav={nav} title="Payment Information" bottom={save(nav)}>
          <h2 className="subtitle-1 asp-accent proto-page__h">Bank transfer information</h2>
          <p className="body-2">Payments are made monthly by bank transfer. Name of the bank account holder must match the name on the SIA License.<br />Don’t worry, this information can be filled after your first job.</p>
          <div className="proto-form">
            <TextField variant="outlined" placeholder="Name of account holder" />
            <TextField variant="outlined" placeholder="Branch sort code" inputMode="numeric" />
            <TextField variant="outlined" placeholder="Bank account number" inputMode="numeric" />
          </div>
        </Page>
      ),
    },
    {
      id: 'security-thanks', title: 'Thank you Security', node: '2363:57359',
      render: (nav) => <Splash title="Thank You!" actions={<Button variant="contained" onClick={() => nav.go('security-profile-review')}>Got it!</Button>}>Your documents has been sent. The verification process will take 24 hours.</Splash>,
    },
  ],
};
