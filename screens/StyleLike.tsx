// 230:3245 — 4. Show us what you like
(() => {
const { stop } = (window as any).Lib;

function StyleLike({ go }: { go: (r: string) => void }) {
  return (
    <div onClick={() => go("connect")} className="bg-[#111] content-stretch cursor-pointer flex flex-col gap-[24px] items-start pb-[48px] pt-[56px] px-[8px] relative size-full" data-node-id="230:3245" data-name="03 Onboarding - Your Style">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="230:3246" data-name="Frame">
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3247" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3248" data-name="Rectangle" />
        <div className="bg-[#a1a1a1] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3249" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3250" data-name="Rectangle" />
        <div className="bg-[rgba(255,255,255,0.15)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="230:3251" data-name="Rectangle" />
      </div>
      <div className="content-stretch flex gap-[10px] items-start pt-[16px] relative shrink-0 w-full" data-node-id="230:3252">
        <div className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[0] min-w-px relative text-[32px] text-left text-white" data-node-id="230:3253" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[1.12] mb-0">Show us what</p>
          <p className="leading-[1.12]">you like</p>
        </div>
        <div onClick={stop(() => go("forYou"))} className="tap border border-[rgba(255,255,255,0.1)] border-solid content-stretch cursor-pointer flex items-center overflow-clip px-[12px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="230:3254" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3255" style={{ fontVariationSettings: '"opsz" 14' }}>
            Skip
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[15px] text-[rgba(255,255,255,0.7)] text-left w-[min-content]" data-node-id="230:3256" style={{ fontVariationSettings: '"opsz" 14' }}>
        Add photos of outfits you love. Helps us match your taste.
      </p>
      <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="230:3257" data-name="Frame">
        <div className="tap bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center overflow-clip px-[24px] py-[16px] relative rounded-[26px] shrink-0 size-[120px]" data-node-id="230:3258" data-toast="Opened camera / gallery" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-light leading-[1.4] relative shrink-0 text-[28px] text-[rgba(255,255,255,0.4)] text-center whitespace-nowrap" data-node-id="230:3259" style={{ fontVariationSettings: '"opsz" 14' }}>
            +
          </p>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="230:3260" data-name="Frame" />
      <div className="tap bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip py-[14px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)] shrink-0 w-full" data-node-id="230:3261" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap" data-node-id="230:3262" style={{ fontVariationSettings: '"opsz" 14' }}>
          Continue
        </p>
      </div>
    </div>
  );
}
(window as any).Screens.style = StyleLike;
})();
