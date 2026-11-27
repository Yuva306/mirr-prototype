// 230:3844 — AI Chat - Landing
(() => {
const { Composer } = (window as any).Lib;
const imgEllipse = "assets/ChatLanding/ad44e.png";
const imgImage4 = "assets/ChatLanding/3e27d.png";
const imgChevronLeft = "assets/ChatLanding/ce2ca.svg";
const imgClockRewind = "assets/ChatLanding/974ba.svg";
const imgRectangle376 = "assets/ChatLanding/e4f5c.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const chips = ["Style me for a wedding", "What is trending this week?", "Find shoes under Rs 1,500", "Pack for a weekend trip"];

function ChatLanding({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-start pb-[48px] pt-[32px] px-[8px] relative size-full" data-node-id="230:3844" data-name="AI Chat - Landing">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] h-[40px] items-center justify-between relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id="230:3845" data-name="Frame">
        <div onClick={() => go("forYou")} className="tap cursor-pointer border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[40px]" data-node-id="230:3846" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3847" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="230:3848" style={dm}>
          New Chat
        </p>
        <div onClick={() => go("chatHistory")} className="tap cursor-pointer border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[40px]" data-node-id="230:3849" data-name="Frame">
          <div className="relative shrink-0 size-[20px]" data-node-id="230:3850" data-name="clock-rewind">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClockRewind} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center justify-center min-h-px overflow-clip relative w-full" data-node-id="230:3851" data-name="Frame">
        <div className="relative shrink-0 size-[88px]" data-node-id="230:3852" data-name="Ellipse">
          <div className="absolute inset-[-45.45%]">
            <img alt="" className="block max-w-none size-full" height="168" src={imgEllipse} width="168" />
          </div>
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.4] min-w-full relative shrink-0 text-[26px] text-center text-white w-[min-content]" data-node-id="230:3853" style={dm}>
          Hey, I am Mirr
        </p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-light leading-[1.44] min-w-full relative shrink-0 text-[#b8b5b0] text-[14px] text-center w-[min-content]" data-node-id="230:3854" style={dm}>
          Ask me to find looks, style an occasion, or just chat about fashion.
        </p>
        <div className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start overflow-clip pt-[8px] px-[16px] relative shrink-0 w-full" data-node-id="230:3855" data-name="Frame">
          {chips.map(c => (
            <a key={c} onClick={() => go("chatMid")} className="tap bg-[rgba(255,255,255,0.07)] content-stretch flex items-center overflow-clip px-[16px] py-[14px] relative rounded-[18px] shrink-0" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.8)] text-left whitespace-nowrap" style={dm}>{c}</p>
            </a>
          ))}
        </div>
      </div>
      <div className="absolute bg-gradient-to-t from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] top-[681px] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] pointer-events-none" data-node-id="230:3864" data-name="Frame" />
      <Composer nodeId="230:3865" className="absolute left-[8px] top-[707px] w-[344px]" leftIcon={imgRectangle376} mascot={imgImage4} leftToast="Attach a photo or outfit" onTap={() => go("chatMid")} />
    </div>
  );
}
(window as any).Screens.chatLanding = ChatLanding;
})();
