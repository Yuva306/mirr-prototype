// 230:3185 — 3. Your data, your control
(() => {
const { useState } = React;
const { stop } = (window as any).Lib;
const imgChecked = "assets/Consent/checkbox-checked.svg";

/** Figma "Checkbox" component set (167:3164): rest / hover (stroke #85858F, via CSS) / checked (exported box). */
function Box({ checked, nodeId }: { checked: boolean; nodeId: string }) {
  return checked
    ? <img alt="" className="cb-box relative shrink-0 size-[20px] block" src={imgChecked} data-node-id={nodeId} data-name="box" />
    : <div className="cb-box border border-[var(--color-border-default,#d4d4d8)] border-solid relative rounded-[6px] shrink-0 size-[20px]" data-node-id={nodeId} data-name="box" />;
}

function Consent({ go }: { go: (r: string) => void }) {
  const [photos, setPhotos] = useState(false);
  const [calendar, setCalendar] = useState(false);
  return (
    <div onClick={() => go("style")} className="bg-[#111] content-stretch cursor-pointer flex flex-col gap-[24px] items-start pb-[48px] pt-[56px] px-[8px] relative size-full" data-node-id="230:3185" data-name="01 Onboarding - Consent">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="230:3186" data-name="Frame">
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3187" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3188" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3189" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3190" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3191" data-name="Rectangle" />
      </div>
      <div className="content-stretch flex gap-[10px] items-start pt-[16px] relative shrink-0 w-full" data-node-id="230:3192">
        <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-left text-white" data-node-id="230:3193" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[1.12] mb-0">Your data,</p>
          <p className="leading-[1.12]">your control</p>
        </div>
        <div onClick={stop(() => go("forYou"))} className="tap border border-[rgba(255,255,255,0.1)] border-solid content-stretch cursor-pointer flex items-center overflow-clip px-[12px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="230:3194" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3195" style={{ fontVariationSettings: '"opsz" 14' }}>
            Skip
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="230:3196" style={{ fontVariationSettings: '"opsz" 14' }}>
        We use your photos, style taste and calendar to build outfit looks made for you.
      </p>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="230:3197">
        <div role="checkbox" aria-checked={photos} onClick={stop(() => setPhotos(v => !v))} className="tap cb-row content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3198" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 83' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(36.933 -7.1815e-15 8.5933e-14 6.2126 53.5 44.028)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(18,20,13,1)' offset='0.44471'/><stop stop-color='rgba(30,28,16,1)' offset='0.52404'/><stop stop-color='rgba(56,43,22,1)' offset='0.68269'/><stop stop-color='rgba(81,59,29,1)' offset='0.84135'/><stop stop-color='rgba(106,74,35,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
          <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-node-id="230:3199" data-name="Frame">
            <div className="content-stretch drop-shadow-[0px_4px_8px_rgba(0,0,0,0.4)] flex gap-[10px] items-center relative shrink-0" data-node-id="230:3200" data-name="Checkbox">
              <Box checked={photos} nodeId="I230:3200;36:6297" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative text-left" data-node-id="230:3201" data-name="Frame">
              <p className="font-['DM_Sans'] font-semibold leading-[1.2] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] w-full" data-node-id="230:3202" style={{ fontVariationSettings: '"opsz" 14' }}>
                Photos
              </p>
              <p className="font-['DM_Sans'] font-normal leading-[1.3] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.5)] w-full" data-node-id="230:3203" style={{ fontVariationSettings: '"opsz" 14' }}>
                To generate your look on you
              </p>
            </div>
          </div>
        </div>
        <div role="checkbox" aria-checked={calendar} onClick={stop(() => setCalendar(v => !v))} className="tap cb-row content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3204" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 83' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(36.933 -7.1815e-15 8.5933e-14 6.2126 53.5 44.028)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(11,25,33,1)' offset='0.52404'/><stop stop-color='rgba(17,37,56,1)' offset='0.68269'/><stop stop-color='rgba(28,61,102,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
          <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-node-id="230:3205" data-name="Frame">
            <div className="content-stretch drop-shadow-[0px_4px_8px_rgba(0,0,0,0.4)] flex gap-[10px] items-center relative shrink-0" data-node-id="230:3206" data-name="Checkbox">
              <Box checked={calendar} nodeId="I230:3206;36:6297" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative text-left" data-node-id="230:3207" data-name="Frame">
              <p className="font-['DM_Sans'] font-semibold leading-[1.2] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.95)] w-full" data-node-id="230:3208" style={{ fontVariationSettings: '"opsz" 14' }}>
                Calendar
              </p>
              <p className="font-['DM_Sans'] font-normal leading-[1.3] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.5)] w-full" data-node-id="230:3209" style={{ fontVariationSettings: '"opsz" 14' }}>
                To time looks to real plans
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="230:3210" style={{ fontVariationSettings: '"opsz" 14' }}>
        These can be disabled later.
      </p>
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:3211" data-name="Frame" />
      <div className="tap bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3212" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3213" style={{ fontVariationSettings: '"opsz" 14' }}>
          Continue
        </p>
      </div>
    </div>
  );
}
(window as any).Screens.consent = Consent;
})();
