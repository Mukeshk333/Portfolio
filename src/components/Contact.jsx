import { useState } from 'react';
import asset from '../lib/asset.js';

// EDIT-FORM: paste your Web3Forms access key below (free at web3forms.com).
// Until then the form falls back to opening the visitor's email app (mailto).
const WEB3FORMS_KEY = 'PASTE-YOUR-WEB3FORMS-KEY';

function fallbackMailto(n, e, m){
  window.location.href = 'mailto:mukeshkumar7880011@gmail.com?subject=' +
    encodeURIComponent('Portfolio contact from ' + n) +
    '&body=' + encodeURIComponent(m + '\n\n— ' + n + ' (' + e + ')');
}

export default function Contact(){
  const [status, setStatus] = useState({ text: '', cls: '' });

  function onSubmit(ev){
    ev.preventDefault();
    const f = ev.target;
    const n = f.fname.value, e = f.femail.value, m = f.fmsg.value;
    if (WEB3FORMS_KEY.indexOf('PASTE') === -1){
      setStatus({ text: 'Sending…', cls: '' });
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Portfolio contact from ' + n,
          from_name: 'Portfolio · Mukesh K',
          name: n, email: e, message: m
        })
      }).then(r => r.json()).then(j => {
        if (j.success){
          setStatus({ text: "✓ Message sent — I'll get back to you soon.", cls: 'ok' });
          f.reset();
        } else fallbackMailto(n, e, m);
      }).catch(() => fallbackMailto(n, e, m));
    } else {
      fallbackMailto(n, e, m);
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="kicker reveal">08 · Contact</div>
        <h2 className="reveal">Open channel</h2>
        <p className="sub reveal">Hiring for a SOC team, have an internship opening, or want to talk security — my inbox is monitored.</p>
        <div className="contact-grid">
          <div className="reveal">
            {/* EDIT-CONTACT: real links */}
            <a className="contact-line glass" href="mailto:mukeshkumar7880011@gmail.com">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              <div><b>Email</b><span>mukeshkumar7880011@gmail.com</span></div>
            </a>
            <a className="contact-line glass" href="tel:+919487912199">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-3 2a13 13 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"/></svg>
              <div><b>Phone</b><span>+91 94879 12199</span></div>
            </a>
            <a className="contact-line glass" href="https://www.linkedin.com/in/mukeshk333/" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5a2 2 0 014 0v5"/></svg>
              <div><b>LinkedIn</b><span>linkedin.com/in/mukeshk333</span></div>
            </a>
            <a className="contact-line glass" href="https://github.com/mukesh333" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 19c-4 1.3-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V19"/></svg>
              <div><b>GitHub</b><span>github.com/mukesh333</span></div>
            </a>
            <a className="contact-line glass" href="https://tryhackme.com/p/mukeshkumar78800" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6l8-3z"/></svg>
              <div><b>TryHackMe</b><span>tryhackme.com/p/mukeshkumar78800</span></div>
            </a>
            <a className="contact-line glass" href={asset('media/Mukesh_K_SOC_Profile.pdf')} download>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19V5a1 1 0 011-1h9l6 6v9a1 1 0 01-1 1H5a1 1 0 01-1-1z"/><path d="M8 12h8M8 16h5"/></svg>
              <div><b>SOC Profile (one-pager)</b><span>Download PDF</span></div>
            </a>
          </div>
          <form className="glass reveal" onSubmit={onSubmit}>
            <div className="frow">
              <div><label htmlFor="fname">Name</label><input id="fname" name="fname" required placeholder="Jane Doe" /></div>
              <div><label htmlFor="femail">Email</label><input id="femail" name="femail" type="email" required placeholder="jane@company.com" /></div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="fmsg">Message</label>
              <textarea id="fmsg" name="fmsg" required placeholder="Tell me about the role or the project…"></textarea>
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Send message</button>
            <p className="form-note" style={{ display: status.text ? 'block' : 'none', color: status.cls === 'ok' ? 'var(--ok)' : 'var(--faint)' }}>{status.text}</p>
            <p className="form-note">Messages go straight to my inbox via Web3Forms. Until the access key is set, this form opens your email app instead.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
