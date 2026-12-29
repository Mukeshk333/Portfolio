import { ICONS } from '../data/content.js';

// Box → detail-page pattern: each card opens its hash-routed write-up.
function Box({ item, kind, index, go }){
  const icon = ICONS[item.icon] || (kind === 'project' ? ICONS.doc : kind === 'internship' ? ICONS.shield : ICONS.globe);
  const open = () => go('/' + kind + '/' + item._slug);
  return (
    <div className="proj glass reveal" role="button" tabIndex={0}
         aria-label={'Open write-up: ' + (item.title || item.role)}
         onClick={open}
         onKeyDown={ev => { if (ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); open(); } }}>
      <div className="proj-top">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
             dangerouslySetInnerHTML={{ __html: icon }} />
        {item.wip
          ? <span className="wip-pill">IN DEVELOPMENT</span>
          : <span className="mono" style={{ fontSize: '.72rem', color: 'var(--faint)' }}>{('0' + (index + 1)).slice(-2)}</span>}
      </div>
      <h3>{item.title || item.role}</h3>
      <p className="tagline">{(kind === 'project' ? '' : item.org + ' — ') + (item.tagline && kind === 'project' ? item.tagline : item.when)}</p>
      <span className="open-hint">
        {item.wip ? 'read the roadmap ' : 'open write-up '}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </span>
    </div>
  );
}

export default function BoxesSection({ id, kicker, title, sub, items, kind, go }){
  return (
    <section id={id}>
      <div className="wrap">
        <div className="kicker reveal">{kicker}</div>
        <h2 className="reveal">{title}</h2>
        <p className="sub reveal">{sub}</p>
        <div className="proj-grid">
          {items.map((e, i) => <Box key={e._slug} item={e} kind={kind} index={i} go={go} />)}
        </div>
      </div>
    </section>
  );
}
