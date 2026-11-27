// 230:3813 — Chat history ("Chats" tab) · 230:3732 — Trial Room tab
(() => {
const { MaskIcon, focusThen } = (window as any).Lib;
const imgImage4 = "assets/ChatHistory/3e27d.png";
const imgChevronLeft = "assets/ChatHistory/49882.svg";
const imgChevronRight = "assets/ChatHistory/f2ea3.svg";
const imgOutfitPhoto = "assets/ChatHistory/9d408.png";
const imgOutfitPhoto1 = "assets/ChatHistory/3b295.png";
const imgHeart = "assets/ChatHistory/05157.svg";
const imgThumbDown = "assets/ChatHistory/4e32d.svg";
const imgThumbUp = "assets/ChatHistory/2bd5f.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

/**
 * Header (back + "Mirr") and the Chats / Trial room segmented control (230:3818 / 230:3737).
 * The white pill slides between the two tabs; only the body below changes.
 */
function Header({ go, tab, setTab }: { go: (r: string) => void; tab: "chats" | "trial"; setTab: (t: "chats" | "trial") => void }) {
  const onText = "[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[16px] text-center whitespace-nowrap";
  const offText = "[word-break:break-word] font-['DM_Sans'] font-light leading-[1.4] relative shrink-0 text-[#d7d7ca] text-[16px] text-center whitespace-nowrap";
  const seg = (t: "chats" | "trial", label: string) => (
    <div onClick={tab === t ? undefined : () => setTab(t)} role="tab" aria-selected={tab === t}
      className={"seg-tab content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip py-[8px] relative rounded-[28px] z-[1] " + (tab === t ? "" : "tap cursor-pointer drop-shadow-[0px_0px_18px_rgba(244,241,255,0.3)]")} data-name="Frame">
      <p className={tab === t ? onText : offText} style={dm}>{label}</p>
    </div>
  );
  return (
    <>
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center justify-center relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id={tab === "chats" ? "230:3814" : "230:3733"} data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" style={dm}>Mirr</p>
        <div onClick={() => go("forYou")} className="tap cursor-pointer absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-0 overflow-clip p-[8px] rounded-[999px] size-[40px] top-0" data-name="Frame">
          <div className="relative shrink-0 size-[20px]" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[26px] shrink-0 w-full" data-node-id={tab === "chats" ? "230:3818" : "230:3737"} role="tablist" data-name="Frame">
        <div className="seg-pill absolute bg-[#f0f0f0] left-[4px] top-[4px] bottom-[4px] rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)]"
          style={{ width: "calc(50% - 6px)", transform: tab === "trial" ? "translateX(calc(100% + 4px))" : "none" }} />
        {seg("chats", "Chats")}
        {seg("trial", tab === "trial" ? "Trial Room" : "Trial room")}
      </div>
    </>
  );
}

/** "Ask Mirr" pill (no left tile on these screens). */
function AskPill({ go, nodeId, className = "" }: any) {
  return (
    <a onClick={focusThen(() => go("chatLanding"))} className={"composer bg-[rgba(255,255,255,0.1)] content-stretch cursor-text flex gap-[12px] items-center overflow-clip px-[24px] py-[12px] relative rounded-[26px] " + className} data-node-id={nodeId} data-name="Frame">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full relative shrink-0 w-[21px]">
          <div className="absolute left-[-11px] size-[38px] top-[-8.5px]" data-name="image 4">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
          </div>
        </div>
      </div>
      <span className="caret" />
      <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.6)] whitespace-nowrap" style={dm}>Ask Mirr</p>
    </a>
  );
}

const sections: { label: string; nodeId: string; rows: [string, string | null][] }[] = [
  { label: "TODAY", nodeId: "230:3825", rows: [["Olive Green Outfit for Dayout", "chatMid"], ["Wedding Outfit for Shwas", null]] },
  { label: "LAST WEEK", nodeId: "230:3834", rows: [["Trying short hair look", null]] },
];

/* ---------- 230:3732 Trial Room ---------- */
type Outfit = { id: string; name: string; img: string; h?: number; aspect?: string; imgCls: string; save?: string };
const outfits: Outfit[] = [
  { id: "230:3743", name: "Garden outfit", img: imgOutfitPhoto, h: 260, imgCls: "h-[279.45%] left-[-4.34%] top-[-59.69%]", save: "12px" },
  { id: "230:3752", name: "Café outfit", img: imgOutfitPhoto, h: 260, imgCls: "h-[281.96%] left-[-108.94%] top-[-60.23%]" },
  { id: "230:3759", name: "Street outfit", img: imgOutfitPhoto1, h: 250, imgCls: "h-[301.34%] left-[-4.34%] top-[-198.25%]", save: "11.55px" },
  { id: "230:3768", name: "Indoor outfit", img: imgOutfitPhoto1, aspect: "154/234", imgCls: "h-[303.91%] left-[-108.94%] top-[-199.95%]" },
  { id: "230:3775", name: "Street outfit", img: imgOutfitPhoto, h: 265, imgCls: "h-[307.86%] left-[-4.34%] top-[-207.79%]", save: "11.67px" },
  { id: "230:3784", name: "Indoor outfit", img: imgOutfitPhoto, h: 266, imgCls: "h-[311.91%] left-[-108.94%] top-[-210.53%]" },
  { id: "230:3791", name: "Garden outfit", img: imgOutfitPhoto1, h: 273, imgCls: "h-[286.76%] left-[-4.34%] top-[-56.99%]", save: "12px" },
  { id: "230:3800", name: "Café outfit", img: imgOutfitPhoto1, h: 274, imgCls: "h-[285.6%] left-[-108.94%] top-[-56.76%]" },
];

function OutfitCard({ o }: { o: Outfit }) {
  return (
    <div className="bg-[#1f1f1f] content-stretch flex flex-col items-start overflow-clip relative rounded-[20px] shrink-0 w-[166px]" data-node-id={o.id} data-name={o.name}>
      <div data-toast={`Trying on the ${o.name.toLowerCase()}…`} className="cursor-pointer content-stretch flex flex-col items-start overflow-clip relative rounded-bl-[20px] rounded-br-[20px] shrink-0 w-full"
        style={o.aspect ? { aspectRatio: o.aspect } : { height: o.h }} data-name="Outfit photo">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-bl-[20px] rounded-br-[20px]">
          <img alt="" className={"absolute max-w-none w-[213.01%] " + o.imgCls} src={o.img} />
        </div>
        {o.save && (
          <div data-toast="Outfit saved" className="tap absolute bg-[#737373] content-stretch flex items-center justify-center overflow-clip right-[298.25px] rounded-[99px] size-[54px]" style={{ top: o.save }} data-name="Save outfit">
            <div className="relative shrink-0 size-[35px]" data-name="heart">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
            </div>
          </div>
        )}
      </div>
      <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full">
        <div data-toast="Got it — fewer looks like this" className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-name="Frame">
          <MaskIcon src={imgThumbDown} size={16} color="#959595" />
        </div>
        <div data-toast="Got it — more looks like this" className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-name="Frame">
          <MaskIcon src={imgThumbUp} size={16} color="#959595" />
        </div>
      </div>
    </div>
  );
}

function ChatsBody({ go }: { go: (r: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative w-full" data-node-id="230:3824">
      {sections.map(sec => (
        <div key={sec.label} className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id={sec.nodeId}>
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px] whitespace-nowrap" style={dm}>{sec.label}</p>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-name="Frame">
            {sec.rows.map(([title, to]) => (
              <div key={title} onClick={to ? () => go(to) : undefined} data-toast={to ? undefined : `Opening “${title}”…`}
                className="row-hover cursor-pointer content-stretch flex items-center justify-between overflow-clip py-[14px] relative shrink-0 w-full" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-white whitespace-nowrap" style={dm}>{title}</p>
                <MaskIcon src={imgChevronRight} size={16} color="var(--text\/icon,#8a96a3)" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** 230:3813 (Chats tab) and 230:3732 (Trial Room tab): one screen, the tab control only swaps the body. */
function ChatHistory({ go, initial = "chats" }: { go: (r: string) => void; initial?: "chats" | "trial" }) {
  const { useState } = React;
  const [tab, setTabState] = useState<"chats" | "trial">(initial);
  const [switched, setSwitched] = useState(false); // animate the body only on a tab change, not on first load
  const setTab = (t: "chats" | "trial") => { setSwitched(true); setTabState(t); };
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-start pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id={tab === "chats" ? "230:3813" : "230:3732"} data-name="AI Chat - Midchat">
      <Header go={go} tab={tab} setTab={setTab} />
      {/* body scrolls under the floating "Ask Mirr" pill; at scroll 0 it sits exactly where Figma has it */}
      <div key={tab} className={"no-scrollbar flex-[1_0_0] min-h-0 w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[110px] overflow-y-auto " + (!switched ? "" : tab === "trial" ? "tab-in-right" : "tab-in-left")}>
        {tab === "chats" ? <ChatsBody go={go} /> : (
          <div className="content-start flex flex-wrap gap-[8px] items-start relative w-full" data-node-id="230:3742" data-name="Outfit gallery viewport">
            {outfits.map(o => <OutfitCard key={o.id} o={o} />)}
          </div>
        )}
      </div>
      <div className="absolute bg-gradient-to-t from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] top-[681px] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] pointer-events-none" data-node-id={tab === "chats" ? "230:3823" : "230:3807"} data-name="Frame" />
      <div className="absolute left-[8px] bottom-[48px] content-stretch flex items-start w-[344px] z-[2]" data-node-id={tab === "chats" ? "230:3840" : "230:3808"}>
        <AskPill go={go} className="flex-[1_0_0] min-w-px" />
      </div>
    </div>
  );
}

const S = (window as any).Screens;
S.chatHistory = ChatHistory;
S.trialRoom = ({ go }: any) => <ChatHistory go={go} initial="trial" />;
})();
