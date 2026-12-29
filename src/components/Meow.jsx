import { useEffect, useRef, useState } from 'react';
import { sbMatch } from '../lib/knowledge.js';

// MEOW — the sandbox cat bot, in a draggable terminal window.
// Brain lives in src/lib/knowledge.js (SB_KB).
const CHIPS = ['🐱 meow', 'About Mukesh', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact', 'Resume'];

function sbEsc(s){
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default function Meow({ open, onClose }){
  const [msgs, setMsgs] = useState([]);        // {t:'sys'|'user'|'bot'|'typing', html}
  const [value, setValue] = useState('');
  const booted = useRef(false);
  const hist = useRef([]), histIdx = useRef(0);
  const outRef = useRef(null), inputRef = useRef(null);
  const winRef = useRef(null), barRef = useRef(null), closeRef = useRef(null);

  // boot / resume lines on open
  useEffect(() => {
    if (!open) return;
    if (!booted.current){
      setMsgs(m => [...m,
        { t: 'sys', html: '<span class="t">sandbox v3.0 — Meow the sandbox cat 🐱</span> · <span class="f">fed with Mukesh\'s portfolio, resume & LinkedIn</span>' },
        { t: 'sys', html: '<span class="f">loading profile…</span> <span class="g">ok</span>' },
        { t: 'sys', html: 'Ask me anything — try <b>skills</b>, <b>projects</b>, <b>sankalx</b>, <b>ctf</b>, <b>certifications</b>, <b>contact</b> · Esc to close' },
        { t: 'sys', html: '&nbsp;' }
      ]);
      booted.current = true;
    } else {
      setMsgs(m => [...m, { t: 'sys', html: '<span class="f">session resumed — meow! ask me anything about Mukesh</span>' }]);
    }
    const t = setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 30);
    return () => clearTimeout(t);
  }, [open]);

  // auto-scroll
  useEffect(() => {
    if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight;
  }, [msgs, open]);

  // drag by title bar
  useEffect(() => {
    const bar = barRef.current, win = winRef.current, closeBtn = closeRef.current;
    if (!bar || !win) return;
    let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
    function down(ev){
      if (ev.target === closeBtn || (closeBtn && closeBtn.contains(ev.target))) return;
      drag = true; sx = ev.clientX; sy = ev.clientY;
      const r = win.getBoundingClientRect();
      ox = r.left; oy = r.top;
      try { bar.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault();
    }
    function move(ev){
      if (!drag) return;
      win.style.position = 'fixed';
      win.style.margin = '0';
      win.style.left = Math.max(0, Math.min(window.innerWidth - 80, ox + ev.clientX - sx)) + 'px';
      win.style.top  = Math.max(0, Math.min(window.innerHeight - 60, oy + ev.clientY - sy)) + 'px';
    }
    function up(){ drag = false; }
    bar.addEventListener('pointerdown', down);
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
    bar.addEventListener('pointercancel', up);
    return () => {
      bar.removeEventListener('pointerdown', down);
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
      bar.removeEventListener('pointercancel', up);
    };
  }, [open]);

  function think(answerForLow){
    setMsgs(m => [...m, { t: 'typing', html: '' }]);
    setTimeout(() => {
      setMsgs(m => {
        const withoutTyping = m.filter(x => x.t !== 'typing');
        return [...withoutTyping, { t: 'bot', html: sbMatch(answerForLow) }];
      });
    }, 420 + Math.random() * 380);
  }

  function submit(){
    const raw = value.trim();
    setValue('');
    if (!raw) return;
    setMsgs(m => [...m, { t: 'user', html: sbEsc(raw) }]);
    hist.current.push(raw); histIdx.current = hist.current.length;
    const low = raw.toLowerCase();
    if (low === 'clear'){ setMsgs([]); return; }
    if (low === 'exit' || low === 'quit' || low === 'close'){
      setMsgs(m => [...m, { t: 'sys', html: '<span class="f">closing sandbox…</span>' }]);
      setTimeout(onClose, 320);
      return;
    }
    think(low);
  }

  function onKey(ev){
    if (ev.key === 'Enter') submit();
    else if (ev.key === 'ArrowUp'){
      if (hist.current.length){
        histIdx.current = Math.max(0, histIdx.current - 1);
        setValue(hist.current[histIdx.current] || '');
      }
      ev.preventDefault();
    } else if (ev.key === 'ArrowDown'){
      histIdx.current = Math.min(hist.current.length, histIdx.current + 1);
      setValue(hist.current[histIdx.current] || '');
      ev.preventDefault();
    }
  }

  // clicking an internal hash link inside the chat closes the window (nav continues behind)
  function onOutClick(ev){
    const a = ev.target.closest && ev.target.closest('a');
    if (a && a.getAttribute('href') && a.getAttribute('href').startsWith('#')) onClose();
  }

  if (!open) return null;

  return (
    <div className="term-overlay open" onClick={ev => { if (ev.target === ev.currentTarget) onClose(); }}>
      <div className="sandbox" ref={winRef} role="dialog" aria-modal="true" aria-label="Sandbox terminal">
        <div className="sb-bar" ref={barRef}>
          <span className="tl" style={{ background: '#ff5f57' }}></span>
          <span className="tl" style={{ background: '#febc2e' }}></span>
          <span className="tl" style={{ background: '#28c840' }}></span>
          <span className="name">meow@portfolio: ~/sandbox — cat assistant</span>
          <button className="sb-x" ref={closeRef} type="button" title="Close terminal" onClick={onClose}>✕ close</button>
        </div>
        <div className="sb-out" ref={outRef} onClick={onOutClick}>
          {msgs.map((m, i) => {
            if (m.t === 'bot')
              return <div className="sb-bot" key={i}><span className="sb-face">🐱</span><span dangerouslySetInnerHTML={{ __html: m.html }} /></div>;
            if (m.t === 'typing')
              return <div className="d sb-typing" key={i}><span className="f">Meow is typing<span className="sb-dots">…</span></span></div>;
            return <div className={m.t === 'user' ? '' : 'd'} key={i} dangerouslySetInnerHTML={{ __html: m.html }} />;
          })}
        </div>
        <div className="sb-chips">
          {CHIPS.map(label => (
            <button className="sb-chip" type="button" key={label}
                    onClick={() => { setMsgs(m => [...m, { t: 'user', html: sbEsc(label) }]); think(label.toLowerCase()); }}>
              {label}
            </button>
          ))}
        </div>
        <div className="sb-line">
          <span className="sb-prompt">meow@portfolio:~$</span>
          <input className="sb-input" ref={inputRef} value={value}
                 onChange={e => setValue(e.target.value)} onKeyDown={onKey}
                 autoComplete="off" autoCapitalize="off" spellCheck="false"
                 placeholder="ask me anything about Mukesh… (meow)" />
        </div>
      </div>
    </div>
  );
}
