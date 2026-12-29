import { useEffect, useState } from 'react';

// typewriter for the hero role line
export function useTyping(roles){
  const [txt, setTxt] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      setTxt('> ' + roles[0]); return;
    }
    let r = 0, c = 0, del = false, t;
    (function tick(){
      const w = roles[r];
      c += del ? -1 : 1;
      setTxt('> ' + w.slice(0, c));
      let wait = del ? 40 : 85;
      if (!del && c === w.length){ wait = 1600; del = true; }
      else if (del && c === 0){ del = false; r = (r + 1) % roles.length; wait = 350; }
      t = setTimeout(tick, wait);
    })();
    return () => clearTimeout(t);
  }, []);
  return txt;
}

// parse #/project|internship|leadership/<slug> into {kind,item} or null
export function parseHash(DATA){
  const m = location.hash.match(/^#\/(project|internship|leadership)\/(.+)$/);
  if (!m) return null;
  const kind = m[1], slug = m[2];
  const list = kind === 'project' ? DATA.projects
             : kind === 'internship' ? DATA.experience
             : DATA.leadership;
  const item = list.find(x => x._slug === slug);
  return item ? { kind, item } : null;
}

export function backHashFor(kind){
  if (kind === 'internship') return '#experience';
  if (kind === 'leadership') return '#leadership';
  return '#projects';
}
