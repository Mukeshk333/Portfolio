import { DATA } from '../data/content.js';

export default function Certifications(){
  const certs = DATA.certifications;
  return (
    <section id="certs">
      <div className="wrap">
        <div className="kicker reveal">06 · Certifications</div>
        <h2 className="reveal">Verified &amp; upcoming</h2>
        <p className="sub reveal">Loaded from the DATA-BOX — add certs as you earn them.</p>
        <div className="cert-grid">
          {certs.length === 0 ? (
            <div className="empty-state glass reveal">
              <span className="mono">$ ls certs/</span><br /><br />
              No certifications listed yet — currently building hands-on skills through the
              Redynox &amp; Training Trains programs. Certifications will appear here as they are earned.
            </div>
          ) : certs.map((c, i) => (
            <div className="cert glass reveal" key={i}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                   stroke={c.state === 'earned' ? '#34d399' : '#fbbf24'} strokeWidth="1.8">
                <circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2.5L16 21l-1-7.5"/>
              </svg>
              <div><b>{c.name}</b><span>{c.issuer}</span></div>
              <span className={'state ' + (c.state === 'earned' ? 'earned' : 'progress')}>
                {c.state === 'earned' ? 'EARNED' : 'IN PROGRESS'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
