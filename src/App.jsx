import { useEffect, useState } from 'react';
import { DATA } from './data/content.js';
import { parseHash, backHashFor } from './hooks/hooks.js';
import OceanBackground from './components/OceanBackground.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import { About, Skills, Education } from './components/Sections.jsx';
import BoxesSection from './components/BoxesSection.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import DetailPage from './components/DetailPage.jsx';
import Meow from './components/Meow.jsx';

export default function App(){
  const [route, setRoute] = useState(() => parseHash(DATA));
  const [meowOpen, setMeowOpen] = useState(false);
  const [active, setActive] = useState('');

  // hash routing (deep links, back button, Esc)
  useEffect(() => {
    const onHash = () => setRoute(parseHash(DATA));
    window.addEventListener('hashchange', onHash);
    if (/^#\/(project|internship|leadership)\//.test(location.hash)) setRoute(parseHash(DATA));
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // body classes (CSS relies on them) + scroll top on detail open
  useEffect(() => {
    document.body.classList.toggle('proj-open', !!route);
    if (route) window.scrollTo(0, 0);
  }, [route]);
  useEffect(() => {
    document.body.classList.toggle('term-open', meowOpen);
  }, [meowOpen]);

  // Esc: close Meow first, else leave a write-up
  useEffect(() => {
    const onKey = ev => {
      if (ev.key !== 'Escape') return;
      if (meowOpen){ setMeowOpen(false); ev.stopPropagation(); }
      else if (route) location.hash = '#' + backHashFor(route.kind);
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [meowOpen, route]);

  // scroll reveal (covers data-rendered boxes too)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, [route]);

  // active nav highlight
  useEffect(() => {
    if (route) return;
    const onScroll = () => {
      let cur = '';
      document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  const go = path => { location.hash = '#' + path; };

  return (
    <>
      <OceanBackground />
      <Nav active={active} onOpenMeow={() => setMeowOpen(true)} />

      {route
        ? <DetailPage route={route} />
        : (
          <main>
            <Hero onOpenMeow={() => setMeowOpen(true)} />
            <About />
            <Skills />
            <Education />
            <BoxesSection id="experience" kind="internship" items={DATA.experience} go={go}
                          kicker="04 · Experience &amp; Internships"
                          title="Where I've trained and worked"
                          sub="Each box opens into a full write-up — click one." />
            <BoxesSection id="projects" kind="project" items={DATA.projects} go={go}
                          kicker="05 · Projects &amp; Labs"
                          title="Things I've built"
                          sub="Each box opens into a full write-up — click one." />
            <Certifications />
            <BoxesSection id="leadership" kind="leadership" items={DATA.leadership} go={go}
                          kicker="07 · Volunteering"
                          title="Beyond the classroom"
                          sub="Roles where I organized, coordinated and represented — click a box for the story." />
            <Contact />
          </main>
        )}

      <Footer />
      <Meow open={meowOpen} onClose={() => setMeowOpen(false)} />
    </>
  );
}
