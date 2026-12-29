// OCEAN 3D FALLBACK — procedural wave grid, runs only when the sea video cannot load.
let stopFn = () => {};

export function oceanStart(canvas){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !canvas) return;
  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;

  let W = 0, H = 0, raf = 0, running = false;
  const COLS = 56, ROWS = 30;
  const CAM = { h: 30, pitch: 0.20, f: 0.9, yaw: 0, yawT: 0, pitchT: 0.20 };
  const SPEED = 1.0;
  const COLORS = { near: [79, 209, 201], mid: [46, 156, 182], far: [14, 60, 96] };

  function size(){
    W = canvas.width  = Math.max(1, window.innerWidth);
    H = canvas.height = Math.max(1, window.innerHeight);
    CAM.f = Math.max(W, H) * 0.62;
  }
  function waveY(x, z, t){
    return 6.5 * Math.sin(x * 0.020 + t * 0.9) * Math.cos(z * 0.016 - t * 0.55)
         + 3.0 * Math.sin(x * 0.043 - t * 1.25)
         + 2.4 * Math.cos(z * 0.030 + t * 0.75)
         + 1.3 * Math.sin((x + z) * 0.011 + t * 0.45);
  }
  function onMove(ev){
    CAM.yawT   = (ev.clientX / W - 0.5) * 0.30;
    CAM.pitchT = 0.14 + (1 - ev.clientY / H) * 0.16;
  }
  if (window.matchMedia('(hover: hover)').matches)
    window.addEventListener('pointermove', onMove, { passive: true });

  function render(t){
    CAM.yaw   += (CAM.yawT   - CAM.yaw)   * 0.035;
    CAM.pitch += (CAM.pitchT - CAM.pitch) * 0.035;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.40, f = CAM.f;
    const cy_ = Math.cos(CAM.yaw), sy_ = Math.sin(CAM.yaw);
    const cp_ = Math.cos(CAM.pitch), sp_ = Math.sin(CAM.pitch);
    const zNear = 60, zFar = 1500;
    let prevRow = null;
    for (let r = 0; r < ROWS; r++){
      const z = zNear * Math.pow(zFar / zNear, r / (ROWS - 1));
      const depth = r / (ROWS - 1);
      const half = z * 0.62 + 40;
      const row = [];
      for (let c = 0; c < COLS; c++){
        const wx = (c / (COLS - 1) - 0.5) * 2 * half;
        const wy = waveY(wx, z, t * SPEED);
        const rx = wx, ry = wy - CAM.h, rz = z;
        const x1 = rx * cy_ + rz * sy_;
        const z1 = -rx * sy_ + rz * cy_;
        const y2 = ry * cp_ - z1 * sp_;
        const z2 = ry * sp_ + z1 * cp_;
        if (z2 <= 1){ row.push(null); continue; }
        row.push([cx + f * x1 / z2, cy - f * y2 / z2]);
      }
      const R = Math.round(COLORS.far[0] + (COLORS.near[0] - COLORS.far[0]) * (1 - depth));
      const G = Math.round(COLORS.far[1] + (COLORS.near[1] - COLORS.far[1]) * (1 - depth));
      const B = Math.round(COLORS.far[2] + (COLORS.near[2] - COLORS.far[2]) * (1 - depth));
      const alpha = 0.55 * (1 - depth) * (1 - depth) + 0.04;
      ctx.strokeStyle = 'rgba(' + R + ',' + G + ',' + B + ',' + alpha.toFixed(3) + ')';
      ctx.lineWidth = Math.max(0.5, 1.5 * (1 - depth));
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < row.length; i++){
        const p = row[i];
        if (!p){ started = false; continue; }
        if (!started){ ctx.moveTo(p[0], p[1]); started = true; }
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
      if (prevRow){
        ctx.strokeStyle = 'rgba(' + R + ',' + G + ',' + B + ',' + (alpha * 0.45).toFixed(3) + ')';
        for (let v = 0; v < COLS; v += 4){
          const a = prevRow[v], b = row[v];
          if (a && b){ ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        }
      }
      prevRow = row;
    }
    const n = 26;
    for (let s = 0; s < n; s++){
      const seed = s * 97.13;
      const px = ((Math.sin(seed) * 0.5 + 0.5) * W + t * (6 + (s % 5))) % W;
      const py = ((Math.cos(seed * 1.7) * 0.5 + 0.5) * H * 0.8 + Math.sin(t * 0.3 + seed) * 14);
      const tw = 0.10 + 0.16 * (Math.sin(t * (0.6 + (s % 4) * 0.2) + seed) * 0.5 + 0.5);
      ctx.beginPath();
      ctx.arc(px, py, 1.3, 0, 6.2832);
      ctx.fillStyle = 'rgba(125,211,252,' + tw.toFixed(3) + ')';
      ctx.fill();
    }
  }
  function loop(){
    if (!running) return;
    render(performance.now() * 0.001);
    raf = requestAnimationFrame(loop);
  }
  function onResize(){ size(); render(performance.now() * 0.001); }

  size();
  render(0);
  window.addEventListener('resize', onResize);
  running = true;
  raf = requestAnimationFrame(loop);

  stopFn = () => {
    if (running){ running = false; cancelAnimationFrame(raf); }
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onMove);
    stopFn = () => {};
  };
}

export function oceanStop(){ stopFn(); }
