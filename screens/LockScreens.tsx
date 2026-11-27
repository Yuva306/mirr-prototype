// 230:4134 / 230:4149 / 230:4163 — Lock-screen nudges, swipeable between the 3 variants.
(() => {
const { useState } = React;
const { Pager } = (window as any).Lib;
const imgWardrobeBg = "assets/LockScreens/cce5b.svg";
const imgDots = "assets/LockScreens/548ce.svg";
const imgWeatherPhoto = "assets/LockScreens/6afd8.png";
const imgMoon = "assets/LockScreens/01dbd.svg";
const imgInspoPhoto = "assets/LockScreens/7ec6d.png";
const imgBookmark = "assets/LockScreens/67e84.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

/**
 * The 30×6 page-dot indicator (node "Frame" e.g. 230:4144). Figma exports it as one static SVG with the
 * middle dot active; here the same three dots are drawn so the active one follows the pager.
 */
function Dots({ active, top }: { active: number; top: number }) {
  return (
    <div className="absolute h-[6px] left-[165px] w-[30px] flex justify-between" style={{ top }} data-name="Frame" data-dots-src={imgDots}>
      {[0, 1, 2].map(i => (
        <span key={i} className="block size-[6px] rounded-full transition-colors duration-300" style={{ background: i === active ? "#fff" : "rgba(255,255,255,0.35)" }} />
      ))}
    </div>
  );
}

const Clock = ({ ids }: { ids: [string, string] }) => (
  <>
    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans'] font-light leading-none left-[180px] text-[64px] text-center text-white top-[64px] w-[360px]" data-node-id={ids[0]} style={dm}>9:41</p>
    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans'] font-medium leading-[1.3] left-[180px] text-[15px] text-[rgba(255,255,255,0.75)] text-center top-[132px] w-[360px]" data-node-id={ids[1]} style={dm}>Saturday, 28 November</p>
  </>
);
const HomeBar = () => <div className="absolute bg-[rgba(255,255,255,0.4)] h-[5px] left-[113px] rounded-[100px] top-[772px] w-[134px]" data-name="Rectangle" />;

function Wardrobe({ go, active }: any) {
  return (
    <a onClick={() => go("forYou")} className="bg-[#111] block cursor-pointer relative size-full" data-node-id="230:4134" data-name="Lock Screen - Wardrobe Gap Nudge">
      <div className="absolute h-[800px] left-0 top-0 w-[360px]" data-node-id="230:4135" data-name="Frame">
        <img alt="" draggable={false} className="absolute block inset-0 max-w-none size-full" src={imgWardrobeBg} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.55)] h-[220px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360px]" data-node-id="230:4138" data-name="Rectangle" />
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] h-[420px] left-0 to-[rgba(0,0,0,0.88)] top-[380px] via-[55%] via-[rgba(0,0,0,0.55)] w-[360px]" data-node-id="230:4139" data-name="Rectangle" />
      <Clock ids={["230:4140", "230:4141"]} />
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-medium leading-[1.3] left-[24px] text-[14px] text-[rgba(255,255,255,0.65)] text-left top-[560px] w-[312px]" data-node-id="230:4142" style={dm}>
        Thinking Saturday?
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-extrabold leading-[1.16] left-[24px] text-[28px] text-left text-white top-[584px] w-[312px]" data-node-id="230:4143" style={dm}>{`You don't have a block heel yet.`}</p>
      <Dots active={active} top={668} />
      <HomeBar />
    </a>
  );
}

function Weather({ go, active }: any) {
  return (
    <a onClick={() => go("product")} className="block cursor-pointer relative size-full" data-node-id="230:4149" data-name="Lock Screen - Weather Nudge">
      <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWeatherPhoto} />
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.55)] h-[220px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360px]" data-node-id="230:4150" data-name="Rectangle" />
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] h-[460px] left-0 to-[rgba(0,0,0,0.88)] top-[340px] via-[55%] via-[rgba(0,0,0,0.55)] w-[360px]" data-node-id="230:4151" data-name="Rectangle" />
      <Clock ids={["230:4152", "230:4153"]} />
      <div className="absolute left-[24px] size-[32px] top-[560px]" data-node-id="230:4154" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMoon} />
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-medium leading-[1.3] left-[24px] text-[14px] text-[rgba(255,255,255,0.55)] text-left top-[600px] w-[312px]" data-node-id="230:4156" style={dm}>
        Cooling down tonight
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-extrabold leading-[1.16] left-[24px] text-[24px] text-left text-white top-[624px] w-[312px]" data-node-id="230:4157" style={dm}>
        Layer up for the evening
      </p>
      <Dots active={active} top={672} />
      <HomeBar />
    </a>
  );
}

function Inspiration({ go, active }: any) {
  return (
    <a onClick={() => go("likes")} className="block cursor-pointer relative size-full" data-node-id="230:4163" data-name="Lock Screen - Saved Inspiration Nudge">
      <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgInspoPhoto} />
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.55)] h-[220px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360px]" data-node-id="230:4164" data-name="Rectangle" />
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] h-[420px] left-0 to-[rgba(0,0,0,0.88)] top-[380px] via-[55%] via-[rgba(0,0,0,0.55)] w-[360px]" data-node-id="230:4165" data-name="Rectangle" />
      <Clock ids={["230:4166", "230:4167"]} />
      <div className="absolute left-[24px] size-[32px] top-[515px]" data-node-id="230:4168" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark} />
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-medium leading-[1.3] left-[24px] text-[14px] text-[rgba(255,255,255,0.65)] text-left top-[555px] w-[312px]" data-node-id="230:4170" style={dm}>
        From your saved looks
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans'] font-extrabold leading-[1.16] left-[24px] text-[28px] text-left text-white top-[579px] w-[312px]" data-node-id="230:4171" style={dm}>
        Based on something you saved
      </p>
      <Dots active={active} top={663} />
      <HomeBar />
    </a>
  );
}

function LockPager({ go, start }: { go: (r: string) => void; start: number }) {
  const [i, setI] = useState(start);
  return <Pager index={i} onIndex={setI} pages={[<Wardrobe go={go} active={i} />, <Weather go={go} active={i} />, <Inspiration go={go} active={i} />]} />;
}

const S = (window as any).Screens;
S.lockWardrobe = ({ go }: any) => <LockPager go={go} start={0} />;
S.lockWeather = ({ go }: any) => <LockPager go={go} start={1} />;
S.lockInspiration = ({ go }: any) => <LockPager go={go} start={2} />;
})();
