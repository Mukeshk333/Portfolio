// Sections 01–03: static JSX — edit directly here.

export function About(){
  return (
    <section id="about">
      <div className="wrap">
        <div className="kicker reveal">01 · Objective</div>
        <h2 className="reveal">Where I'm headed</h2>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>Aspiring <strong>cybersecurity professional</strong> with hands-on experience in <strong>Security Operations, log monitoring, vulnerability assessment, incident analysis, network security</strong> and <strong>web application security</strong>.</p>
            <p>Working knowledge of <strong>SIEM concepts, security event analysis, threat detection, incident response, network traffic analysis</strong> and <strong>vulnerability identification</strong> — built through internships at Redynox Cybersecurity Solutions and Training Trains, and applied in my own labs.</p>
            <div className="interests">
              <h3>AREAS OF INTEREST</h3>
              <div className="chips">
                <span className="chip">Security Operation Centre (SOC)</span>
                <span className="chip">Threat Detection &amp; Incident Response</span>
              </div>
            </div>
          </div>
          <div className="facts glass reveal">
            <h3>QUICK FACTS</h3>
            <div className="fact"><span>Degree</span><b>B.E. CSE (Cyber Security)</b></div>
            <div className="fact"><span>College</span><b>Dr. MCET, Pollachi</b></div>
            <div className="fact"><span>Graduating</span><b>2027</b></div>
            <div className="fact"><span>Based in</span><b>Kanyakumari, Tamil Nadu</b></div>
            <div className="fact"><span>Phone</span><b>+91 94879 12199</b></div>
            <div className="fact"><span>Availability</span><b>Open · internships &amp; entry roles</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills(){
  return (
    <section id="skills">
      <div className="wrap">
        <div className="kicker reveal">02 · Skills</div>
        <h2 className="reveal">Toolbelt</h2>
        <p className="sub reveal">Grouped the way I use them — straight from my resume.</p>
        <div className="skill-groups">
          <div className="skill-group glass reveal">
            <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ec4b6" strokeWidth="1.8"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13 4l-3 16"/></svg>Languages &amp; Scripting</h3>
            <div className="chips">
              <span className="chip">Java</span><span className="chip">Python</span><span className="chip">SQL</span>
            </div>
          </div>
          <div className="skill-group glass reveal">
            <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h4M7 13h7M7 21h10"/></svg>Security Operations &amp; Monitoring</h3>
            <div className="chips">
              <span className="chip">Security Monitoring</span><span className="chip">Log Analysis</span>
              <span className="chip">Alert Analysis &amp; Triage</span><span className="chip">Threat Detection</span>
              <span className="chip">Incident Response Fundamentals</span>
            </div>
          </div>
          <div className="skill-group glass reveal">
            <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ec4b6" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>Systems &amp; Networking</h3>
            <div className="chips">
              <span className="chip">Windows</span><span className="chip">Linux</span><span className="chip">TCP/IP Fundamentals</span>
              <span className="chip">Network Traffic Analysis</span>
            </div>
          </div>
          <div className="skill-group glass reveal">
            <h3><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8"><path d="M14.7 6.3a5 5 0 00-6.4 6.4L3 18v3h3l5.3-5.3a5 5 0 006.4-6.4L14 12l-2-2 2.7-3.7z"/></svg>Security Tools</h3>
            <div className="chips">
              <span className="chip">Splunk</span><span className="chip">Wazuh</span><span className="chip">Burp Suite</span>
              <span className="chip">Wireshark</span><span className="chip">Nmap</span><span className="chip">Windows Event Viewer</span>
            </div>
          </div>
        </div>
        <div className="softstrip glass reveal">
          <b>Soft skills:</b>
          <span className="chip">Technical Report Writing</span><span className="sep">·</span>
          <span className="chip">Clear &amp; Professional Communication</span><span className="sep">·</span>
          <span className="chip">Problem-Solving</span><span className="sep">·</span>
          <span className="chip">Time Management</span>
        </div>
      </div>
    </section>
  );
}

export function Education(){
  return (
    <section id="education">
      <div className="wrap">
        <div className="kicker reveal">03 · Education</div>
        <h2 className="reveal">Academic foundation</h2>
        <p className="sub reveal"></p>
        <div className="edu-list">
          <div className="edu glass reveal">
            <div className="edu-logo"><img src="/media/mcet-logo.jpg" alt="Dr. Mahalingam College of Engineering and Technology logo" /></div>
            <div className="edu-info">
              <div className="when">2023 — 2027</div>
              <h3>B.E. Computer Science &amp; Engineering (Cyber Security)</h3>
              <div className="org">Dr. Mahalingam College of Engineering and Technology, Pollachi</div>
            </div>
            <div className="edu-score"><b>8.67 / 10</b><span>CGPA</span></div>
          </div>
          <div className="edu glass reveal">
            <div className="edu-logo placeholder">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4fd1c9" strokeWidth="1.6"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>
            </div>
            <div className="edu-info">
              <div className="when">2023</div>
              <h3>Higher Secondary Certificate (HSC)</h3>
              <div className="org">Pearl Matriculation Higher Secondary School, Kanyakumari</div>
            </div>
            <div className="edu-score"><b>90.66%</b><span>Score</span></div>
          </div>
          <div className="edu glass reveal">
            <div className="edu-logo placeholder">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4fd1c9" strokeWidth="1.6"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>
            </div>
            <div className="edu-info">
              <div className="when">2021</div>
              <h3>Secondary School Leaving Certificate (SSLC)</h3>
              <div className="org">Pearl Matriculation Higher Secondary School, Kanyakumari</div>
            </div>
            <div className="edu-score"><b>—</b><span>Completed</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
