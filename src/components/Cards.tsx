import React from 'react';
import { Icon } from './Icon';
import { Avatar } from './Misc';

function isUrl(v: unknown): v is string {
  return typeof v === 'string' && /^(https?:|data:|\/|\.\/)/.test(v);
}
function avatarNode(avatar: React.ReactNode, name: string, size = 40) {
  if (!avatar) return null;
  if (typeof avatar !== 'string') return avatar;
  return <Avatar shape="square" size={size} name={isUrl(avatar) ? name : avatar} src={isUrl(avatar) ? avatar : undefined} />;
}

/* ---------------------------------------------------------------- Text tiles */

export interface TextTileProps {
  /** Headline size: h4 (34), h5 (24) or h6 (20, default). Figma "ΩElements/2. Text tiles". */
  size?: 'h4' | 'h5' | 'h6';
  overline?: React.ReactNode;
  title?: React.ReactNode;
  /** Body 2 line under the title (muted grey). */
  body?: React.ReactNode;
  /** Square avatar: URL or node. */
  avatar?: React.ReactNode;
  /** Avatar at the start (default) or the end, as in "Overline + Headline 6 + Avatar". */
  avatarPosition?: 'start' | 'end';
  /** 0 to 5 hearts under a Headline 5, with a caption ("Headline 5 + caption"). */
  rating?: number;
  caption?: React.ReactNode;
  /** Icon or control at the end, e.g. a check. */
  trailing?: React.ReactNode;
}

/** Text block used at the top of cards. Every Figma text tile is one combination of these props. */
export function TextTile({ size = 'h6', overline, title, body, avatar, avatarPosition = 'start', rating, caption, trailing }: TextTileProps) {
  const titleClass = size === 'h4' ? 'headline-4' : size === 'h5' ? 'headline-5' : 'headline-6';
  const av = avatarNode(avatar, String(title || ''));
  return (
    <div className={'asp-tile asp-tile--' + size}>
      {av && avatarPosition === 'start' ? av : null}
      <div className="asp-tile__text">
        {overline ? <div className="overline">{overline}</div> : null}
        {title ? <div className={titleClass}>{title}</div> : null}
        {rating !== undefined || caption ? (
          <div className="asp-tile__rating caption">
            {rating !== undefined ? (
              <span className="asp-hearts" role="img" aria-label={rating + ' out of 5'}>
                {[0, 1, 2, 3, 4].map((i) => <span key={i} className={i < rating ? 'is-on' : ''}><Icon name="favorite" size={10} /></span>)}
              </span>
            ) : null}
            {caption}
          </div>
        ) : null}
        {body ? <div className="body-2 asp-muted">{body}</div> : null}
      </div>
      {av && avatarPosition === 'end' ? av : null}
      {trailing ? <div className="asp-tile__trailing">{trailing}</div> : null}
    </div>
  );
}

export interface SectionTitleProps {
  children: React.ReactNode;
  /** "accent" orange (Figma "Text devider") or "info" periwinkle, as used inside the job card. */
  tone?: 'accent' | 'info';
  /** Drop the side padding when the title sits inside a padded card. */
  inset?: boolean;
}

/** Small coloured section title (Figma "Text devider"). */
export function SectionTitle({ children, tone = 'accent', inset = true }: SectionTitleProps) {
  return <div className={'asp-section-title subtitle-1 is-' + tone + (inset ? '' : ' is-flush')} role="heading" aria-level={3}>{children}</div>;
}

/* ---------------------------------------------------------------- Action tile */

export interface ActionTileProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: string;
  onClick?: () => void;
  disabled?: boolean;
}

/** Dashed call-to-action tile (Figma "Add new team member"). */
export function ActionTile({ title, subtitle, icon = 'person-add', onClick, disabled }: ActionTileProps) {
  return (
    <button type="button" className="asp-action-tile" onClick={onClick} disabled={disabled}>
      <span className="asp-action-tile__text">
        <span className="subtitle-1">{title}</span>
        {subtitle ? <span className="body-2">{subtitle}</span> : null}
      </span>
      <Icon name={icon} />
    </button>
  );
}

/* ---------------------------------------------------------------- Info fields */

export interface InfoFieldProps {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Orange value, used for people (caller, officer). */
  accent?: boolean;
  /** Take the full row in an InfoGrid. */
  wide?: boolean;
}

/** Value over a label (Figma "Two-line / w/ Subtitle 1"), as in the job card's report data. */
export function InfoField({ label, value, accent, wide }: InfoFieldProps) {
  return (
    <div className={'asp-info' + (wide ? ' is-wide' : '')}>
      <div className={'subtitle-1' + (accent ? ' asp-accent' : '')}>{value}</div>
      <div className="body-2 asp-info__label">{label}</div>
    </div>
  );
}

export function InfoGrid({ children }: { children: React.ReactNode }) {
  return <div className="asp-info-grid">{children}</div>;
}

/* ---------------------------------------------------------------- Route card */

export interface RouteCardProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Stop number, shown large with an orange dot ("Arrival in 10 min"). */
  step?: number | string;
  /** Turn icon in a peach disc ("Turn right in 200 m"). Used when step is not set. */
  icon?: string;
}

/** Navigation card floating over the map (Figma "map Card"). */
export function RouteCard({ title, subtitle, step, icon = 'turn-right' }: RouteCardProps) {
  const isStep = step !== undefined;
  return (
    <div className={'asp-route' + (isStep ? ' is-step' : '')}>
      {isStep ? <span className="asp-route__step" aria-label={'Stop ' + step}><i />{step}</span> : <span className="asp-route__icon"><Icon name={icon} size={18} /></span>}
      <div className="asp-route__text">
        <div className="headline-6">{title}</div>
        {subtitle ? <div className="body-2 asp-muted">{subtitle}</div> : null}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Photo strip */

export interface PhotoStripProps {
  photos: string[];
  /** Shows the dashed "add photo" tile at the end. */
  onAdd?: () => void;
}

export function PhotoStrip({ photos, onAdd }: PhotoStripProps) {
  return (
    <div className="asp-photos">
      {photos.map((src, i) => <img key={i} src={src} alt="" />)}
      {onAdd ? <button type="button" className="asp-photos__add" onClick={onAdd} aria-label="Add photo"><Icon name="add-photo" /></button> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- Job card */

export interface JobSection {
  title: React.ReactNode;
  text?: React.ReactNode;
  photos?: string[];
  /** Keep this section when the card is closed (the first section always stays). */
  keepWhenClosed?: boolean;
}

export interface JobCardProps {
  place: React.ReactNode;
  /** Date and time lines under the place. */
  when?: React.ReactNode;
  avatar?: React.ReactNode;
  /** Report data: InfoField elements (wrap them in nothing; the card lays them out in two columns). */
  fields?: React.ReactNode;
  sections?: JobSection[];
  /** Called when the add-photo tile is pressed. */
  onAddPhoto?: () => void;
  /** Footer facts, e.g. walking time, duration, rate. */
  meta?: { icon: string; label: React.ReactNode }[];
  /** Figma "Open=Yes" shows everything; "Open=No" keeps the header, the first section and the footer. */
  open?: boolean;
  onToggle?: () => void;
  /** Icon button at the right of the header, e.g. the (i) that explains evidence. */
  action?: React.ReactNode;
}

/** Completed-job report card (Figma "Profile/Security/Job complited", Open=Yes / Open=No). */
export function JobCard({ place, when, avatar, fields, sections = [], onAddPhoto, meta, open = true, onToggle, action }: JobCardProps) {
  const shown = open ? sections : sections.filter((s, i) => i === 0 || s.keepWhenClosed);
  return (
    <article className={'asp-job' + (open ? ' is-open' : '')}>
      <header className={'asp-job__head' + (onToggle ? ' is-interactive' : '')} onClick={onToggle}
        role={onToggle ? 'button' : undefined} tabIndex={onToggle ? 0 : undefined} aria-expanded={onToggle ? open : undefined}
        onKeyDown={onToggle ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } } : undefined}>
        {avatarNode(avatar, String(place))}
        <div className="asp-job__place">
          <div className="subtitle-1">{place}</div>
          {when ? <div className="body-2 asp-muted">{when}</div> : null}
        </div>
        {action ? <div className="asp-job__action" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>{action}</div> : null}
      </header>
      {open && fields ? <div className="asp-job__fields"><InfoGrid>{fields}</InfoGrid></div> : null}
      {shown.map((s, i) => (
        <section key={i} className="asp-job__section">
          <SectionTitle tone="info" inset={false}>{s.title}</SectionTitle>
          {s.text ? <div className="body-2 asp-job__text">{s.text}</div> : null}
          {s.photos ? <PhotoStrip photos={s.photos} onAdd={onAddPhoto} /> : null}
        </section>
      ))}
      {meta && meta.length ? (
        <footer className="asp-job__meta">
          {meta.map((m, i) => <span key={i} className="body-1"><Icon name={m.icon} />{m.label}</span>)}
        </footer>
      ) : null}
    </article>
  );
}

/* ---------------------------------------------------------------- Profile card */

export interface ProfileCardProps {
  name: React.ReactNode;
  photo?: string;
  /** Licence line, navy (e.g. "SIA N° 488950-2345"). */
  detail?: React.ReactNode;
  /** Muted line under it (e.g. "Expires in 2 years more"). */
  note?: React.ReactNode;
  /** Orange check under the text (Figma "Confirmed=Yes"). */
  confirmed?: boolean;
  /** Blue "!" under the text instead of the check: the account needs something. */
  warning?: boolean;
  /** Blue note above the links (what is missing). */
  message?: React.ReactNode;
  /** With no photo: show the dashed upload tile and call this when it is pressed. */
  onAddPhoto?: () => void;
  /** Rows with an icon and a chevron, e.g. Edit profile. accent marks a row still to fill in. */
  links?: { icon: string; label: React.ReactNode; onClick?: () => void; accent?: boolean }[];
  /** Picture at the bottom. */
  image?: string;
  /** Text button at the foot, e.g. "Log out". */
  footerAction?: React.ReactNode;
  onFooterAction?: () => void;
}

/** Officer profile card with the photo breaking out of the top edge (Figma "Profile", Confirmed=Yes / No). */
export function ProfileCard({ name, photo, detail, note, confirmed, warning, message, onAddPhoto, links = [], image, footerAction, onFooterAction }: ProfileCardProps) {
  return (
    <article className="asp-profile">
      <div className="asp-profile__photo">
        {photo ? <img src={photo} alt="" />
          : onAddPhoto ? <button type="button" className="asp-profile__add" aria-label="Add a photo" onClick={onAddPhoto}><span><Icon name="add-photo" /></span></button>
          : <Avatar shape="square" size={120} name={String(name)} />}
      </div>
      <div className="asp-profile__head">
        <div className="headline-6 asp-accent">{name}</div>
        {detail || note ? (
          <div className="body-2">
            {detail ? <div>{detail}</div> : null}
            {note ? <div className="asp-muted">{note}</div> : null}
          </div>
        ) : null}
        {confirmed ? <span className="asp-profile__ok" aria-label="Confirmed"><Icon name="check-circle-outline" /></span> : null}
        {warning ? <span className="asp-profile__warn" aria-label="Needs attention">!</span> : null}
      </div>
      {message ? <p className="body-2 asp-profile__msg">{message}</p> : null}
      {links.length ? (
        <ul className="asp-profile__links">
          {links.map((l, i) => (
            <li key={i}>
              <button type="button" onClick={l.onClick}>
                <Icon name={l.icon} /><span className={'subtitle-1' + (l.accent ? ' asp-accent' : '')}>{l.label}</span><Icon name="chevron-right" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {image ? <img className="asp-profile__image" src={image} alt="" /> : null}
      {footerAction ? (
        <div className="asp-profile__foot">
          <button type="button" className="asp-btn asp-btn--text button" onClick={onFooterAction}>{footerAction}</button>
        </div>
      ) : null}
    </article>
  );
}
