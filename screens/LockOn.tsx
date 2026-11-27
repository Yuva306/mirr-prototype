// 230:3296 — 6. Turn on Smart LockScreen
(() => {
const { stop } = (window as any).Lib;
const imgFrame = "assets/LockOn/548b5.svg";

function LockOn({ go }: { go: (r: string) => void }) {
  return (
    <div onClick={() => go("suggested")} className="bg-[#111] content-stretch cursor-pointer flex flex-col gap-[24px] items-start pb-[48px] pt-[56px] px-[8px] relative size-full" data-node-id="230:3296" data-name="05 Onboarding - Activate">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="230:3297" data-name="Frame">
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3298" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3299" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3300" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3301" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3302" data-name="Rectangle" />
      </div>
      <div className="content-stretch flex gap-[10px] items-start pt-[16px] relative shrink-0 w-full" data-node-id="230:3303">
        <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-left text-white" data-node-id="230:3304" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[1.12] mb-0">Turn on Smart</p>
          <p className="leading-[1.12]">LockScreen</p>
        </div>
        <div onClick={stop(() => go("forYou"))} className="tap border border-[rgba(255,255,255,0.1)] border-solid content-stretch cursor-pointer flex items-center overflow-clip px-[12px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="230:3305" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3306" style={{ fontVariationSettings: '"opsz" 14' }}>
            Skip
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="230:3307" style={{ fontVariationSettings: '"opsz" 14' }}>
        See a new look every time you check your phone.
      </p>
      <div className="content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3308" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 80' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-32.45 -3.6114e-8 5.5055e-9 -5.2611 311 40)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(11,22,27,1)' offset='0.52404'/><stop stop-color='rgba(18,32,43,1)' offset='0.68269'/><stop stop-color='rgba(31,51,77,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="230:3309" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.95)] text-left whitespace-nowrap" data-node-id="230:3310" style={{ fontVariationSettings: '"opsz" 14' }}>
            Smart LockScreen
          </p>
          <div className="tap h-[32px] relative shrink-0 w-[56px]" data-node-id="230:3311" data-toast="Smart LockScreen is on" data-name="Frame">
            <div className="absolute inset-[-37.5%_-28.57%_-62.5%_-28.57%]">
              <img alt="" className="block max-w-none size-full" src={imgFrame} />
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-medium leading-[1.4] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] text-left w-full" data-node-id="230:3313" style={{ fontVariationSettings: '"opsz" 14' }}>
        Change or turn this off anytime in Settings.
      </p>
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:3314" data-name="Frame" />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="230:3315" data-name="Frame">
        <div className="tap bg-[#f0f0f0] content-stretch cursor-pointer flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3316" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3317" style={{ fontVariationSettings: '"opsz" 14' }}>
            Style me!
          </p>
        </div>
      </div>
    </div>
  );
}
(window as any).Screens.lockOn = LockOn;
})();
