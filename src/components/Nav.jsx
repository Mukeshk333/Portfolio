import { useState } from 'react';
import asset from '../lib/asset.js';

const LINKS = [
  ['#about', 'Objective'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#leadership', 'Volunteering'],
  ['#contact', 'Contact']
];

export default function Nav({ active, onOpenMeow }){
  const [open, setOpen] = useState(false);
  return (
    <header>
      <nav>
        <a className="motto" href="#top" title="Paulo Coelho — The Alchemist">
          "When you want something, all the <b>universe conspires</b> you to achieve it."
        </a>
        <ul className={'nav-links' + (open ? ' open' : '')}>
          {LINKS.map(([href, label]) => (
            <li key={href}><a href={href} className={active === href.slice(1) ? 'active' : ''}>{label}</a></li>
          ))}
          <li>
            <button className="term-btn" id="termBtn" type="button" title="Open Meow — the sandbox cat"
                    onClick={onOpenMeow}><span className="tb">&gt;_</span> meow</button>
          </li>
          <li>
            <a className="nav-cta" href={asset('media/Mukesh_K_Resume.pdf')} download>Resume
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>
            </a>
          </li>
        </ul>
        <button className="burger" aria-label="Toggle menu" onClick={() => setOpen(o => !o)}>☰</button>
      </nav>
    </header>
  );
}
