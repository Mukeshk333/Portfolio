import { buildDetail } from '../lib/detailRenderer.js';
import { backHashFor } from '../hooks/hooks.js';

// Full-page write-up shown for #/project|internship|leadership/<slug>
export default function DetailPage({ route }){
  const { item, kind } = route;
  const d = buildDetail(item, kind);
  return (
    <div className="proj-page">
      <button className="pp-back" type="button" onClick={() => { location.hash = '#' + d.backTo; }}>{d.backLabel}</button>
      <div className="pp-kicker">{d.kicker}</div>
      <h1 dangerouslySetInnerHTML={{ __html: d.titleHTML }} />
      <p className="pp-org">{d.org}</p>
      <div className="pp-meta" dangerouslySetInnerHTML={{ __html: d.meta }} />
      <div className="pp-body" dangerouslySetInnerHTML={{ __html: d.body }} />
    </div>
  );
}

export { backHashFor };
