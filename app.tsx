// Prototype shell: route table (state machine), device frame, screen transitions, entry-point navigator.
(() => {
const { useState, useEffect, useRef, useCallback } = React;
const S = (window as any).Screens;

type Route = { id: string; label: string; node: string; w?: number; h?: number };
const GROUPS: { title: string; routes: Route[] }[] = [
  { title: "Onboarding", routes: [
    { id: "splash", label: "1. Splash", node: "230:3238" },
    { id: "model", label: "2. Who’s our model?", node: "230:3214" },
    { id: "consent", label: "3. Your data, your control", node: "230:3185" },
    { id: "style", label: "4. Show us what you like", node: "230:3245" },
    { id: "connect", label: "5. Connect your inspirations", node: "230:3263" },
    { id: "lockOn", label: "6. Turn on Smart LockScreen", node: "230:3296" },
  ] },
  { title: "App", routes: [
    { id: "suggested", label: "Suggested Styles card", node: "230:3319" },
    { id: "forYou", label: "For You", node: "230:3450" },
    { id: "product", label: "Product Details", node: "230:3665" },
    { id: "chatLanding", label: "AI Chat – Landing", node: "230:3844" },
    { id: "chatMid", label: "AI Chat – Midchat", node: "230:3872" },
    { id: "chatFootwear", label: "AI Chat – Footwear", node: "240:958" },
    { id: "chatHistory", label: "Chat history", node: "230:3813" },
    { id: "trialRoom", label: "Trial Room", node: "230:3732" },
    { id: "cart", label: "Cart", node: "230:3942" },
    { id: "likes", label: "Likes", node: "230:3999" },
    { id: "orderConfirmed", label: "Order Confirmed", node: "240:949" },
    { id: "yourStyles", label: "Your Styles", node: "230:3536" },
  ] },
  { title: "Settings", routes: [
    { id: "settings", label: "Settings", node: "230:3603" },
    { id: "setNotifications", label: "Notifications", node: "240:984" },
    { id: "setUnits", label: "Units & Measurements", node: "240:993" },
    { id: "setLanguage", label: "Language", node: "240:1002" },
    { id: "setConnectors", label: "Connectors", node: "240:1011" },
    { id: "setHelp", label: "Help Center", node: "240:1020" },
    { id: "setPrivacy", label: "Privacy Policy", node: "240:1029" },
    { id: "setTerms", label: "Terms of Service", node: "240:1038" },
  ] },
  { title: "Lock Screen", routes: [
    { id: "ctxLock", label: "Lock Screen (notification)", node: "230:4288", w: 393, h: 852 },
    { id: "lockWardrobe", label: "Nudge – Wardrobe Gap", node: "230:4134" },
    { id: "lockWeather", label: "Nudge – Weather", node: "230:4149" },
    { id: "lockInspiration", label: "Nudge – Saved Inspiration", node: "230:4163" },
    { id: "lockBanner", label: "Notification Banner (card)", node: "230:4177" },
  ] },
  { title: "Home Screen", routes: [
    { id: "ctxHome", label: "Home Screen (widgets)", node: "230:4222", w: 393, h: 852 },
    { id: "widgetSmall", label: "Widget – Small", node: "230:4188" },
    { id: "widgetMedium", label: "Widget – Medium", node: "230:4192" },
    { id: "widgetLarge", label: "Widget – Large", node: "230:4204" },
    { id: "proactiveChat", label: "Proactive Chat (card)", node: "230:4216" },
  ] },
];
const ROUTES: Record<string, Route> = {};
GROUPS.forEach(g => g.routes.forEach(r => (ROUTES[r.id] = r)));
const START = "splash";

const fromHash = () => {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  return ROUTES[h] ? h : START;
};

/** Fits the phone (native Figma frame size) into the window and publishes the scale for drag math. */
function useFit(w: number, h: number) {
  const calc = () => {
    const narrow = innerWidth <= 760;
    const availW = narrow ? innerWidth : innerWidth - 300;
    const availH = narrow ? innerHeight : innerHeight - 48;
    return Math.min(narrow ? 10 : 1, availW / w, availH / h);
  };
  const [s, setS] = useState(calc);
  useEffect(() => {
    const on = () => setS(calc());
    on(); addEventListener("resize", on);
    return () => removeEventListener("resize", on);
  }, [w, h]);
  (window as any).__deviceScale = s;
  return s;
}

type Layer = { key: number; route: string; cls: string };

function App() {
  const [layers, setLayers] = useState<Layer[]>(() => [{ key: 0, route: fromHash(), cls: "" }]);
  const stack = useRef<string[]>([fromHash()]);
  const seq = useRef(1);
  const current = layers[layers.length - 1].route;
  const meta = ROUTES[current];
  const w = meta.w || 360, h = meta.h || 800;
  const scale = useFit(w, h);

  const go = useCallback((to: string, opts: { replace?: boolean; jump?: boolean } = {}) => {
    if (!ROUTES[to] || !S[to]) { console.warn("Unknown route", to); return; }
    const st = stack.current;
    const from = st[st.length - 1];
    if (to === from) return;
    let kind = "push";
    if (opts.jump) { kind = "fade"; stack.current = [to]; }
    else if (st.length > 1 && st[st.length - 2] === to) { kind = "pop"; st.pop(); }
    else { st.push(to); if (st.length > 40) st.shift(); }
    // swaps between differently sized frames (contexts) or into/out of OS surfaces read better as a fade
    const fa = ROUTES[from], fb = ROUTES[to];
    if ((fa.w || 360) !== (fb.w || 360)) kind = "fade";
    const key = seq.current++;
    setLayers(prev => {
      const top = prev[prev.length - 1];
      return [{ ...top, cls: "exit-" + kind }, { key, route: to, cls: "enter-" + kind }];
    });
    history.replaceState(null, "", "#" + to);
    setTimeout(() => setLayers(prev => prev.filter(l => l.key === key).map(l => ({ ...l, cls: "" }))), 460);
  }, []);

  useEffect(() => {
    const on = () => { const r = fromHash(); if (r !== stack.current[stack.current.length - 1]) go(r, { jump: true }); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, [go]);

  // Feedback toasts: any element with data-toast="…" (a tap with no screen behind it) shows its message.
  // Native listener on the device runs before React's root listener, so it also stops "tap anywhere" parents.
  const deviceRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const toastTimer = useRef<any>(0);
  const showToast = useCallback((msg: string) => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), msg });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);
  (window as any).toast = showToast;
  useEffect(() => {
    const el = deviceRef.current;
    if (!el) return;
    const on = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("[data-toast]") as HTMLElement | null;
      if (!t || !t.dataset.toast) return;
      e.stopPropagation();
      if ((window as any).__justDragged) return;
      showToast(t.dataset.toast);
    };
    el.addEventListener("click", on);
    return () => el.removeEventListener("click", on);
  }, [showToast]);
  useEffect(() => setToast(null), [current]);

  const jump = (r: string) => go(r, { jump: true });
  const screenGo = (r: string) => go(r);

  return (
    <div className="stage">
      <nav className="nav-panel" aria-label="Prototype navigator">
        <h1>Mirr prototype</h1>
        <p className="sub">Built from Figma “Inmobi - Prototype”. Tap through the phone, or jump to any screen / OS surface below.</p>
        <button className="restart" onClick={() => go(START, { jump: true })}>Restart from Splash</button>
        {GROUPS.map(g => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            {g.routes.map(r => (
              <button key={r.id} className={r.id === current ? "active" : ""} onClick={() => jump(r.id)} title={`Figma node ${r.node}`}>{r.label}</button>
            ))}
          </div>
        ))}
      </nav>
      <select className="nav-select" value={current} onChange={(e: any) => jump(e.target.value)}>
        {GROUPS.map(g => (
          <optgroup key={g.title} label={g.title}>
            {g.routes.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
          </optgroup>
        ))}
      </select>
      <div className="device-shell" style={{ width: w * scale, height: h * scale }}>
        <div ref={deviceRef} className="device" style={{ width: w, height: h, transform: `scale(${scale})`, borderRadius: innerWidth <= 760 ? 0 : 44 / scale }}>
          {layers.map(l => {
            const Screen = S[l.route];
            return (
              <div key={l.key} className={"screen-layer " + l.cls} data-route={l.route}>
                <Screen go={screenGo} />
              </div>
            );
          })}
          {toast && <div key={toast.id} className="proto-toast" role="status">{toast.msg}</div>}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
})();
