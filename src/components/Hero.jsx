import { useTyping } from '../hooks/hooks.js';
import asset from '../lib/asset.js';

export default function Hero({ onOpenMeow }){
  const typed = useTyping(['SOC Analyst', 'Blue-Team Defender', 'Threat Hunter', 'Log Deep-Diver']);
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="status"><span className="dot"></span> ON WATCH · OPEN TO SOC ROLES &amp; INTERNSHIPS</div>
            <div className="whoami">whoami</div>
            <h1><span className="grad">Mukesh&nbsp;K</span></h1>
            <div className="type-line"><span>{typed}</span><span className="cursor">▌</span></div>
            <p className="hero-pitch">
              Final-year Cyber Security engineer <strong style={{ color: 'var(--text)' }}>standing the watch on the blue team</strong> —
              I read the ocean of logs so threats never reach the shore.
            </p>
            <div className="btns">
              <a className="btn btn-primary" href={asset('media/Mukesh_K_Resume.pdf')} download>Download resume
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 4v12M6 12l6 6 6-6M5 21h14"/></svg>
              </a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
            </div>
            {/* EDIT-CONTACT: hero quick links */}
            <div className="chips-row">
              <a className="chip-link" href="mailto:mukeshkumar7880011@gmail.com">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                mukeshkumar7880011@gmail.com
              </a>
              <a className="chip-link" href="tel:+919487912199">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-3 2a13 13 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"/></svg>
                +91 94879 12199
              </a>
              <a className="chip-link" href="https://www.linkedin.com/in/mukeshk333/" target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5a2 2 0 014 0v5"/></svg>
                in/mukeshk333
              </a>
              <a className="chip-link" href="https://github.com/mukesh333" target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-4 1.3-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V19"/></svg>
                GitHub
              </a>
              <a className="chip-link" href="https://tryhackme.com/p/mukeshkumar78800" target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6l8-3z"/></svg>
                TryHackMe
              </a>
              <button className="chip-link" id="heroTermBtn" type="button" title="Open Meow — the sandbox cat" onClick={onOpenMeow}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>
                &gt;_ meow
              </button>
            </div>
          </div>

          {/* Photo: media/mukesh-chill.jpg — replace the file to update */}
          <div className="photo-card reveal">
            <div className="photo-ring">
              <img src={asset('media/mukesh-chill.jpg')} alt="Mukesh K — casual photo" />
              <span className="photo-status"></span>
            </div>
            <div className="photo-badge">SOC ANALYST · BLUE TEAM</div>
          </div>
        </div>
      </div>
    </section>
  );
}
