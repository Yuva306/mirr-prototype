// Shared interaction primitives: spring physics, swipe-to-rate cards, pager, draggable carousel.
(() => {
  const { useRef, useState, useEffect, useImperativeHandle, forwardRef } = React;
  /** Device frame scale (the phone is CSS-scaled to fit the window); pointer deltas are divided by it. */
  const sc = () => (window as any).__deviceScale || 1;
  const markDrag = () => { (window as any).__justDragged = true; setTimeout(() => ((window as any).__justDragged = false), 0); };
  const capture = (el: any, id: number) => { try { el && el.setPointerCapture(id); } catch (e) {} };

  type SpringOpts = { stiffness?: number; damping?: number; mass?: number; restDelta?: number };

  /** Integrates a damped spring from `from` to `to` (px) with initial velocity v0 (px/s). Returns a cancel fn. */
  function animateSpring(
    from: number, to: number, v0: number, opts: SpringOpts,
    onUpdate: (x: number) => void, onDone?: () => void, shouldStop?: (x: number) => boolean,
  ) {
    const { stiffness = 260, damping = 26, mass = 1, restDelta = 0.4 } = opts;
    let x = from, v = v0, last = performance.now(), raf = 0, stopped = false;
    const step = (now: number) => {
      if (stopped) return;
      let dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      // fixed sub-steps keep the integration stable at any frame rate
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        const a = (-stiffness * (x - to) - damping * v) / mass;
        v += a * h; x += v * h; dt -= h;
      }
      onUpdate(x);
      if ((shouldStop && shouldStop(x)) || (Math.abs(v) < restDelta * 10 && Math.abs(x - to) < restDelta)) {
        if (!shouldStop) onUpdate(to);
        stopped = true; onDone && onDone(); return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }

  /** Tracks pointer velocity (px/s) from recent samples. */
  function makeVelocityTracker() {
    let samples: { t: number; x: number }[] = [];
    return {
      reset() { samples = []; },
      add(x: number) { const t = performance.now(); samples.push({ t, x: x / sc() }); samples = samples.filter(s => t - s.t < 100); },
      get() {
        if (samples.length < 2) return 0;
        const a = samples[0], b = samples[samples.length - 1];
        return b.t === a.t ? 0 : ((b.x - a.x) / (b.t - a.t)) * 1000;
      },
    };
  }

  type SwipeDir = "left" | "right";
  type SwipeCardHandle = { fling: (dir: SwipeDir) => void };

  /**
   * A card you can drag left/right. Past the threshold (distance or flick velocity) it flies off-screen
   * with spring physics and calls onExit; otherwise it springs back to centre. `fling(dir)` runs the exact
   * same exit programmatically (used by the thumbs up / down buttons).
   */
  const SwipeCard = forwardRef(function SwipeCard(
    { children, onExit, className = "", style, threshold = 90 }:
      { children: any; onExit: (dir: SwipeDir) => void; className?: string; style?: any; threshold?: number },
    ref: any,
  ) {
    const el = useRef<HTMLDivElement>(null);
    const x = useRef(0);
    const drag = useRef<{ id: number; startX: number; startY: number; base: number; moved: boolean; axis: string } | null>(null);
    const vel = useRef(makeVelocityTracker());
    const cancel = useRef<null | (() => void)>(null);
    const exiting = useRef(false);
    const suppressClick = useRef(false);

    const render = (v: number) => {
      x.current = v;
      if (el.current) el.current.style.transform = `translate3d(${v}px,0,0) rotate(${v / 18}deg)`;
    };

    const flyOut = (dir: SwipeDir, v0: number) => {
      if (exiting.current) return;
      exiting.current = true;
      cancel.current && cancel.current();
      const w = (el.current?.closest(".device") as HTMLElement)?.clientWidth || 400;
      const target = (dir === "right" ? 1 : -1) * w * 1.6;
      const minV = (dir === "right" ? 1 : -1) * 900;
      const start = Math.abs(v0) < 900 ? minV : v0;
      cancel.current = animateSpring(x.current, target, start, { stiffness: 140, damping: 16 }, render,
        () => onExit(dir), (p) => Math.abs(p) > w * 1.25);
    };

    useImperativeHandle(ref, () => ({ fling: (dir: SwipeDir) => flyOut(dir, 0) }));
    useEffect(() => () => cancel.current && cancel.current(), []);

    const onPointerDown = (e: any) => {
      if (exiting.current || e.button > 0) return;
      cancel.current && cancel.current();
      drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, base: x.current, moved: false, axis: "" };
      vel.current.reset(); vel.current.add(e.clientX);
    };
    const onPointerMove = (e: any) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = (e.clientX - d.startX) / sc(), dy = (e.clientY - d.startY) / sc();
      if (!d.axis && Math.hypot(dx, dy) > 6) {
        d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (d.axis === "x") { d.moved = true; capture(el.current, e.pointerId); el.current?.classList.add("dragging"); }
      }
      if (d.axis !== "x") return;
      vel.current.add(e.clientX);
      render(d.base + dx);
    };
    const onPointerUp = (e: any) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      drag.current = null;
      el.current?.classList.remove("dragging");
      if (!d.moved) return;
      suppressClick.current = true; markDrag();
      setTimeout(() => (suppressClick.current = false), 0);
      const v = vel.current.get();
      if (x.current > threshold || v > 700) flyOut("right", Math.max(v, 0));
      else if (x.current < -threshold || v < -700) flyOut("left", Math.min(v, 0));
      else cancel.current = animateSpring(x.current, 0, v, { stiffness: 380, damping: 24 }, render);
    };

    return (
      <div
        ref={el}
        className={"swipe-card " + className}
        style={{ touchAction: "pan-y", willChange: "transform", ...style }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e: any) => { if (suppressClick.current) { e.stopPropagation(); e.preventDefault(); } }}
        onDragStart={(e: any) => e.preventDefault()}
      >
        {children}
      </div>
    );
  });


  /**
   * A swipe-to-rate card that leaves the layout when rated: after the card flies off, its slot collapses
   * (height → 0, and the flex gap it occupied is cancelled) so the cards below spring up into its place.
   */
  const SwipeAway = forwardRef(function SwipeAway(
    { children, gap = 0, className = "", cardClassName = "", onRemoved }:
      { children: any; gap?: number; className?: string; cardClassName?: string; onRemoved?: (dir: SwipeDir) => void },
    ref: any,
  ) {
    const wrap = useRef<HTMLDivElement>(null);
    const [removed, setRemoved] = useState(false);
    const collapse = (dir: SwipeDir) => {
      const el = wrap.current;
      if (!el) return;
      el.style.height = el.offsetHeight + "px";
      el.style.overflow = "hidden";
      void el.offsetHeight; // commit the starting height before transitioning
      el.style.transition = "height .55s cubic-bezier(.22,1.08,.36,1), margin-bottom .55s cubic-bezier(.22,1.08,.36,1)";
      el.style.height = "0px";
      el.style.marginBottom = -gap + "px";
      setTimeout(() => { setRemoved(true); onRemoved && onRemoved(dir); }, 560);
    };
    if (removed) return null;
    return (
      <div ref={wrap} className={"shrink-0 w-full " + className}>
        <SwipeCard ref={ref} className={cardClassName} onExit={collapse}>{children}</SwipeCard>
      </div>
    );
  });

  /**
   * Full-width horizontal pager (used for the 3 lock-screen nudges). Drag to move between pages; the
   * release snaps to the nearest page with a spring. Taps still reach the page when it wasn't dragged.
   */
  function Pager({ pages, index, onIndex }: { pages: any[]; index: number; onIndex: (i: number) => void }) {
    const wrap = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const x = useRef(0);
    const cancel = useRef<null | (() => void)>(null);
    const drag = useRef<any>(null);
    const vel = useRef(makeVelocityTracker());
    const suppressClick = useRef(false);
    const width = () => wrap.current?.clientWidth || 360;
    const render = (v: number) => { x.current = v; if (track.current) track.current.style.transform = `translate3d(${v}px,0,0)`; };
    const springTo = (i: number, v0 = 0) => {
      cancel.current && cancel.current();
      cancel.current = animateSpring(x.current, -i * width(), v0, { stiffness: 300, damping: 30 }, render);
    };
    useEffect(() => { springTo(index); }, [index]);
    useEffect(() => { render(-index * width()); return () => cancel.current && cancel.current(); }, []);

    return (
      <div ref={wrap} className="relative size-full overflow-hidden" style={{ touchAction: "pan-y" }}
        onPointerDown={(e: any) => { cancel.current && cancel.current(); drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, base: x.current, axis: "" }; vel.current.reset(); vel.current.add(e.clientX); }}
        onPointerMove={(e: any) => {
          const d = drag.current; if (!d || d.id !== e.pointerId) return;
          const dx = (e.clientX - d.sx) / sc(), dy = (e.clientY - d.sy) / sc();
          if (!d.axis && Math.hypot(dx, dy) > 6) { d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; if (d.axis === "x") capture(wrap.current, e.pointerId); }
          if (d.axis !== "x") return;
          vel.current.add(e.clientX);
          let nx = d.base + dx; const min = -(pages.length - 1) * width();
          if (nx > 0) nx = nx / 3; if (nx < min) nx = min + (nx - min) / 3; // rubber-band at the ends
          render(nx);
        }}
        onPointerUp={(e: any) => {
          const d = drag.current; if (!d || d.id !== e.pointerId) return; drag.current = null;
          if (d.axis !== "x") return;
          suppressClick.current = true; markDrag(); setTimeout(() => (suppressClick.current = false), 0);
          const v = vel.current.get(); const w = width();
          let i = Math.round(-x.current / w);
          if (v < -400 && -x.current / w > index - 0.0) i = Math.max(i, index + 1);
          if (v > 400 && -x.current / w < index + 0.0) i = Math.min(i, index - 1);
          i = Math.max(0, Math.min(pages.length - 1, i));
          if (i === index) springTo(i, v); else onIndex(i);
        }}
        onPointerCancel={() => { drag.current = null; springTo(index); }}
        onClickCapture={(e: any) => { if (suppressClick.current) { e.stopPropagation(); e.preventDefault(); } }}
      >
        <div ref={track} className="absolute inset-0 flex" style={{ willChange: "transform" }}>
          {pages.map((p, i) => <div key={i} className="relative h-full w-full shrink-0">{p}</div>)}
        </div>
      </div>
    );
  }

  /**
   * Horizontal free-scroll carousel with drag, momentum and spring rubber-banding at the edges.
   * Children keep their exact Figma layout; this only adds the drag behaviour.
   */
  function DragCarousel({ children, className = "", style }: { children: any; className?: string; style?: any }) {
    const wrap = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const x = useRef(0);
    const cancel = useRef<null | (() => void)>(null);
    const drag = useRef<any>(null);
    const vel = useRef(makeVelocityTracker());
    const suppressClick = useRef(false);
    const bounds = () => {
      const w = wrap.current?.clientWidth || 0, t = track.current?.scrollWidth || 0;
      return { min: Math.min(0, w - t), max: 0 };
    };
    const render = (v: number) => { x.current = v; if (track.current) track.current.style.transform = `translate3d(${v}px,0,0)`; };
    useEffect(() => () => cancel.current && cancel.current(), []);
    return (
      <div ref={wrap} className={"overflow-hidden " + className} style={{ touchAction: "pan-y", ...style }}
        onPointerDown={(e: any) => { e.stopPropagation(); cancel.current && cancel.current(); drag.current = { id: e.pointerId, sx: e.clientX, base: x.current, moved: false }; vel.current.reset(); vel.current.add(e.clientX); }}
        onPointerMove={(e: any) => {
          const d = drag.current; if (!d || d.id !== e.pointerId) return;
          const dx = (e.clientX - d.sx) / sc();
          if (!d.moved && Math.abs(dx) > 5) { d.moved = true; capture(wrap.current, e.pointerId); }
          if (!d.moved) return;
          vel.current.add(e.clientX);
          const { min, max } = bounds(); let nx = d.base + dx;
          if (nx > max) nx = max + (nx - max) / 3; if (nx < min) nx = min + (nx - min) / 3;
          render(nx);
        }}
        onPointerUp={(e: any) => {
          const d = drag.current; if (!d || d.id !== e.pointerId) return; drag.current = null;
          if (!d.moved) return;
          suppressClick.current = true; markDrag(); setTimeout(() => (suppressClick.current = false), 0);
          const { min, max } = bounds();
          // momentum: project where the flick would coast to, then spring there (clamped to bounds)
          const v = vel.current.get();
          const target = Math.max(min, Math.min(max, x.current + v * 0.25));
          cancel.current = animateSpring(x.current, target, v, { stiffness: 170, damping: 26 }, render);
        }}
        onClickCapture={(e: any) => { if (suppressClick.current) { e.stopPropagation(); e.preventDefault(); } }}
      >
        <div ref={track} className="flex w-max" style={{ willChange: "transform" }}>{children}</div>
      </div>
    );
  }


  /** The Figma icon-instance structure (Icon > instance > frame > masked vector), emitted with identical DOM. */
  function MaskIcon({ src, size, color = "var(--color-text-on-accent,white)", maskClass = "", wrap = true }:
    { src: string; size: number; color?: string; maskClass?: string; wrap?: boolean }) {
    const inner = (
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <div className={"-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat " + maskClass}
          style={{ width: size, height: size, background: color, maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")`, maskSize: `${size}px ${size}px`, WebkitMaskSize: `${size}px ${size}px` }} />
      </div>
    );
    if (!wrap) return inner;
    return (
      <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
        <div className="content-stretch flex items-center relative shrink-0">{inner}</div>
      </div>
    );
  }


  /**
   * The "Ask Mirr" composer row (left icon tile + pill). Tapping focuses it (caret + subtle border/background
   * change) and then follows its prototype link, like opening the keyboard into a chat.
   */
  function Composer({ leftIcon, mascot, onTap, nodeId, className = "", placeholder = "Ask Mirr", leftToast, onLeft }:
    { leftIcon: string; mascot: string; onTap?: () => void; nodeId?: string; className?: string; placeholder?: string; leftToast?: string; onLeft?: () => void }) {
    const [focused, setFocused] = useState(false);
    const timer = useRef<any>(0);
    useEffect(() => () => clearTimeout(timer.current), []);
    return (
      <div className={"content-stretch flex gap-[8px] items-start " + className} data-node-id={nodeId}>
        <div className="tap bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center overflow-clip relative rounded-[26px] self-stretch shrink-0 w-[47px]" onClick={onLeft && ((e: any) => { e.stopPropagation(); onLeft(); })} data-toast={onLeft ? undefined : leftToast} data-name="Frame">
          <MaskIcon src={leftIcon} size={24} color="#959595" />
        </div>
        <a
          onClick={(e: any) => { e.stopPropagation(); if (!onTap) return; setFocused(true); clearTimeout(timer.current); timer.current = setTimeout(onTap, 260); }}
          className={"composer bg-[rgba(255,255,255,0.1)] content-stretch cursor-text flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[24px] py-[12px] relative rounded-[26px]" + (focused ? " is-focused" : "")}
          data-name="Frame">
          <div className="flex flex-row items-center self-stretch">
            <div className="h-full relative shrink-0 w-[21px]">
              <div className="absolute left-[-11px] size-[38px] top-[-8.5px]" data-name="image 4">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={mascot} />
              </div>
            </div>
          </div>
          <span className="caret" />
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.6)] text-left whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
            {placeholder}
          </p>
        </a>
      </div>
    );
  }


  /** Click handler for composer-like pills: show the focus state briefly, then follow the link. */
  const focusThen = (fn: () => void) => (e: any) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.classList.add("is-focused");
    setTimeout(fn, 260);
  };


  /**
   * Heart on an image: tapping toggles outline ↔ filled (Figma "heart" icon / the filled heart used on Likes).
   * It never navigates; only the top-bar heart opens Likes. data-toast="" keeps a parent card's toast from firing.
   */
  function LikeButton({ className = "", initial = false, nodeId, size = 16, inline = false }: { className?: string; initial?: boolean; nodeId?: string; size?: number; inline?: boolean }) {
    const [liked, setLiked] = useState(initial);
    const [pop, setPop] = useState(0);
    return (
      <div role="button" aria-pressed={liked} data-toast="" data-node-id={nodeId}
        onClick={(e: any) => { e.stopPropagation(); const v = !liked; setLiked(v); setPop(p => p + 1); (window as any).toast && (window as any).toast(v ? "Added to Likes" : "Removed from Likes"); }}
        className={"tap " + (inline ? "relative shrink-0 cursor-pointer" : "absolute") + " border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] rounded-[999px] size-[36px] " + className} data-name="Frame">
        <div key={pop} className={pop ? "like-pop" : ""}>
          <MaskIcon src={liked ? "assets/shared/heart-filled.svg" : "assets/shared/heart-outline.svg"} size={size} />
        </div>
      </div>
    );
  }

  /** Stops a tap on a nested control from also triggering a "tap anywhere" parent. */
  const stop = (fn: () => void) => (e: any) => { e.stopPropagation(); fn(); };

  (window as any).Lib = { animateSpring, SwipeCard, SwipeAway, LikeButton, Pager, DragCarousel, stop, MaskIcon, Composer, focusThen };
})();
