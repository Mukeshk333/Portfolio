import { useEffect, useRef } from 'react';
import asset from '../lib/asset.js';
import { oceanStart, oceanStop } from '../lib/ocean.js';

// Real sea-video background (Pexels, free license) with the procedural
// 3D-wave canvas taking over automatically if the video cannot load.
export default function OceanBackground(){
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const shadeRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current, canvas = canvasRef.current, shade = shadeRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let won = false, dead = false;

    function killVideo(){
      if (dead || won) return;
      dead = true;
      if (shade) shade.remove();
      if (vid) vid.remove();
      oceanStart(canvas);
    }

    if (!vid){ oceanStart(canvas); return () => oceanStop(); }

    vid.addEventListener('error', killVideo);
    vid.querySelectorAll('source').forEach(s => s.addEventListener('error', killVideo));
    vid.addEventListener('playing', () => { won = true; oceanStop(); }, { once: true });

    if (reduced){ vid.removeAttribute('autoplay'); vid.pause(); }

    const t = setTimeout(() => {
      if (!won && !dead && vid.paused && vid.currentTime === 0) killVideo();
    }, 6000);

    const onVis = () => {
      if (won || dead || reduced) return;
      if (document.hidden) vid.pause();
      else vid.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      clearTimeout(t);
      document.removeEventListener('visibilitychange', onVis);
      oceanStop();
    };
  }, []);

  return (
    <>
      <canvas id="ocean" ref={canvasRef} aria-hidden="true"></canvas>
      <video ref={videoRef} className="sea-video" id="seaVideo" autoPlay muted loop playsInline
             preload="metadata" poster={asset('media/sea-waves-poster.jpg')} aria-hidden="true">
        <source src={asset('media/sea-waves.mp4')} type="video/mp4" />
      </video>
      <div className="sea-shade" ref={shadeRef} aria-hidden="true"></div>
      <div className="ambient" aria-hidden="true"></div>
    </>
  );
}
