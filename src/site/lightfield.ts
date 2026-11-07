/* =========================================================
   LightField — one field of light that travels down the page.
   Every particle is a "lumen". Sections with [data-scene] tell
   the field what to become; [data-anchor] elements say where.

   Scenes
     logo    → the AmorLumen logo, drawn in light (sampled from the PNG)
     count:n → n lights in a sunflower spiral (each dot = one student)
     heart   → a filled heart
     drift   → free-floating dust
   ========================================================= */
import { LOGO_POINTS } from "./logo-points";

type RGB = [number, number, number];
type Pt = { x: number; y: number; c: RGB; s: number };

export type LightFieldApi = {
  set(name: string, el?: Element | null): void;
  pulse(): void;
  readonly scene: string;
};

export function initLightField(canvas: HTMLCanvasElement, signal: AbortSignal): LightFieldApi {
  const ctx = canvas.getContext("2d")!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  const N = innerWidth < 700 ? 760 : 1100;
  const RED: RGB = [239, 8, 46],
    WHITE: RGB = [255, 244, 246],
    GOLD: RGB = [242, 190, 60];

  let W = 0,
    H = 0,
    DPR = 1;
  const t0 = performance.now();
  const mouse = { x: -1e4, y: -1e4 };

  /* ---------- shapes (unit space, roughly -1..1) ---------- */
  const shuffle = <T>(a: T[]) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    return a;
  };

  const logoPts: Pt[] = shuffle(LOGO_POINTS.slice())
    .slice(0, N)
    .map(([x, y, r, g, b]) => ({ x, y, c: [r, g, b] as RGB, s: 1 }));

  function spiral(n: number): Pt[] {
    const out: Pt[] = [];
    const size = n === 1 ? 7 : n < 50 ? 4.2 : n < 300 ? 2.6 : 2;
    for (let i = 0; i < n; i++) {
      const rr = n === 1 ? 0 : Math.sqrt((i + 0.5) / n) * 0.92;
      const th = i * 2.399963;
      const c = n === 1 ? GOLD : i % 7 === 0 ? WHITE : RED;
      out.push({ x: Math.cos(th) * rr, y: Math.sin(th) * rr, c, s: size / 2.2 });
    }
    return out;
  }

  function heart(n: number): Pt[] {
    const out: Pt[] = [];
    // even fill: rejection-sample the implicit heart (x²+y²−1)³ − x²y³ ≤ 0
    while (out.length < n) {
      const x = (Math.random() * 2 - 1) * 1.15,
        y = Math.random() * 2.45 - 1.2;
      const a = x * x + y * y - 1;
      if (a * a * a - x * x * y * y * y <= 0) {
        out.push({ x: x / 1.2, y: -y / 1.2 + 0.12, c: Math.random() < 0.18 ? WHITE : RED, s: 1.05 });
      }
    }
    return out;
  }

  const SHAPES: Record<string, Pt[]> = {
    logo: logoPts,
    heart: heart(Math.min(N, 760)),
    "count:1": spiral(1),
    "count:23": spiral(23),
    "count:200": spiral(200),
    "count:500": spiral(500),
    drift: [],
  };

  /* ---------- particles ---------- */
  const parts = [] as {
    x: number; y: number; vx: number; vy: number; hx: number; hy: number; hs: number; ph: number;
    r: number; g: number; b: number; a: number; s: number; k: number; dc: RGB;
  }[];
  for (let i = 0; i < N; i++) {
    const hx = Math.random(),
      hy = Math.random();
    parts.push({
      x: innerWidth / 2, y: innerHeight / 2, vx: 0, vy: 0,
      hx, hy, hs: 0.00002 + Math.random() * 0.00008, ph: Math.random() * 6.28,
      r: 255, g: 255, b: 255, a: 0, s: 1,
      k: 0.01 + Math.random() * 0.022, // spring stiffness: variety = organic motion
      dc: Math.random() < 0.55 ? RED : Math.random() < 0.6 ? [180, 172, 176] : WHITE,
    });
  }

  /* ---------- scene state ---------- */
  let scene = "intro",
    anchor: Element | null = document.querySelector(".s-hero [data-anchor]"),
    intro = !reduce,
    idle = false;
  let themeMix = document.documentElement.dataset["theme"] === "light" ? 1 : 0; // 0 = dark, 1 = light (eased)
  let pulseAt = 0; // heartbeat start time (form success)

  /* Layout is read on scroll/resize (and a slow fallback timer), never inside the draw loop. */
  const secs = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
  let cx = innerWidth / 2,
    cy = innerHeight / 2,
    R = Math.min(innerWidth, innerHeight) * 0.3;
  let visible = true; // is any dark "window" onto the light on screen?

  function measure() {
    const vh = innerHeight,
      mid = vh * 0.5;
    let found: HTMLElement | null = null;
    visible = false;
    for (const s of secs) {
      const r = s.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) visible = true;
      if (!found && r.top <= mid && r.bottom >= mid) found = s;
    }
    if (!intro) {
      if (!found) scene = "drift";
      else if (found.dataset["scene"] !== "story") {
        // the impact story drives itself via set()
        scene = found.dataset["scene"]!;
        anchor = found.querySelector("[data-anchor]");
      }
    }
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
      R = Math.min(r.width, r.height) / 2;
    }
  }

  // the page can override the current scene (used by the impact story)
  const api: LightFieldApi = {
    set(name, el) {
      scene = name;
      anchor = el || anchor;
      measure();
    },
    pulse() {
      if (!reduce) pulseAt = performance.now();
    },
    get scene() {
      return scene;
    },
  };

  const opts = { passive: true, signal } as AddEventListenerOptions;
  addEventListener("scroll", measure, opts);
  addEventListener("resize", measure, { signal });
  const measureTimer = setInterval(measure, 500); // catches layout shifts (fonts loading, accordions) while idle

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  /* ---------- loop ---------- */
  let raf = 0;
  function frame(now: number) {
    if (signal.aborted) return;
    const t = (now - t0) / 1000;

    // nothing to show while a white sheet covers the whole screen: clear once, then idle
    if (!intro && !visible) {
      if (!idle) {
        ctx.clearRect(0, 0, W, H);
        idle = true;
      }
      raf = requestAnimationFrame(frame);
      return;
    }
    idle = false;

    // intro: one light → bursts outward → becomes the logo
    let introPhase = -1;
    if (intro) {
      introPhase = t < 0.9 ? 0 : t < 1.9 ? 1 : 2;
      if (introPhase === 2) {
        intro = false;
        scene = "logo";
        measure();
      }
    }
    const shape = SHAPES[scene] || [];

    // anchor completely off-screen → let it dissolve into dust
    const offscreen = cy < -R * 1.4 || cy > H + R * 1.4;
    let unit = R;
    if (pulseAt) {
      // "lub-dub": two swells over 900ms
      const k = (now - pulseAt) / 900;
      if (k >= 1) pulseAt = 0;
      else if (k < 0.4) unit = R * (1 + 0.18 * Math.sin(Math.PI * (k / 0.4)));
      else if (k > 0.45 && k < 0.85) unit = R * (1 + 0.12 * Math.sin(Math.PI * ((k - 0.45) / 0.4)));
    }
    const sizeScale = Math.max(0.75, Math.min(1.5, R / 260));

    ctx.clearRect(0, 0, W, H);
    // light theme draws "ink" on paper; ease between the two over ~300ms so it fades with the page
    const themeTarget = document.documentElement.dataset["theme"] === "light" ? 1 : 0;
    themeMix += (themeTarget - themeMix) * (reduce ? 1 : 0.15);
    if (Math.abs(themeTarget - themeMix) < 0.002) themeMix = themeTarget;
    const m = themeMix;
    ctx.globalCompositeOperation = m > 0.5 ? "source-over" : "lighter";

    for (let i = 0; i < N; i++) {
      const p = parts[i]!;
      const target = !offscreen && introPhase < 0 ? (shape[i] ?? null) : null;
      let tx: number, ty: number, tc: RGB, ta: number, ts: number;

      if (introPhase === 0) {
        tx = cx + Math.cos(i) * 2; ty = cy + Math.sin(i) * 2; tc = GOLD; ta = 0.9; ts = 1.2;
      } else if (introPhase === 1) {
        const ang = i * 2.399963,
          rad = R * (0.4 + ((i % 97) / 97) * 1.6);
        tx = cx + Math.cos(ang) * rad; ty = cy + Math.sin(ang) * rad; tc = p.dc; ta = 0.55; ts = 1;
      } else if (target) {
        const breathe = Math.sin(t * 1.3 + p.ph) * 0.9;
        tx = cx + target.x * unit + breathe;
        ty = cy + target.y * unit + Math.cos(t * 1.1 + p.ph) * 0.9;
        tc = target.c; ta = 1; ts = target.s * sizeScale;
      } else {
        p.hy -= p.hs * (1 + (scene === "drift" ? 1.5 : 0));
        if (p.hy < -0.02) {
          p.hy = 1.02;
          p.hx = Math.random();
        }
        tx = p.hx * W + Math.sin(t * 0.4 + p.ph) * 18; ty = p.hy * H;
        tc = p.dc; ta = 0.22; ts = 0.8;
      }

      // spring physics
      const k = introPhase === 0 ? 0.08 : p.k;
      p.vx += (tx - p.x) * k;
      p.vy += (ty - p.y) * k;
      p.vx *= 0.84;
      p.vy *= 0.84;

      // the cursor parts the light
      if (!coarse) {
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d2 = dx * dx + dy * dy;
        if (d2 < 11000) {
          const d = Math.sqrt(d2) || 1,
            f = (105 - d) / 105;
          p.vx += (dx / d) * f * 3.2;
          p.vy += (dy / d) * f * 3.2;
        }
      }

      if (reduce) {
        p.x = tx;
        p.y = ty;
      } else {
        p.x += p.vx;
        p.y += p.vy;
      }

      p.r += (tc[0] - p.r) * 0.08; p.g += (tc[1] - p.g) * 0.08; p.b += (tc[2] - p.b) * 0.08;
      p.a += (ta - p.a) * 0.06; p.s += (ts - p.s) * 0.08;

      if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20 || p.a < 0.01) continue;
      let r = p.r,
        g = p.g,
        b = p.b,
        a = p.a;
      if (m > 0) {
        let lr = r,
          lg = g,
          lb = b;
        if (r > 200 && g > 200 && b > 200) { lr = 38; lg = 30; lb = 34; } // white strokes → ink
        else if (r > 150 && g > 150 && b > 150) { lr = 120; lg = 112; lb = 116; } // grey dust → darker grey
        r += (lr - r) * m; g += (lg - g) * m; b += (lb - b) * m;
        if (a < 0.5) a *= 1 + 0.4 * m;
      }
      const col = `${r | 0},${g | 0},${b | 0}`;
      const size = 1.25 * p.s;
      ctx.fillStyle = `rgba(${col},${a * (0.14 - 0.06 * m)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, size * 3.4, 0, 6.283); ctx.fill();
      ctx.fillStyle = `rgba(${col},${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    raf = requestAnimationFrame(frame);
  }

  resize();
  measure();
  addEventListener("resize", resize, { signal });
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, opts);
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; }, { signal });
  raf = requestAnimationFrame(frame);

  signal.addEventListener("abort", () => {
    cancelAnimationFrame(raf);
    clearInterval(measureTimer);
  });

  return api;
}
