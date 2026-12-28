import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { useReducedMotion } from 'motion/react';
import { boundsOf, edgeOf, ellipseEdge, foldAt, outlineOf, type Bounds, type Pt } from '../../lib/peel.ts';

interface Props {
  src: string;
  alt?: string;
  /** Load at once, for the first screen. */
  eager?: boolean;
  /** Resting tilt in degrees. */
  tilt?: number;
  /** The corner that comes up by itself, as a direction from the middle. */
  corner?: [number, number];
  /** Takes the height of the art instead of a square cell. */
  snug?: boolean;
  /** Put down when it scrolls into view, after this many seconds. */
  arrive?: number;
  /** Its turn: the corner comes up by itself. */
  lifted?: boolean;
  /** It can be pulled off and stuck somewhere else on the nearest [data-desk]. */
  loose?: boolean;
  /** Changing this number puts a loose sticker back. */
  home?: number;
  /** Called when a loose sticker is dropped after pulling; returning true puts the sticker back at home. */
  onDrop?: (clientX: number, clientY: number) => boolean;
  /** The element that grows into the product page. */
  artRef?: Ref<HTMLSpanElement>;
  /** Left on the page where the sticker was, when it is pulled off: its outline in the cut color, with this written in the hand. */
  under?: ReactNode;
  className?: string;
}

interface Meas {
  edge: Pt[];
  bounds: Bounds;
  /** clip-path of the part that takes the pointer. */
  outline: string;
  /** Height over width of the picture file. */
  ratio: number;
}

// The edge of each picture is read once, from the loaded <img> on a small canvas, and kept here.
const N = 48;
const cache = new Map<string, Meas>();

function measure(img: HTMLImageElement): Meas {
  const ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1;
  try {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, N, N);
    const edge = edgeOf(g.getImageData(0, 0, N, N).data, N);
    if (edge.length) return { edge, bounds: boundsOf(edge), outline: outlineOf(edge), ratio };
  } catch {
    // A picture the canvas may not read: an ellipse stands in for its edge.
  }
  const edge = ellipseEdge();
  return { edge, bounds: boundsOf(edge), outline: 'ellipse()', ratio };
}

/** Where the picture lies in its cell, in percent, so that the art itself fills the cell (a square, or exactly the art when snug). */
function place(m: Meas | undefined, snug: boolean) {
  if (!m) return { aspect: 1, pic: { left: 0, top: 0, width: 100, height: 100 } };
  const { bounds: b, ratio } = m;
  const art = b.width / (b.height * ratio);
  const cell = snug ? art : 1;
  const artW = art >= cell ? 100 : (100 * art) / cell;
  const artH = (artW * cell) / art;
  const width = artW / b.width;
  const height = artH / b.height;
  return { aspect: cell, pic: { left: 50 - (b.left + b.width / 2) * width, top: 50 - (b.top + b.height / 2) * height, width, height } };
}

// A small spring stepper: v is the value, t its target, s its speed.
interface Spring {
  v: number;
  t: number;
  s: number;
  k: number;
  d: number;
}
const spring = (v: number, k = 210, d = 20): Spring => ({ v, t: v, s: 0, k, d });
const step = (o: Spring, dt: number) => {
  o.s += (o.k * (o.t - o.v) - o.d * o.s) * dt;
  o.v += o.s * dt;
};
const still = (o: Spring) => Math.abs(o.t - o.v) < 0.002 * (1 + Math.abs(o.t)) && Math.abs(o.s) < 0.02;
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** The last sticker touched lies on top of the others. */
let topmost = 0;

interface Held {
  sx: number;
  sy: number;
  ox: number;
  oy: number;
  off: boolean;
  px: number;
  at: number;
}

interface Hands {
  settle: () => void;
  arrive: () => void;
  home: () => void;
}

/**
 * One die-cut picture whose corner can come up. The art itself fills its cell, whatever margin its
 * file has: the edge of the art is read once per picture, so a fold starts at the real edge and not at
 * the corner of the transparent box. A corner curls under the pointer, on keyboard focus and on a press;
 * a loose sticker can be pulled off and pressed down somewhere else on its desk. Every frame is drawn
 * straight to the elements (no state), and nothing runs while it rests. Under reduced motion it is a
 * plain picture at its tilt.
 */
export function Peel({ src, alt = '', eager = false, tilt = 0, corner = [0.7, -0.7], snug = false, arrive, lifted = false, loose = false, home = 0, onDrop, artRef, under, className = '' }: Props) {
  const reduce = useReducedMotion() ?? false;
  const [, measured] = useState(0);
  const meas = cache.get(src);
  const { aspect, pic } = place(meas, snug);
  const root = useRef<HTMLSpanElement>(null);
  const body = useRef<HTMLSpanElement | null>(null);
  const art = useRef<HTMLSpanElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const hands = useRef<Hands | null>(null);
  const arrived = useRef(false);
  // What the running engine reads each time: the latest props, without restarting it.
  const live = useRef({ src, tilt, corner, lifted, onDrop });
  live.current = { src, tilt, corner, lifted, onDrop };
  const wants = !reduce && arrive !== undefined;

  const read = useCallback(() => {
    const el = img.current;
    if (!el || !el.naturalWidth) return;
    if (!cache.has(src)) cache.set(src, measure(el));
    measured((n) => n + 1);
  }, [src]);

  // A picture that was already loaded before React could listen for it.
  useEffect(() => {
    if (img.current?.complete) read();
  }, [read]);

  const setBody = useCallback(
    (el: HTMLSpanElement | null) => {
      body.current = el;
      if (typeof artRef === 'function') artRef(el);
      else if (artRef) artRef.current = el;
    },
    [artRef],
  );

  // The engine: springs, pointer handling and one draw per frame. It starts before the first paint, so a picture
  // that is already read lies there from the first frame of a page change (WebKit paints before plain effects run).
  useLayoutEffect(() => {
    const el = root.current;
    const bd = body.current;
    const pc = art.current;
    if (reduce || !el || !bd || !pc) return;
    const front = pc.firstElementChild as HTMLElement;
    const shade = front.nextElementSibling as HTMLElement;
    const flap = shade.firstElementChild as HTMLElement;
    const host = el.closest<HTMLElement>('.peel') ?? el;
    const [c0, c1] = live.current.corner;
    const S = { x: spring(0, 420, 32), y: spring(0, 420, 32), r: spring(live.current.tilt, 170, 13), z: spring(1, 380, 17), f: spring(0, 190, 15), nx: spring(c0, 260, 28), ny: spring(c1, 260, 28) };
    const all = Object.values(S);
    const timers: number[] = [];
    let tilted = live.current.tilt;
    let hover = false;
    let focus = false;
    let pressed = false;
    let moved = false;
    let held: Held | null = null;
    let open = false;
    let away = false;
    let running = false;
    let last = 0;
    let raf = 0;

    const draw = () => {
      bd.style.transform = `translate3d(${S.x.v}px,${S.y.v}px,0) rotate(${S.r.v}deg) scale(${S.z.v})`;
      if (away !== Math.abs(S.x.v) + Math.abs(S.y.v) > 3) {
        away = !away;
        el.toggleAttribute('data-away', away);
      }
      const m = cache.get(live.current.src);
      if (S.f.v < 0.004 || !m) {
        // Flat: no clip, no back.
        if (open) {
          front.style.clipPath = '';
          shade.style.visibility = 'hidden';
          open = false;
        }
        return;
      }
      const fold = foldAt(m.edge, pc.offsetWidth, pc.offsetHeight, S.nx.v, S.ny.v, S.f.v);
      front.style.clipPath = fold.front;
      flap.style.clipPath = fold.back;
      flap.style.transform = fold.matrix;
      flap.style.background = fold.paper;
      shade.style.visibility = 'visible';
      open = true;
    };

    const tick = (t: number) => {
      const dt = Math.min(0.034, (t - last) / 1000) || 0.016;
      last = t;
      for (let i = 0; i < 2; i++) all.forEach((o) => step(o, dt / 2));
      draw();
      if (!held && all.every(still)) {
        all.forEach((o) => {
          o.v = o.t;
          o.s = 0;
        });
        draw();
        running = false;
        bd.style.willChange = '';
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (running) return;
      running = true;
      last = performance.now();
      bd.style.willChange = 'transform';
      raf = requestAnimationFrame(tick);
    };

    // The corner nearest to the pointer is the one that comes up.
    const aim = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const dx = (e.clientX - (b.left + b.width / 2 + S.x.v)) / b.width;
      const dy = (e.clientY - (b.top + b.height / 2 + S.y.v)) / b.height;
      const l = Math.hypot(dx, dy);
      if (l < 0.12) return;
      S.nx.t = dx / l;
      S.ny.t = dy / l;
    };
    // How far the corner is up, from what is going on: pressed, under the pointer or focused, or its turn.
    const settle = () => {
      if (held) return;
      const turn = live.current.lifted;
      if (!hover && !pressed && (focus || turn)) {
        [S.nx.t, S.ny.t] = live.current.corner;
      }
      S.f.t = pressed ? 0.26 : hover || focus ? 0.2 : turn ? 0.27 : 0;
      wake();
    };

    // Hover and focus: on the card around the sticker when there is one.
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || held) return;
      hover = true;
      aim(e);
      settle();
    };
    const over = (e: PointerEvent) => {
      if (held || e.pointerType !== 'mouse') return;
      if (!hover) hover = true;
      aim(e);
      settle();
    };
    const leave = () => {
      hover = false;
      pressed = false;
      settle();
    };
    const focusIn = (e: FocusEvent) => {
      if (!(e.target as Element).matches(':focus-visible')) return;
      focus = true;
      settle();
    };
    const focusOut = (e: FocusEvent) => {
      if (host.contains(e.relatedTarget as Node | null)) return;
      focus = false;
      settle();
    };
    host.addEventListener('pointerenter', enter);
    host.addEventListener('pointermove', over);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('focusin', focusIn);
    host.addEventListener('focusout', focusOut);

    // A press answers at once, with any pointer.
    const press = (e: PointerEvent) => {
      if (e.button || held) return;
      pressed = true;
      aim(e);
      settle();
    };
    const release = () => {
      pressed = false;
      settle();
    };

    // Pulling off: it holds on for a while, then pops off and follows the pointer.
    const down = (e: PointerEvent) => {
      if (e.button) return;
      el.setPointerCapture(e.pointerId);
      held = { sx: e.clientX, sy: e.clientY, ox: S.x.v, oy: S.y.v, off: false, px: e.clientX, at: performance.now() };
      moved = false;
      aim(e);
      S.f.t = 0.26;
      wake();
    };
    const drag = (e: PointerEvent) => {
      const h = held;
      if (!h) return;
      const dx = e.clientX - h.sx;
      const dy = e.clientY - h.sy;
      const d = Math.hypot(dx, dy);
      if (d > 6) moved = true;
      if (!h.off) {
        S.f.t = 0.26 + 0.16 * Math.min(d / 52, 1);
        S.x.t = h.ox + dx * 0.1;
        S.y.t = h.oy + dy * 0.1;
        if (d > 52) {
          h.off = true;
          bd.setAttribute('data-up', '');
          S.z.t = 1.07;
          S.z.s += 1.6;
          el.style.zIndex = String(10 + ++topmost);
        }
      }
      if (h.off) {
        S.x.t = h.ox + dx;
        S.y.t = h.oy + dy;
        const now = performance.now();
        const v = (e.clientX - h.px) / Math.max(8, now - h.at);
        h.px = e.clientX;
        h.at = now;
        S.r.t = clamp(v * 9, -16, 16);
        S.f.t = 0.13 + Math.min(0.12, Math.abs(v) * 0.06);
      }
      wake();
    };
    const up = (e: PointerEvent) => {
      const h = held;
      if (!h) return;
      held = null;
      if (h.off) {
        if (e.type === 'pointerup' && live.current.onDrop?.(e.clientX, e.clientY)) {
          S.x.v = 0;
          S.x.t = 0;
          S.y.v = 0;
          S.y.t = 0;
          tilted = live.current.tilt;
          S.r.v = tilted;
          S.r.t = tilted;
          S.z.v = 1;
          S.z.t = 1;
          hover = false;
          pressed = false;
          bd.removeAttribute('data-up');
          hands.current?.arrive();
          return;
        }
        // Home when it is let go close to it; else pressed down where it is, never far off its desk.
        const near = Math.hypot(S.x.t, S.y.t) < 36;
        const desk = (el.closest('[data-desk]') ?? document.documentElement).getBoundingClientRect();
        const b = el.getBoundingClientRect();
        if (near) {
          S.x.t = 0;
          S.y.t = 0;
          tilted = live.current.tilt;
        } else {
          S.x.t = clamp(S.x.t, Math.min(0, desk.left - b.left - b.width * 0.3), Math.max(0, desk.right - b.left - b.width * 0.7));
          S.y.t = clamp(S.y.t, Math.min(0, desk.top - b.top - b.height * 0.3), Math.max(0, desk.bottom - b.top - b.height * 0.7));
          tilted = clamp(S.r.v * 0.5 + (Math.random() * 8 - 4), -9, 9);
        }
        S.z.t = 1;
        S.z.s = -3.4;
        S.r.t = tilted;
        hover = false;
      } else {
        S.x.t = h.ox;
        S.y.t = h.oy;
      }
      bd.removeAttribute('data-up');
      pressed = false;
      settle();
    };
    // A pull never opens the link; a click or a tap does.
    const click = (e: MouseEvent) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };
    const noDrag = (e: Event) => e.preventDefault();
    if (loose) {
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', drag);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('click', click, true);
      el.addEventListener('dragstart', noDrag);
    } else {
      host.addEventListener('pointerdown', press);
      host.addEventListener('pointerup', release);
      host.addEventListener('pointercancel', release);
    }

    hands.current = {
      settle,
      // Put down by hand: it comes in above the page, half curled, and is smoothed flat toward its corner.
      arrive: () => {
        el.setAttribute('data-show', '');
        [S.nx.v, S.ny.v] = live.current.corner;
        [S.nx.t, S.ny.t] = live.current.corner;
        S.y.v = S.y.t - 46;
        S.y.s = 0;
        S.z.v = 1.16;
        S.z.s = 0;
        S.r.v = tilted - 9;
        S.r.s = 0;
        S.f.v = 0.5;
        S.f.s = 0;
        S.f.k = 60;
        S.f.d = 13;
        bd.setAttribute('data-up', '');
        draw();
        settle();
        timers.push(window.setTimeout(() => bd.removeAttribute('data-up'), 180));
        timers.push(
          window.setTimeout(() => {
            S.f.k = 190;
            S.f.d = 15;
          }, 900),
        );
      },
      // Back where it came from.
      home: () => {
        held = null;
        hover = false;
        pressed = false;
        tilted = live.current.tilt;
        S.x.t = 0;
        S.y.t = 0;
        S.r.t = tilted;
        S.z.t = 1;
        bd.removeAttribute('data-up');
        settle();
      },
    };
    draw();

    return () => {
      hands.current = null;
      cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
      bd.style.willChange = '';
      host.removeEventListener('pointerenter', enter);
      host.removeEventListener('pointermove', over);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('focusin', focusIn);
      host.removeEventListener('focusout', focusOut);
      host.removeEventListener('pointerdown', press);
      host.removeEventListener('pointerup', release);
      host.removeEventListener('pointercancel', release);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', drag);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
      el.removeEventListener('dragstart', noDrag);
    };
  }, [reduce, loose]);

  // Its turn comes and goes; a page turn puts it back.
  useEffect(() => hands.current?.settle(), [lifted]);
  useEffect(() => hands.current?.home(), [home]);

  // Once its picture is read: shown at once, or put down when it scrolls into view.
  useLayoutEffect(() => {
    const el = root.current;
    if (!meas || !el) return;
    if (!wants) {
      el.setAttribute('data-show', '');
      return;
    }
    if (arrived.current) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          arrived.current = true;
          hands.current?.arrive();
        }, arrive * 1000);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [meas, wants, arrive]);

  const box = { left: `${pic.left}%`, top: `${pic.top}%`, width: `${pic.width}%`, height: `${pic.height}%`, ['--art' as string]: `url("${src}")` };
  return (
    <span ref={root} className={`peel-cell ${loose && !reduce ? 'peel-loose' : ''} ${className}`} style={{ aspectRatio: aspect, ['--peel-ar' as string]: aspect }}>
      {under && (
        <span aria-hidden="true" className="peel-under" style={{ transform: `rotate(${tilt}deg)` }}>
          <span className="peel-ghost" style={box} />
          <span className="peel-note">{under}</span>
        </span>
      )}
      <span ref={setBody} className="sticker peel-body" style={reduce ? { transform: `rotate(${tilt}deg)` } : undefined}>
        <span ref={art} className="peel-pic" style={box}>
          <img
            ref={img}
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding={eager ? 'sync' : 'async'}
            draggable={false}
            onLoad={read}
          />
          <span className="peel-shade" aria-hidden="true">
            <span className="peel-flap" />
          </span>
          {loose && <span className="peel-hit" style={{ clipPath: meas?.outline }} />}
        </span>
      </span>
    </span>
  );
}
