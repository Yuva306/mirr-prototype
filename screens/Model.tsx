// 230:3214 — 2. Who's our model?
(() => {
const imgRectangle376 = "assets/Model/a309f.svg";
const imgRectangle377 = "assets/Model/1fb59.svg";

function Model({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[56px] px-[8px] relative size-full" data-node-id="230:3214" data-name="02 Onboarding - Profile">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="230:3215" data-name="Frame">
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3216" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3217" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3218" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3219" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3220" data-name="Rectangle" />
      </div>
      <div className="content-stretch flex gap-[10px] items-start pt-[16px] relative shrink-0 w-full" data-node-id="230:3221">
        <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-white whitespace-pre-wrap" data-node-id="230:3222" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[1.12] mb-0">{`Who’s our `}</p>
          <p className="leading-[1.12]">model?</p>
        </div>
        <a onClick={() => go("forYou")} className="tap border border-[rgba(255,255,255,0.1)] border-solid content-stretch cursor-pointer flex items-center overflow-clip px-[12px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="230:3223" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3224" style={{ fontVariationSettings: '"opsz" 14' }}>
            Skip
          </p>
        </a>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="230:3225">
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center overflow-clip p-[28px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3226" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 249' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.2 2.9761 -2.1802 12.4 172 95.235)'><stop stop-color='rgba(17,17,17,1)' offset='0.18629'/><stop stop-color='rgba(35,18,29,1)' offset='0.38971'/><stop stop-color='rgba(53,19,42,1)' offset='0.59314'/><stop stop-color='rgba(89,20,66,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
          <div className="tap bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[60px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] shrink-0 size-[120px]" data-node-id="230:3227" data-toast="Opened camera / gallery" data-name="Frame">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="230:3228" data-name="Icon">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="I230:3228;109:12285">
                <div className="relative shrink-0 size-[32px]" data-node-id="I230:3228;109:12286">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--color-text-on-accent,white)] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[32px_32px] size-[32px] top-1/2" data-node-id="I230:3228;109:12289" style={{ maskImage: `url("${imgRectangle376}")` }} />
                </div>
              </div>
            </div>
          </div>
          <label className="field bg-[rgba(255,255,255,0.07)] content-stretch flex items-center overflow-clip px-[24px] py-[16px] relative rounded-[26px] shrink-0 w-full" data-node-id="230:3229" data-name="Frame">
            <input placeholder="Your name" className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative w-full bg-transparent outline-none text-[15px] text-white placeholder:text-[rgba(255,255,255,0.45)] caret-white" data-node-id="230:3230" style={{ fontVariationSettings: '"opsz" 14' }} />
          </label>
        </div>
        <div className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[24px] py-[14px] relative rounded-[26px] shrink-0 w-full" data-node-id="230:3231" data-toast="Added another person" data-name="Frame">
          <div className="content-stretch flex items-center relative shrink-0" data-node-id="230:3232" data-name="Icon">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I230:3232;31:13358">
              <div className="relative shrink-0 size-[20px]" data-node-id="I230:3232;31:13359">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#959595] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[20px_20px] size-[20px] top-1/2" data-node-id="I230:3232;31:13362" style={{ maskImage: `url("${imgRectangle377}")` }} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] whitespace-nowrap" data-node-id="230:3233" style={{ fontVariationSettings: '"opsz" 14' }}>
            Add another person
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] w-full" data-node-id="230:3234" style={{ fontVariationSettings: '"opsz" 14' }}>
        More people can be added or deleted later.
      </p>
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:3235" data-name="Frame" />
      <a onClick={() => go("consent")} className="tap bg-[#f0f0f0] content-stretch cursor-pointer flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3236" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3237" style={{ fontVariationSettings: '"opsz" 14' }}>
          Continue
        </p>
      </a>
    </div>
  );
}
(window as any).Screens.model = Model;
})();
