// 230:3319 — Suggested Styles card: swipe-to-rate sheet over the For You feed.
(() => {
const { useRef, useState } = React;
const SLOTS = [{ y: 0, s: 1, o: 1 }, { y: -10, s: 0.9, o: 0.3 }, { y: -16.75, s: 0.81, o: 0.3 }];
const { SwipeCard, MaskIcon, stop } = (window as any).Lib;
const imgImage17 = "assets/Suggested/620fd.png";
const imgImage16 = "assets/Suggested/2674d.png";
const imgImage15 = "assets/Suggested/3aa15.png";
const imgRectangle381 = "assets/Suggested/4e32d.svg";
const imgRectangle383 = "assets/Suggested/2bd5f.svg";
const imgRectangle385 = "assets/Suggested/9f554.svg";
const imgRectangle386 = "assets/Suggested/6b8e3.svg";
const imgRectangle387 = "assets/Suggested/857f0.svg";
const imgRectangle388 = "assets/Suggested/3052c.svg";
const imgRectangle389 = "assets/Suggested/0779a.svg";
const imgRectangle390 = "assets/Suggested/73215.svg";
const imgRectangle391 = "assets/Suggested/86a08.svg";
const imgRectangle392 = "assets/Suggested/13885.svg";
const imgRectangle393 = "assets/Suggested/cb5b0.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

function Indicator({ className }: { className?: string }) {
  return (
    <div className={className || "h-[34px] relative w-[390px]"} data-node-id="174:6003">
      <div className="-translate-x-1/2 absolute bg-white bottom-[8px] h-[5px] left-1/2 rounded-[100px] w-[134px]" data-node-id="174:6004" data-name="Home Indicator" />
    </div>
  );
}

/** Scaled icon used inside the two faded back cards (Figma emits fractional mask offsets for these). */
function SmallIcon({ src, size, pos, msize, color = "var(--color-text-on-accent,white)", off }: any) {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon">
      <div className="content-stretch flex items-center relative shrink-0">
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <div className="-translate-x-1/2 -translate-y-1/2 absolute mask-alpha mask-intersect mask-no-clip mask-no-repeat"
            style={{ width: size, height: size, left: `calc(50% - ${off}px)`, top: `calc(50% - ${off}px)`, background: color, maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")`, maskPosition: pos, WebkitMaskPosition: pos, maskSize: msize, WebkitMaskSize: msize }} />
        </div>
      </div>
    </div>
  );
}

function BackCard({ s, title, img, icons, nodeId, onDown, onUp, onCart }: any) {
  // s = scale factor of this back card relative to the front card (0.81 / 0.9)
  const r = (n: number) => `${+(n * s).toFixed(3)}px`;
  return (
    <div className="bg-[#111] border-solid content-stretch flex flex-col items-center overflow-clip relative size-full" data-name={nodeId}
      style={{ borderWidth: r(0.5), borderColor: "rgba(255,255,255,0.2)", gap: r(24), padding: r(24), borderRadius: r(28), boxShadow: `0px ${r(4)} ${r(16)} 0px rgba(0,0,0,0.4)` }}>
      <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-white whitespace-nowrap" style={{ ...dm, fontSize: r(24) }}>{title}</p>
      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px overflow-clip relative w-full" style={{ gap: r(24), borderRadius: r(24) }}>
        <div className="flex-[1_0_0] h-full min-w-px relative">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div data-toast="Look saved to your photos" className="tap absolute border-solid content-stretch flex items-center justify-center overflow-clip" style={{ borderWidth: r(1), borderColor: "rgba(255,255,255,0.4)", left: r(9), top: r(8), padding: r(8), borderRadius: r(999), width: r(36), height: r(36) }}>
          <SmallIcon {...icons[0]} />
        </div>
      </div>
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
        <div onClick={onCart && stop(onCart)} className="tap cursor-pointer bg-[rgba(255,255,255,0.07)] border-solid content-stretch flex items-center justify-center overflow-clip relative shrink-0" style={{ borderWidth: r(1), borderColor: "rgba(255,255,255,0.18)", gap: r(12), padding: `${r(8)} ${r(12)}`, borderRadius: r(26) }}>
          <SmallIcon {...icons[1]} color="#959595" />
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[rgba(255,255,255,0.45)] whitespace-nowrap" style={{ ...dm, fontSize: r(15) }}>Add to cart</p>
        </div>
        {[icons[2], icons[3]].map((ic: any, i: number) => (
          <div key={i} onClick={stop(() => (i === 0 ? onDown : onUp) && (i === 0 ? onDown : onUp)())} className="tap cursor-pointer border-solid content-stretch flex items-center justify-center overflow-clip relative shrink-0" style={{ borderWidth: r(1), borderColor: "rgba(255,255,255,0.4)", padding: r(8), borderRadius: r(999), width: r(36), height: r(36) }}>
            <SmallIcon {...ic} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Suggested({ go }: { go: (r: string) => void }) {
  const card = useRef<any>(null);
  const [rated, setRated] = useState(0);
  const ForYou = (window as any).Screens.forYou;
  const fling = (dir: string) => card.current && card.current.fling(dir);
  const next = () => setRated(n => { if (n + 1 >= cards.length) setTimeout(() => go("forYou"), 120); return n + 1; });
  const i23 = (src: string) => ({ src, size: 12.96, pos: "0.479px 0.48px", msize: "12.985px 12.96px", off: 0.48 });
  const i22 = (src: string) => ({ src, size: 14.4, pos: "0.201px 0.2px", msize: "14.436px 14.4px", off: 0.2 });
  // Back cards are the Figma nodes at their native 90% / 81% size; scaling them back up gives the full-size card.
  const native = (k: number, el: any) => (
    <div style={{ width: 302 * k, height: 517 * k, transform: `scale(${1 / k})`, transformOrigin: "0 0" }}>{el}</div>
  );
  const cards = [
    { key: "trendy", render: (fling: any) => (
            <div className="bg-[#111] border-[0.5px] border-[rgba(255,255,255,0.2)] border-solid content-stretch flex flex-col gap-[16px] size-full items-center overflow-clip pb-[16px] rounded-[28px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] cursor-grab" data-node-id="230:3436" data-name="21">
              <div className="content-stretch flex flex-[1_0_0] items-center min-h-px relative rounded-[24px] w-full" data-node-id="230:3437">
                <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative rounded-[24px]" data-node-id="230:3438">
                  <div className="aspect-[736/1104] flex-[1_0_0] min-w-px relative" data-node-id="230:3439" data-name="image 15">
                    <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="230:3440" style={dm}>
                Trendy in Office
              </p>
              <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-node-id="230:3441">
                <div onClick={stop(() => fling("left"))} className="tap cursor-pointer content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:3442" data-name="Frame">
                  <MaskIcon src={imgRectangle381} size={16} color="#959595" />
                </div>
                <div onClick={stop(() => fling("right"))} className="tap cursor-pointer content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:3444" data-name="Frame">
                  <MaskIcon src={imgRectangle383} size={16} color="#959595" />
                </div>
              </div>
            </div>
    ) },
    { key: "brunch", render: (fling: any) => native(0.9,
      <BackCard s={0.9} title="Brunch Mood" img={imgImage16} nodeId="22" onDown={() => fling("left")} onUp={() => fling("right")} onCart={() => go("cart")}
        icons={[i22(imgRectangle389), { src: imgRectangle390, size: 18, pos: "0px 0px", msize: "18.044px 18px", off: 0 }, i22(imgRectangle391), i22(imgRectangle392)]} />) },
    { key: "dayout", render: (fling: any) => native(0.81,
      <BackCard s={0.81} title={`Dayout `} img={imgImage17} nodeId="23" onDown={() => fling("left")} onUp={() => fling("right")} onCart={() => go("cart")}
        icons={[i23(imgRectangle385), { src: imgRectangle386, size: 16.2, pos: "0.1px 0.1px", msize: "16.23px 16.2px", off: 0.1 }, i23(imgRectangle387), i23(imgRectangle388)]} />) },
  ];
  return (
    <div className="relative size-full overflow-hidden" data-node-id="230:3319" data-name="Landing">
      <div className="absolute inset-0 pointer-events-none isolate"><ForYou go={go} live={false} /></div>
      <div className="absolute bg-[rgba(0,0,0,0.7)] h-[800px] left-0 top-0 w-[360px] sheet-dim" data-node-id="230:3405" />
      <div className="absolute h-[658px] left-0 rounded-tl-[36px] rounded-tr-[36px] top-[142px] w-[360px] sheet-up" data-node-id="230:3406" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 360 658' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.10000000149011612'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.398 32.9 -30.401 18.828 186.02 329)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(0,0,0,0.5)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(-54.94392928384943deg, rgba(237, 210, 255, 0.4) 16.049%, rgba(70, 41, 89, 0.4) 50.938%, rgba(17, 86, 172, 0.4) 84.785%), linear-gradient(148.2288798029787deg, rgb(237, 210, 255) 0.84607%, rgb(70, 41, 89) 51.175%, rgb(17, 86, 172) 100%)" }}>
        {/* 230:3407 — the stack. Slot 0 = front card (230:3436), slot 1 = 230:3422 (90%, 30% opacity),
            slot 2 = 230:3408 (81%, 30% opacity). Rating the front card promotes the others with a spring. */}
        <div className="absolute contents" data-node-id="230:3407">
          {cards.map((c, i) => {
            const slot = i - rated;
            if (slot < 0) return null;
            const sl = SLOTS[Math.min(slot, SLOTS.length - 1)];
            const isTop = slot === 0;
            return (
              <div key={c.key} className="absolute inset-[108px_29px_33px_29px] deck-slot"
                style={{ transform: `translate3d(0,${sl.y}px,0) scale(${sl.s})`, opacity: sl.o, zIndex: 10 - slot, pointerEvents: isTop ? "auto" : "none" }}>
                <SwipeCard ref={isTop ? card : undefined} className="size-full" onExit={next}>
                  {c.render(fling)}
                </SwipeCard>
              </div>
            );
          })}
        </div>
        <a onClick={() => go("forYou")} className="tap absolute bg-[rgba(17,17,17,0.7)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[162px] overflow-clip p-[8px] rounded-[999px] size-[36px] top-[-66px]" data-node-id="230:3446" data-name="Frame">
          <MaskIcon src={imgRectangle393} size={16} />
        </a>
        <Indicator className="-translate-x-1/2 absolute flex h-[34px] items-center justify-center left-1/2 top-0 w-[390px]" />
        <div className="-translate-x-1/2 -translate-y-full [word-break:break-word] absolute flex flex-col font-['DM_Sans'] font-light justify-end leading-[0] left-1/2 text-[14px] text-center text-white top-[66px] w-[302px]" data-node-id="230:3449" style={dm}>
          <p className="leading-[1.12] mb-0">Like this look?</p>
          <p className="leading-[1.12]">Swipe right to get more suggestions like this.</p>
        </div>
      </div>
    </div>
  );
}
(window as any).Screens.suggested = Suggested;
})();
