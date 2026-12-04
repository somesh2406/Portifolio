import { useEffect, useRef } from "react";
import { allSkills } from "./constants";

// Rotating dotted globe with skill markers, rising from the footer.
export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const pts: { lat: number; lon: number }[] = [];
    const N = 1400;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      pts.push({ lat: Math.asin(y), lon: i * Math.PI * (3 - Math.sqrt(5)) });
    }
    const marks = allSkills.slice(0, 40).map((s, i) => ({ s, lat: Math.asin(1 - ((i * 7) % 40) / 20 + 0.01), lon: i * 2.39996 }));
    const colors = ["#7c6cff", "#2fd6b5", "#ff8a5c", "#f2c94c", "#5cb8ff", "#ff6fa8"];
    let raf = 0, rot = 0, mx = 0;
    const onMove = (e: PointerEvent) => (mx = (e.clientX / window.innerWidth - 0.5) * 0.6);
    window.addEventListener("pointermove", onMove, { passive: true });

    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w * 0.55, 620), cx = w / 2, cy = h + R * 0.45;
      rot += 0.0018 + mx * 0.004;
      const tilt = -0.35;
      const proj = (lat: number, lon: number) => {
        const x = Math.cos(lat) * Math.sin(lon + rot);
        let y = Math.sin(lat);
        let z = Math.cos(lat) * Math.cos(lon + rot);
        const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
        z = y * Math.sin(tilt) + z * Math.cos(tilt);
        y = y2;
        return { x: cx + x * R, y: cy - y * R, z };
      };
      const glow = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.15);
      glow.addColorStop(0, "rgba(124,108,255,0.12)");
      glow.addColorStop(1, "rgba(124,108,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, 7); ctx.fill();
      for (const p of pts) {
        const q = proj(p.lat, p.lon);
        if (q.z < 0) continue;
        ctx.fillStyle = `rgba(255,255,255,${0.08 + q.z * 0.35})`;
        ctx.fillRect(q.x, q.y, 1.4, 1.4);
      }
      ctx.font = "10px 'JetBrains Mono', monospace";
      marks.forEach((m, i) => {
        const q = proj(m.lat, m.lon);
        if (q.z < 0.15) return;
        const col = colors[i % colors.length];
        ctx.globalAlpha = Math.min(1, q.z * 1.4);
        ctx.strokeStyle = col; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(q.x, q.y); ctx.globalAlpha *= 0.25; ctx.stroke();
        ctx.globalAlpha = Math.min(1, q.z * 1.4);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(q.x, q.y, 3, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.fillText(m.s, q.x + 6, q.y + 3);
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-x-0 bottom-0 h-[460px] w-full" />;
}
