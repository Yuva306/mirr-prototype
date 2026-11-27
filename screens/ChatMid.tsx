// 230:3872 — AI Chat - Midchat
(() => {
const { MaskIcon, Composer, stop, LikeButton } = (window as any).Lib;
const imgEllipse = "assets/ChatMid/610ff.png";
const imgGeneratedGardenOutfit = "assets/ChatMid/dcaa3.png";
const imgTokyoTalkiesPhotograph = "assets/ChatMid/1993c.png";
const imgPrettylovingThPhotograph = "assets/ChatMid/90dd7.png";
const imgYohoPhotograph = "assets/ChatMid/15254.png";
const imgImage4 = "assets/ChatMid/3e27d.png";
const imgChevronLeft = "assets/ChatMid/ce2ca.svg";
const imgRectangle376 = "assets/ChatMid/ca4ae.svg";
const imgRectangle377 = "assets/ChatMid/a3e2e.svg";
const imgRectangle378 = "assets/ChatMid/4e32d.svg";
const imgRectangle379 = "assets/ChatMid/1c192.svg";
const imgRectangle380 = "assets/ChatMid/2bd5f.svg";
const imgFrame = "assets/ChatMid/e56a9.svg";
const imgRectangle381 = "assets/ChatMid/e4f5c.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const Avatar = () => (
  <div className="relative shrink-0 size-[26px]" data-name="Ellipse">
    <img alt="" className="absolute block inset-0 max-w-none size-full" height="26" src={imgEllipse} width="26" />
  </div>
);
function MirrBubble({ text, nodeId }: any) {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip pr-[40px] relative shrink-0 w-full" data-node-id={nodeId} data-name="Frame">
      <Avatar />
      <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip px-[14px] py-[12px] relative rounded-[18px]" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[14px] text-white w-full" style={dm}>{text}</p>
      </div>
    </div>
  );
}
function ShopItem({ bg, img, name, nameW, price, priceW }: any) {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full" style={{ background: bg }} data-toast={`${name} · ${price}`} data-name={name}>
      <div className="aspect-[89.9237289428711/96.58474731445312] relative rounded-[9.992px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9.992px] size-full" src={img} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col font-['DM_Sans'] font-normal gap-[2px] h-[36.636px] items-start leading-[normal] overflow-clip pt-[4px] px-[4px] relative shrink-0 w-full" data-name="Product label">
        <p className="relative shrink-0 text-[#d2d0cb] text-[9.159px]" style={{ ...dm, width: nameW }}>{name}</p>
        <p className="relative shrink-0 text-[9.658px] text-white" style={{ ...dm, width: priceW }}>{price}</p>
      </div>
    </div>
  );
}

function ChatMid({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3872" data-name="AI Chat - Midchat">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center relative shrink-0 to-[rgba(17,17,17,0)] w-full z-[6]" data-node-id="230:3873" data-name="Frame">
        <div onClick={() => go("forYou")} className="tap cursor-pointer border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[40px]" data-node-id="230:3874" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3875" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" data-node-id="230:3876" style={dm}>
          Olive Green Outfit
        </p>
      </div>
      <div className="no-scrollbar content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px relative w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[140px] overflow-y-auto overflow-x-hidden" data-node-id="230:3877" data-name="Frame">
        <MirrBubble nodeId="230:3878" text="Hey VInita! Want me to put together a look for the dayout this weekend?" />
        <div className="content-stretch flex items-start justify-end overflow-clip pl-[40px] relative shrink-0 w-full" data-node-id="230:3882" data-name="Frame">
          <div className="bg-[rgba(240,240,240,0.8)] content-stretch flex flex-col items-start overflow-clip px-[14px] py-[12px] relative rounded-[18px] shrink-0" data-node-id="230:3883" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-medium leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[14px] whitespace-nowrap" data-node-id="230:3884" style={dm}>
              Yes, something in olive green if possible
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3885" data-name="Frame">
          <Avatar />
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="230:3887" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="230:3888" style={dm}>
              Here is a look I styled for you
            </p>
            <div className="content-stretch flex flex-col gap-[12px] items-center justify-center overflow-clip pb-[8px] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3889" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 310 443' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(4.8358e-7 22.107 -16.246 3.213e-7 155 221.93)'><stop stop-color='rgba(13,12,5,1)' offset='0.58582'/><stop stop-color='rgba(35,33,16,1)' offset='0.68937'/><stop stop-color='rgba(57,54,26,1)' offset='0.79291'/><stop stop-color='rgba(80,75,37,1)' offset='0.89646'/><stop stop-color='rgba(102,97,48,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="21">
              <div className="h-[384px] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3890">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
                  <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[24px]" data-node-id="230:3891">
                    <div className="absolute h-[684px] left-[-22px] rounded-[26px] top-[-123px] w-[386px]" data-node-id="230:3892" data-name="Generated garden outfit">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[26px]">
                        <img alt="" className="absolute h-[164.48%] left-[-5.47%] max-w-none top-[-26.38%] w-[134.28%]" src={imgGeneratedGardenOutfit} />
                      </div>
                    </div>
                  </div>
                  <div className="tap absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-[9px] overflow-clip p-[8px] rounded-[999px] size-[36px] top-[8px]" data-node-id="230:3893" data-toast="Look saved to your photos" data-name="Frame">
                    <MaskIcon src={imgRectangle376} size={16} />
                  </div>
                  <div className="absolute bottom-[10px] content-stretch drop-shadow-[0px_8px_24px_rgba(0,0,0,0.9)] flex flex-col gap-[8.326px] h-[321px] items-start left-[10px] w-[66px]" data-node-id="230:3895" data-name="Shop the look">
                    <ShopItem bg="#4a4748" img={imgTokyoTalkiesPhotograph} name="Tokyo Talkies" nameW="56px" price="₹681.00" priceW="36px" />
                    <ShopItem bg="#a7976a" img={imgPrettylovingThPhotograph} name="PRETTYLOVING TH..." nameW="84px" price="₹599.00" priceW="38px" />
                    <ShopItem bg="#94967b" img={imgYohoPhotograph} name="Yoho" nameW="21px" price="₹1499.00" priceW="42px" />
                  </div>
                  <LikeButton className="right-[10px] top-[8px]" nodeId="230:3911" />
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="230:3913">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center relative size-full">
                  <div className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:3914" data-toast="Got it — fewer looks like this" data-name="Frame">
                    <MaskIcon src={imgRectangle378} size={16} color="#959595" />
                  </div>
                  <a onClick={() => go("cart")} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex gap-[12px] items-center justify-center overflow-clip px-[12px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="230:3916" data-name="Frame">
                    <MaskIcon src={imgRectangle379} size={20} color="#959595" />
                    <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3918" style={dm}>
                      Add to cart
                    </p>
                  </a>
                  <div className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:3919" data-toast="Got it — more looks like this" data-name="Frame">
                    <MaskIcon src={imgRectangle380} size={16} color="#959595" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <MirrBubble nodeId="230:3921" text="Want me to also suggest footwear?" />
        <div className="content-stretch flex items-start justify-end overflow-clip pl-[40px] relative shrink-0 w-full" data-node-id="230:3925" data-name="Frame">
          <a onClick={() => go("chatFootwear")} className="tap bg-[rgba(240,240,240,0.8)] content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[14px] py-[12px] relative rounded-[18px] shrink-0" data-node-id="230:3926" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-medium leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[14px] text-left whitespace-nowrap" data-node-id="230:3927" style={dm}>
              Yes please!
            </p>
          </a>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip pr-[40px] relative shrink-0 w-full" data-node-id="230:3928" data-name="Frame">
          <Avatar />
          <div className="h-[34px] relative shrink-0 w-[60px]" data-node-id="230:3930" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-t from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] top-[681px] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] z-[5] pointer-events-none" data-node-id="230:3934" data-name="Frame" />
      <Composer nodeId="230:3935" className="absolute left-[8px] bottom-[48px] w-[344px] z-[6]" leftIcon={imgRectangle381} mascot={imgImage4} placeholder="Any suggestions for sandals..." leftToast="Attach a photo or outfit" onTap={() => go("chatFootwear")} />
    </div>
  );
}
(window as any).Screens.chatMid = ChatMid;
})();
