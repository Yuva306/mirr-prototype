// 230:3238 — 1. Splash
(() => {
const imgImage4 = "assets/Splash/3e27d.png";

function Splash({ go }: { go: (r: string) => void }) {
  return (
    <div onClick={() => go("model")} className="bg-[#111] content-stretch cursor-pointer flex flex-col gap-[24px] items-center justify-center pb-[48px] px-[8px] relative size-full" data-node-id="230:3238" data-name="02 Onboarding - Profile">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center justify-center min-h-px relative rounded-bl-[36px] rounded-br-[36px] w-full" data-node-id="230:3239" style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 111, 183, 0.6) 0%, rgba(255, 111, 183, 0) 65.832%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 678' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.05 46.05 -30.831 0.70298 161.5 273)'><stop stop-color='rgba(59,0,31,1)' offset='0.041654'/><stop stop-color='rgba(83,16,51,1)' offset='0.10597'/><stop stop-color='rgba(107,32,71,1)' offset='0.17029'/><stop stop-color='rgba(132,48,91,1)' offset='0.2346'/><stop stop-color='rgba(156,64,111,1)' offset='0.29892'/><stop stop-color='rgba(204,96,151,1)' offset='0.42755'/><stop stop-color='rgba(252,127,192,1)' offset='0.55618'/><stop stop-color='rgba(253,164,148,1)' offset='0.70598'/><stop stop-color='rgba(255,200,105,1)' offset='0.85577'/></radialGradient></defs></svg>\")" }}>
        <div className="relative shrink-0 size-[246px]" data-node-id="230:3240" data-name="image 4">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
        </div>
        <div className="content-stretch flex items-center justify-center pt-[16px] relative shrink-0 w-full" data-node-id="230:3241">
          <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-center text-white" data-node-id="230:3242" style={{ fontVariationSettings: '"opsz" 14' }}>
            <p className="leading-[1.12] mb-0">Meet Mirr,</p>
            <p className="leading-[1.12]">Your new stylist!</p>
          </div>
        </div>
      </div>
      <div className="tap bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3243" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3244" style={{ fontVariationSettings: '"opsz" 14' }}>
          Get Started!
        </p>
      </div>
    </div>
  );
}
(window as any).Screens.splash = Splash;
})();
