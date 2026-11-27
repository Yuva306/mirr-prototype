// OS-level surfaces: notification banner, home widgets, proactive chat, and their in-situ contexts.
// 230:4177 banner · 230:4188/4192/4204 widgets · 230:4216 proactive chat · 230:4222 home ctx · 230:4288 lock ctx
(() => {
const { DragCarousel, stop } = (window as any).Lib;
const imgMascot = "assets/Surfaces/83308.png";
const imgLook1 = "assets/Surfaces/6afd8.png";
const imgLook2 = "assets/Surfaces/7ec6d.png";
const imgLook3 = "assets/Surfaces/c34c8.png";
const imgWifi = "assets/Surfaces/c86b0.svg";
const imgDots3 = "assets/Surfaces/f56f1.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const blob = (vb: number, m: string) => ({ backgroundImage: `linear-gradient(180deg, rgba(255, 111, 183, 0.6) 0%, rgba(255, 111, 183, 0) 65.8%), url("data:image/svg+xml;utf8,<svg viewBox='0 0 ${vb} ${vb}' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(${m})'><stop stop-color='rgba(59,0,31,1)' offset='0.0417'/><stop stop-color='rgba(83,16,51,1)' offset='0.10599'/><stop stop-color='rgba(107,32,71,1)' offset='0.17027'/><stop stop-color='rgba(132,48,91,1)' offset='0.23456'/><stop stop-color='rgba(156,64,111,1)' offset='0.29885'/><stop stop-color='rgba(204,96,151,1)' offset='0.42742'/><stop stop-color='rgba(252,128,192,1)' offset='0.556'/><stop stop-color='rgba(253,164,148,1)' offset='0.706'/><stop stop-color='rgba(255,200,105,1)' offset='0.856'/></radialGradient></defs></svg>")` });

/* ---------- 230:4177 Lock Screen Notification Banner ---------- */
function Banner({ go, className = "size-full" }: any) {
  return (
    <div className={"bg-[rgba(20,20,20,0.94)] border border-[rgba(255,255,255,0.1)] border-solid overflow-clip relative rounded-[24px] " + className} data-node-id="230:4177" data-name="Lock Screen Notification Banner">
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[120px] items-start left-[-1px] overflow-clip px-[14px] py-[12px] top-[-1px] w-[360px]" data-node-id="230:4178" data-name="Frame">
        <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="230:4179" data-name="Frame">
          <div className="relative shrink-0 size-[28px]" data-node-id="230:4180" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgMascot} />
          </div>
          <div className="h-[48px] relative rounded-[10px] shrink-0 w-[36px]" data-node-id="230:4181" data-name="Frame">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgLook1} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-medium leading-[1.28] min-w-px relative text-[14px] text-white" data-node-id="230:4182" style={dm}>{`Ready for Priya's wedding? Your look's up.`}</p>
        </div>
        <div className="content-stretch cursor-pointer flex gap-[8px] items-center justify-end overflow-clip relative shrink-0 w-full p-[2px] -m-[2px]" data-node-id="230:4183" data-name="Frame">
          <a onClick={stop(() => go("forYou"))} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[14px] py-[7px] relative rounded-[16px] shrink-0" data-node-id="230:4184" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap" data-node-id="230:4185" style={dm}>Not now</p>
          </a>
          <a onClick={stop(() => go("product"))} className="tap bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip px-[14px] py-[7px] relative rounded-[16px] shrink-0" data-node-id="230:4186" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[#141414] text-[13px] text-left whitespace-nowrap" data-node-id="230:4187" style={dm}>See look</p>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- 230:4188 Home Widget - Small ---------- */
function WidgetSmall({ go, className = "size-full" }: any) {
  return (
    <a onClick={stop(() => go("forYou"))} className={"tap block cursor-pointer overflow-clip relative rounded-[28px] " + className} data-node-id="230:4188" style={blob(160, "0.48916 10.867 -14.34 0.16585 75.124 64.431")} data-name="Home Widget - Small">
      <div className="absolute content-stretch flex flex-col gap-[10px] items-center justify-center left-0 overflow-clip px-[16px] py-[20px] size-[160px] top-0" data-node-id="230:4189" data-name="Frame">
        <div className="relative shrink-0 size-[56px]" data-node-id="230:4190" data-name="Rectangle">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgMascot} />
        </div>
        <div className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[0] min-w-full relative shrink-0 text-[14px] text-center text-white w-[min-content]" data-node-id="230:4191" style={dm}>
          <p className="leading-[1.28] mb-0">2 days to</p>
          <p className="leading-[1.28]">Shaan’s reception</p>
        </div>
      </div>
    </a>
  );
}

/* ---------- 230:4192 Home Widget - Medium ---------- */
function WidgetMedium({ go, className = "size-full" }: any) {
  return (
    <a onClick={stop(() => go("product"))} className={"tap bg-[#111] block cursor-pointer overflow-clip relative rounded-[28px] " + className} data-node-id="230:4192" data-name="Home Widget - Medium">
      <div className="absolute content-stretch flex h-[160px] items-start left-0 overflow-clip top-0 w-[340px]" data-node-id="230:4193" data-name="Frame">
        <div className="h-[160px] relative rounded-bl-[28px] rounded-tl-[28px] shrink-0 w-[140px]" data-node-id="230:4194" data-name="Frame">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[28px] rounded-tl-[28px] size-full" src={imgLook1} />
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px overflow-clip pb-[16px] pt-[18px] px-[16px] relative" data-node-id="230:4195" data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[12px] py-[5px] relative rounded-[12px] shrink-0" data-node-id="230:4196" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap" data-node-id="230:4197" style={dm}>Priya’s Wedding</p>
          </div>
          <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.2] min-w-full relative shrink-0 text-[16px] text-left text-white w-[min-content]" data-node-id="230:4198" style={dm}>{`Today's look is ready`}</p>
          <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:4199" data-name="Frame" />
          <div className="h-[5px] relative shrink-0 w-[27px]" data-node-id="230:4200" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDots3} />
          </div>
        </div>
      </div>
    </a>
  );
}

/* ---------- 230:4204 Home Widget - Large (thumbnails = draggable carousel) ---------- */
function WidgetLarge({ go, className = "size-full", second = imgLook2 }: any) {
  return (
    <div className={"bg-[#111] block overflow-clip relative rounded-[28px] " + className} data-node-id="230:4204" data-name="Home Widget - Large">
      <div className="absolute content-stretch flex flex-col gap-[14px] h-[360px] items-start left-0 overflow-clip p-[16px] top-0 w-[340px]" data-node-id="230:4205" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.24] relative shrink-0 text-[16px] text-left text-white w-full" data-node-id="230:4206" style={dm}>
          Your looks this week
        </p>
        <DragCarousel className="relative shrink-0 w-full cursor-grab">
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[308px]" data-node-id="230:4207" data-name="Frame">
            {[imgLook1, second, imgLook3].map((src, i) => (
              <div key={i} onClick={() => go("likes")} className="tap cursor-pointer flex-[1_0_0] h-[220px] min-w-px relative rounded-[14px]" data-name="Frame">
                <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={src} />
              </div>
            ))}
          </div>
        </DragCarousel>
        <div className="content-stretch cursor-pointer flex gap-[10px] items-start overflow-clip relative shrink-0 w-full p-[2px] -m-[2px]" data-node-id="230:4211" data-name="Frame">
          <div onClick={stop(() => go("chatLanding"))} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[18px] py-[10px] relative rounded-[20px] shrink-0" data-node-id="230:4212" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap" data-node-id="230:4213" style={dm}>Ask Mirr</p>
          </div>
          <div onClick={stop(() => go("yourStyles"))} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[18px] py-[10px] relative rounded-[20px] shrink-0" data-node-id="230:4214" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap" data-node-id="230:4215" style={dm}>See wardrobe</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 230:4216 Proactive Chat Notification ---------- */
function ProactiveChat({ go, className = "size-full" }: any) {
  return (
    <a onClick={stop(() => go("chatMid"))} className={"tap bg-[#111] block cursor-pointer overflow-clip relative rounded-[24px] " + className} data-node-id="230:4216" data-name="Proactive Chat Notification">
      <div className="absolute content-stretch flex gap-[10px] h-[120px] items-start left-0 overflow-clip px-[14px] py-[16px] top-0 w-[360px]" data-node-id="230:4217" data-name="Frame">
        <div className="overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:4218" style={blob(36, "0.11006 2.445 -3.2264 0.037316 16.903 14.497")} data-name="Frame">
          <div className="absolute left-[6px] size-[24px] top-[6px]" data-node-id="230:4219" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgMascot} />
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip px-[14px] py-[12px] relative rounded-[18px]" data-node-id="230:4220" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-medium leading-[1.32] relative shrink-0 text-[14px] text-left text-white w-full" data-node-id="230:4221" style={dm}>
            Want me to put together a look for tonight’s dinner?
          </p>
        </div>
      </div>
    </a>
  );
}

/* ---------- 230:4222 Context - Home Screen (widgets live in place) ---------- */
function HomeContext({ go }: any) {
  return (
    <div className="block relative size-full overflow-hidden" data-node-id="230:4222" style={{ backgroundImage: "linear-gradient(90deg, rgba(10, 10, 11, 0.55) 0%, rgba(10, 10, 11, 0.55) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 393 852' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.2015 57.866 -35.222 0.88314 184.52 343.1)'><stop stop-color='rgba(59,0,31,1)' offset='0.0417'/><stop stop-color='rgba(70,11,40,1)' offset='0.17027'/><stop stop-color='rgba(81,23,48,1)' offset='0.29885'/><stop stop-color='rgba(102,46,66,1)' offset='0.556'/><stop stop-color='rgba(77,56,51,1)' offset='0.856'/></radialGradient></defs></svg>\")" }} data-name="Context - Home Screen (Widgets in Place)">
      <div className="absolute content-stretch flex h-[44px] items-center justify-between left-0 overflow-clip pb-[6px] pt-[14px] px-[24px] top-0 w-[393px]" data-node-id="230:4223" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.2] relative shrink-0 text-[15px] text-left text-white whitespace-nowrap" data-node-id="230:4224" style={dm}>9:41</p>
        <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="230:4225" data-name="Frame">
          <div className="content-stretch flex gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="230:4226" data-name="Frame">
            {[4, 6, 8, 10].map(h => <div key={h} className="bg-white relative rounded-[1px] shrink-0 w-[3px]" style={{ height: h }} data-name="Rectangle" />)}
          </div>
          <div className="h-[13px] relative shrink-0 w-[14px]" data-node-id="230:4231" data-name="Vector">
            <div className="absolute inset-[-3.85%_-4.56%_-6.18%_-4.56%]">
              <img alt="" className="block max-w-none size-full" src={imgWifi} />
            </div>
          </div>
          <div className="border border-[rgba(255,255,255,0.6)] border-solid h-[12px] relative rounded-[3px] shrink-0 w-[24px]" data-node-id="230:4232" data-name="Frame">
            <div className="absolute bg-white h-[8px] left-px rounded-[1.5px] top-px w-[19px]" data-node-id="230:4233" data-name="Rectangle" />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[18px] h-[718px] items-start left-0 overflow-clip pt-[16px] px-[20px] top-[44px] w-[393px]" data-node-id="230:4234" data-name="Frame">
        <div className="content-stretch flex gap-[21px] items-start overflow-clip relative shrink-0" data-node-id="230:4235" data-name="Frame">
          {["#fa8c54", "#598cfa", "#73cc8c", "#d966bf"].map(c => <div key={c} className="relative rounded-[14.72px] shrink-0 size-[64px]" style={{ background: c }} data-name="Frame" />)}
        </div>
        <div className="content-stretch flex gap-[21px] items-start overflow-clip relative shrink-0 p-[2px] -m-[2px]" data-node-id="230:4240" data-name="Frame">
          <WidgetSmall go={go} className="shrink-0 size-[160px]" />
          <div className="content-stretch flex flex-col gap-[21px] items-start overflow-clip relative shrink-0" data-node-id="230:4245" data-name="Frame">
            <div className="content-stretch flex gap-[21px] items-start overflow-clip relative shrink-0" data-node-id="230:4246" data-name="Frame">
              <div className="bg-[#e5cc4d] relative rounded-[14.72px] shrink-0 size-[64px]" data-name="Frame" />
              <div className="bg-[#66e5d9] relative rounded-[14.72px] shrink-0 size-[64px]" data-name="Frame" />
            </div>
            <div className="content-stretch flex gap-[21px] items-start overflow-clip relative shrink-0" data-node-id="230:4249" data-name="Frame">
              <div className="bg-[#b280f2] relative rounded-[14.72px] shrink-0 size-[64px]" data-name="Frame" />
              <div className="bg-[#f29980] relative rounded-[14.72px] shrink-0 size-[64px]" data-name="Frame" />
            </div>
          </div>
        </div>
        <WidgetMedium go={go} className="h-[160px] shrink-0 w-[340px]" />
        <WidgetLarge go={go} className="h-[360px] shrink-0 w-[340px]" second={imgLook2} />
      </div>
      <div className="absolute bg-[rgba(255,255,255,0.12)] h-[78px] left-[12px] overflow-clip rounded-[32px] top-[756px] w-[369px]" data-node-id="230:4276" data-name="Frame">
        <div className="absolute content-stretch flex gap-[24px] h-[78px] items-center justify-center left-0 overflow-clip px-[20px] top-0 w-[369px]" data-node-id="230:4277" data-name="Frame">
          {["#f2f2f2", "#3380f2", "#f24d66", "#4d4d54"].map(c => <div key={c} className="relative rounded-[12.42px] shrink-0 size-[54px]" style={{ background: c }} data-name="Frame" />)}
        </div>
      </div>
      <ProactiveChat go={go} className="absolute h-[120px] left-[16px] top-[54px] w-[361px] notif-drop" />
    </div>
  );
}

/* ---------- 230:4288 Context - Lock Screen (banner in place) ---------- */
function LockContext({ go }: any) {
  return (
    <div className="bg-[#111] block relative size-full" data-node-id="230:4288" data-name="Context - Lock Screen (Notification in Place)">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans'] font-light leading-none left-[196.5px] text-[72px] text-center text-white top-[90px] w-[393px]" data-node-id="230:4289" style={dm}>9:41</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans'] font-medium leading-[1.3] left-[196.5px] text-[16px] text-[rgba(255,255,255,0.75)] text-center top-[164px] w-[393px]" data-node-id="230:4290" style={dm}>Saturday, 28 November</p>
      <Banner go={go} className="absolute h-[120px] left-[16px] top-[245px] w-[361px] notif-drop" />
      <div className="absolute bg-[rgba(255,255,255,0.16)] left-[32px] rounded-[999px] size-[52px] top-[744px]" data-node-id="230:4302" data-name="Frame" />
      <div className="absolute bg-[rgba(255,255,255,0.16)] left-[309px] rounded-[999px] size-[52px] top-[744px]" data-node-id="230:4303" data-name="Frame" />
      <div className="absolute bg-[rgba(255,255,255,0.4)] h-[5px] left-[129.5px] rounded-[100px] top-[832px] w-[134px]" data-node-id="230:4304" data-name="Rectangle" />
    </div>
  );
}

/** Isolated component frames (their native Figma size), centred on a neutral stage. */
const stage = (el: any, w: number, h: number) => (
  <div className="size-full bg-[#0a0a0b] flex items-center justify-center">
    <div className="relative" style={{ width: w, height: h }}>{el}</div>
  </div>
);

const S = (window as any).Screens;
S.ctxHome = HomeContext;
S.ctxLock = LockContext;
S.lockBanner = ({ go }: any) => stage(<Banner go={go} />, 360, 120);
S.widgetSmall = ({ go }: any) => stage(<WidgetSmall go={go} />, 160, 160);
S.widgetMedium = ({ go }: any) => stage(<WidgetMedium go={go} />, 340, 160);
S.widgetLarge = ({ go }: any) => stage(<WidgetLarge go={go} />, 340, 360);
S.proactiveChat = ({ go }: any) => stage(<ProactiveChat go={go} />, 360, 120);
})();
