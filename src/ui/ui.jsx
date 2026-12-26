import Link from "./Link";
import { Icon } from "./Icon";
import BrandBar from "./BrandBar";
import logo from "../assets/logo3.png";
import { createElement } from "react";
import { ClareWindow, DymphnaWindow, FrancisWindow, JoanWindow, MaximilianWindow, RitaWindow } from "./art/StoriesArt";

/* <Btn to="/home" kind="gold" icon="pen">Text</Btn>   kinds: green (default), gold, soft, white, deep, red */
export function Btn({ to, href, kind = "", mid, icon, className = "", children, ...rest }) {
  const cls = `btn ${kind} ${mid ? "mid" : ""} ${className}`;
  const inside = <>{icon && <Icon name={icon} size={20} />}{children}</>;
  if (to) return <Link to={to} className={cls} {...rest}>{inside}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inside}</a>;
  return <button type="button" className={cls} {...rest}>{inside}</button>;
}

export function Round({ to, icon, label, kind = "", children, ...rest }) {
  const inside = children || <Icon name={icon} />;
  return to
    ? <Link to={to} className={`round ${kind}`} aria-label={label} {...rest}>{inside}</Link>
    : <button type="button" className={`round ${kind}`} aria-label={label} {...rest}>{inside}</button>;
}

// Inner pages: back, the logo in the middle, home. The title sits below.
export function Head({ title, back, onBack, backLabel = "Back", right, card, bare }) {
  return (
    <>
      <header className="plain-head">
        <Round to={back} onClick={onBack} icon="back" label={backLabel} />
        <div className="brand-mid">
          <img src={logo} alt="" />
          <span>
            <span className="brand-name">Hope &amp; Heaven</span>
            <span className="brand-by">BY ASHER</span>
          </span>
        </div>
        {right || <Round to="/home" icon="home" label="Home" />}
      </header>
      {!bare && title !== "Hope & Heaven" && (
        <div className="tab-card head-card">
          <h1 className="title">{title}</h1>
          {card && <p>{card}</p>}
        </div>
      )}
    </>
  );
}

// Tab pages: brand with bell and settings, then one green card holding the
// title and anything else: tabs = [{ to, label, on }], or children.
export function Band({ title, text, tabs, children }) {
  return (
    <>
      <BrandBar plain />
      <header className="tab-card">
        <h1 className="title">{title}</h1>
        <p>{text}</p>
        {tabs && (
          <nav className="tabs card-tabs" aria-label={title}>
            {tabs.map((t) => <Link key={t.to} to={t.to} aria-current={t.on ? "page" : undefined}>{t.label}</Link>)}
          </nav>
        )}
        {children}
      </header>
    </>
  );
}

export const Card = ({ kind = "", className = "", children, ...rest }) => <div className={`card ${kind} ${className}`} {...rest}>{children}</div>;
export const Tag = ({ kind = "", children }) => <span className={`tag ${kind}`}>{children}</span>;
export const Badge = ({ icon, letter, kind = "" }) => <span className={`badge ${kind} ${letter ? "letter" : ""}`} aria-hidden="true">{letter || <Icon name={icon} size={22} />}</span>;
export const Bars = ({ total, done, dark }) => <div className={`bars ${dark ? "on-dark" : ""}`} aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i < done ? "on" : ""} />)}</div>;

/* items = [{ icon, label, value, to | href | onClick }] */
export function Rows({ items }) {
  return (
    <div className="rows">
      {items.map((r) => {
        const inside = (
          <>
            {r.icon && <span className="row-icon"><Icon name={r.icon} size={19} /></span>}
            <span className="label">{r.label}</span>
            {r.value !== undefined && <span className="value">{r.value}</span>}
            <Icon name="chev" size={18} />
          </>
        );
        if (r.to) return <Link key={r.label} className="row" to={r.to}>{inside}</Link>;
        if (r.href) return <a key={r.label} className="row" href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{inside}</a>;
        return <button key={r.label} type="button" className="row" onClick={r.onClick}>{inside}</button>;
      })}
    </div>
  );
}

export function Toggle({ on, onChange, label, note }) {
  return (
    <button type="button" className="row" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span className="label">{label}{note && <><br /><span className="value">{note}</span></>}</span>
      <span className="switch" />
    </button>
  );
}

/* A saint's drawing. size: Portrait (arch), Wide (card), Hero (top of a story) */
const SAINT_DRAWINGS = {
  Dymphna: DymphnaWindow,
  Rita: RitaWindow,
  Francis: FrancisWindow,
  Joan: JoanWindow,
  Clare: ClareWindow,
  Kolbe: MaximilianWindow,
};

// `size` "Wide" and "Hero" are landscape spaces, so they show a tighter part.
export function SaintArt({ saint, size = "Portrait" }) {
  return createElement(SAINT_DRAWINGS[saint.art], size === "Portrait" ? {} : { viewBox: "0 40 300 260" });
}

/* A heart that fills when something is saved. */
export function Heart({ on, label, kind = "clear", ...rest }) {
  return (
    <Round label={label} kind={`heart ${kind}`} aria-pressed={on} {...rest}>
      <Icon name="save" fill={on ? "currentColor" : "none"} />
    </Round>
  );
}

export const Failed = ({ text, onRetry }) => (
  <Card className="stack center">
    <p className="muted" role="alert">{text}</p>
    {onRetry && <Btn mid onClick={onRetry}>Try again</Btn>}
  </Card>
);
export const Loading = () => <p className="muted center" role="status">Loading…</p>;

/* Loading, error, empty and "Load more" around a paged list (usePagedPrayers). */
export function Paged({ list, empty, render }) {
  if (list.loading) return <Loading />;
  if (list.error) return <Failed text={list.error} onRetry={list.retry} />;
  return (
    <div className="stack">
      {list.newCount > 0 && <button type="button" className="chip" style={{ alignSelf: "center" }} onClick={list.showNew}>Show {list.newCount} new</button>}
      {!list.items.length && !list.hasMore && <p className="text muted center">{empty}</p>}
      {list.items.map(render)}
      {list.moreError && <p className="error center" role="alert">{list.moreError}</p>}
      {list.hasMore && <Btn kind="soft" mid disabled={list.loadingMore} onClick={list.loadMore}>{list.loadingMore ? "Loading…" : "Load more"}</Btn>}
    </div>
  );
}
