// 230:3263 — 5. Connect your inspirations
(() => {
const { stop } = (window as any).Lib;
const imgImage12 = "assets/Connect/2177a.png";
const imgImage13 = "assets/Connect/627bf.png";
const imgRectangle376 = "assets/Connect/1fb59.svg";

function Connect({ go }: { go: (r: string) => void }) {
  return (
    <div onClick={() => go("lockOn")} className="bg-[#111] content-stretch cursor-pointer flex flex-col gap-[24px] items-start pb-[48px] pt-[56px] px-[8px] relative size-full" data-node-id="230:3263" data-name="04 Onboarding - Your Style">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="230:3264" data-name="Frame">
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3265" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3266" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3267" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3268" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3269" data-name="Rectangle" />
      </div>
      <div className="content-stretch flex gap-[10px] items-start pt-[16px] relative shrink-0 w-full" data-node-id="230:3270">
        <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-left text-white" data-node-id="230:3271" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[1.12] mb-0">Connect your</p>
          <p className="leading-[1.12]">inspirations</p>
        </div>
        <div onClick={stop(() => go("forYou"))} className="tap border border-[rgba(255,255,255,0.1)] border-solid content-stretch cursor-pointer flex items-center overflow-clip px-[12px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="230:3272" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3273" style={{ fontVariationSettings: '"opsz" 14' }}>
            Skip
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.7)] text-left w-full" data-node-id="230:3274" style={{ fontVariationSettings: '"opsz" 14' }}>
        Connect apps to help us see what you like.
      </p>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="230:3275">
        <div className="content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3276" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 87' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-32.45 -3.9274e-8 5.5055e-9 -5.7215 311 43.5)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(23,17,15,1)' offset='0.52404'/><stop stop-color='rgba(41,22,20,1)' offset='0.68269'/><stop stop-color='rgba(77,31,31,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="230:3277" data-name="Frame">
            <div className="flex flex-row items-center self-stretch" data-node-id="230:3278">
              <div className="aspect-[27/27] h-full relative rounded-[999px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] shrink-0" data-name="image 12">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[999px]">
                  <img alt="" className="absolute left-[-22.22%] max-w-none size-[144.44%] top-[-22.22%]" src={imgImage12} />
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-semibold leading-[1.4] min-w-px relative text-[15px] text-[rgba(255,255,255,0.95)] text-left" data-node-id="230:3279" style={{ fontVariationSettings: '"opsz" 14' }}>
              Pinterest
            </p>
            <div className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex gap-[4px] items-center overflow-clip pl-[8px] pr-[12px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="230:3280" data-toast="Connecting to Pinterest…" data-name="Frame">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="230:3281" data-name="Icon">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I230:3281;31:13358">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I230:3281;31:13359">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#959595] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[20px_20px] size-[20px] top-1/2" data-node-id="I230:3281;31:13362" style={{ maskImage: `url("${imgRectangle376}")` }} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3282" style={{ fontVariationSettings: '"opsz" 14' }}>
                Add
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start overflow-clip p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3283" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 87' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-32.45 -3.9274e-8 5.5055e-9 -5.7215 311 43.5)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(19,17,27,1)' offset='0.52404'/><stop stop-color='rgba(33,22,43,1)' offset='0.68269'/><stop stop-color='rgba(61,31,77,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="230:3284" data-name="Frame">
            <div className="flex flex-row items-center self-stretch" data-node-id="230:3285">
              <div className="aspect-[480/480] h-full relative rounded-[999px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] shrink-0" data-name="image 13">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[999px] size-full" src={imgImage13} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-semibold leading-[1.4] min-w-px relative text-[15px] text-[rgba(255,255,255,0.95)] text-left" data-node-id="230:3286" style={{ fontVariationSettings: '"opsz" 14' }}>
              Instagram
            </p>
            <div className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex gap-[4px] items-center overflow-clip pl-[8px] pr-[12px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="230:3287" data-toast="Connecting to Instagram…" data-name="Frame">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="230:3288" data-name="Icon">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I230:3288;31:13358">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I230:3288;31:13359">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#959595] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[20px_20px] size-[20px] top-1/2" data-node-id="I230:3288;31:13362" style={{ maskImage: `url("${imgRectangle376}")` }} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3289" style={{ fontVariationSettings: '"opsz" 14' }}>
                Add
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="tap content-stretch flex gap-[12px] items-center justify-center overflow-clip px-[24px] relative rounded-[26px] shrink-0 w-full" data-node-id="230:3290" data-toast="Opened more connectors" data-name="Frame">
        <div className="content-stretch flex items-center relative shrink-0" data-node-id="230:3291" data-name="Icon">
          <div className="content-stretch flex items-center relative shrink-0" data-node-id="I230:3291;31:13358">
            <div className="relative shrink-0 size-[20px]" data-node-id="I230:3291;31:13359">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#959595] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[20px_20px] size-[20px] top-1/2" data-node-id="I230:3291;31:13362" style={{ maskImage: `url("${imgRectangle376}")` }} />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3292" style={{ fontVariationSettings: '"opsz" 14' }}>
          Explore more connectors
        </p>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:3293" data-name="Frame" />
      <div className="tap bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3294" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3295" style={{ fontVariationSettings: '"opsz" 14' }}>
          Continue
        </p>
      </div>
    </div>
  );
}
(window as any).Screens.connect = Connect;
})();
