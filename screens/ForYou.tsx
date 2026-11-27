// 230:3450 — For You (main feed hub). Also rendered (non-interactive) under the Suggested Styles sheet.
(() => {
const { useState, useRef } = React;
const { SwipeAway, MaskIcon, stop, Composer, LikeButton } = (window as any).Lib;
const imgStreetwearLook = "assets/ForYou/608fa.png";
const imgImage19 = "assets/ForYou/ecaf5.png";
const imgImage18 = "assets/ForYou/35173.png";
const imgSleepingDogInPetBed = "assets/ForYou/098dc.png";
const imgImage4 = "assets/ForYou/3e27d.png";
const imgRectangle376 = "assets/ForYou/f8aab.svg";
const imgRectangle377 = "assets/ForYou/9447d.svg";
const imgRectangle378 = "assets/ForYou/9b8a6.svg";
const imgRectangle379 = "assets/ForYou/ca4ae.svg";
const imgRectangle380 = "assets/ForYou/a3e2e.svg";
const imgRectangle381 = "assets/ForYou/4e32d.svg";
const imgRectangle382 = "assets/ForYou/1c192.svg";
const imgRectangle383 = "assets/ForYou/2bd5f.svg";
const imgRectangle384 = "assets/ForYou/7a250.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const heroBg = { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 517' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.3662e-7 25.8 -18.028 3.7497e-7 172 259)'><stop stop-color='rgba(5,13,10,1)' offset='0.58582'/><stop stop-color='rgba(11,25,33,1)' offset='0.68937'/><stop stop-color='rgba(17,37,56,1)' offset='0.79291'/><stop stop-color='rgba(28,61,102,1)' offset='1'/></radialGradient></defs></svg>\")" };

/** Circular outlined 36px icon button used on cards (download / heart). */
function CircleBtn({ src, className, onClick, nodeId, toast }: any) {
  return (
    <div onClick={onClick} className={"tap absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] rounded-[999px] size-[36px] " + className} data-node-id={nodeId} data-toast={toast} data-name="Frame">
      <MaskIcon src={src} size={16} />
    </div>
  );
}

function ShopItem({ bg, name, nameW, price, priceW, top, onTap }: any) {
  return (
    <div onClick={onTap} className="tap content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full cursor-pointer" style={{ background: bg }} data-name={name}>
      <div className="aspect-[89.9237289428711/96.58474731445312] relative rounded-[9.992px] shrink-0 w-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9.992px]">
          <img alt="" className="absolute h-[882.76%] left-[-300%] max-w-none w-[445.28%]" style={{ top }} src={imgStreetwearLook} />
        </div>
      </div>
      <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['DM_Sans'] font-normal gap-[2px] h-[36.636px] items-start leading-[normal] overflow-clip pt-[4px] px-[4px] relative shrink-0 text-left w-full" data-name="Product label">
        <p className="relative shrink-0 text-[#d2d0cb] text-[9.159px]" style={{ ...dm, width: nameW }}>{name}</p>
        <p className="relative shrink-0 text-[9.658px] text-white" style={{ ...dm, width: priceW }}>{price}</p>
      </a>
    </div>
  );
}

/** 230:3460 — the swipeable hero look card. */
function HeroCard({ go, fling, live }: any) {
  const product = live ? stop(() => go("product")) : undefined;
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[517px] items-center justify-center overflow-clip pb-[8px] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3460" style={heroBg} data-name="21">
      <div className="flex-[1_0_0] min-h-px relative rounded-[24px] w-full" data-node-id="230:3461">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
          <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[24px]" data-node-id="230:3462">
            <a onClick={product} className="absolute block cursor-pointer h-[686px] left-0 top-[-123px] w-[381px]" data-node-id="230:3463" data-name="Streetwear look">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" draggable={false} className="absolute h-[187.55%] left-[-13.91%] max-w-none top-[-44.32%] w-[156.29%]" src={imgStreetwearLook} />
              </div>
            </a>
          </div>
          <CircleBtn src={imgRectangle379} className="left-[9px] top-[8px]" nodeId="230:3464" toast={live ? "Look saved to your photos" : undefined} />
          <div className="absolute bottom-[9.77px] content-stretch drop-shadow-[0px_8px_24px_rgba(0,0,0,0.9)] flex flex-col gap-[8.326px] items-start left-[10px] w-[66px]" data-node-id="230:3466" data-name="Shop the look">
            <ShopItem onTap={product} bg="#4a4748" name="Tokyo Talkies" nameW="56px" price="₹681.00" priceW="36px" top="-225.86%" />
            <ShopItem onTap={product} bg="#a7976a" name="PRETTYLOVING TH..." nameW="84px" price="₹599.00" priceW="38px" top="-379.31%" />
            <ShopItem onTap={product} bg="#94967b" name="Yoho" nameW="21px" price="₹1499.00" priceW="42px" top="-532.76%" />
          </div>
          <LikeButton className="left-[299px] top-[8px]" nodeId="230:3482" />
        </div>
      </div>
      <div onClick={product} className="[word-break:break-word] cursor-pointer flex flex-col font-['DM_Sans'] font-light justify-end leading-[0] relative shrink-0 text-[14px] text-center text-white w-[302px]" data-node-id="230:3484" style={dm}>
        <p className="leading-[1.12] mb-0">Like this look?</p>
        <p className="leading-[1.12]">Swipe right to get more suggestions like this.</p>
      </div>
      <div className="relative shrink-0 w-full" data-node-id="230:3485">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center relative size-full">
          <div onClick={live ? stop(() => fling("left")) : undefined} className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px] cursor-pointer" data-node-id="230:3486" data-name="Frame">
            <MaskIcon src={imgRectangle381} size={16} color="#959595" />
          </div>
          <a onClick={live ? stop(() => go("cart")) : undefined} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex gap-[12px] items-center justify-center overflow-clip px-[12px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="230:3488" data-name="Frame">
            <MaskIcon src={imgRectangle382} size={20} color="#959595" />
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3490" style={dm}>
              Add to cart
            </p>
          </a>
          <div onClick={live ? stop(() => fling("right")) : undefined} className="tap content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px] cursor-pointer" data-node-id="230:3491" data-name="Frame">
            <MaskIcon src={imgRectangle383} size={16} color="#959595" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeartBtn({ className }: any) {
  return <LikeButton className={className} />;
}

function ForYou({ go, live = true }: { go: (r: string) => void; live?: boolean }) {
  const cardRef = useRef<any>(null);
  const fling = (dir: string) => cardRef.current && cardRef.current.fling(dir);
  const nav = (r: string) => (live ? () => go(r) : undefined);
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-center pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3450" data-name="For you">
      <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full z-[6]" data-node-id="230:3451">
        <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[1.12] min-w-px relative text-[32px] text-white" data-node-id="230:3452" style={dm}>
          Mirr
        </p>
        <a onClick={nav("likes")} className="tap block cursor-pointer relative shrink-0 size-[24px]" data-node-id="230:3453">
          <div className="absolute left-0 top-0"><MaskIcon src={imgRectangle376} size={24} /></div>
        </a>
        <a onClick={nav("cart")} className="tap block cursor-pointer relative shrink-0 size-[24px]" data-node-id="230:3455">
          <div className="absolute left-0 top-0"><MaskIcon src={imgRectangle377} size={24} /></div>
        </a>
        <a onClick={nav("settings")} className="tap block cursor-pointer relative shrink-0 size-[24px]" data-node-id="230:3457">
          <div className="absolute left-0 top-0"><MaskIcon src={imgRectangle378} size={24} /></div>
        </a>
      </div>
      {/* Feed body: scrolls under the floating composer, exactly as laid out in Figma at scroll 0. */}
      <div className="no-scrollbar content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px relative w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[120px] overflow-y-auto overflow-x-hidden" data-node-id="230:3459">
        {/* hero look: swiping it away (or tapping a thumb) removes it and the grid springs up */}
        <SwipeAway ref={cardRef} gap={8} cardClassName="z-[1]">
          <HeroCard go={go} live={live} fling={fling} />
        </SwipeAway>
        <div className="content-stretch flex flex-[1_0_0] gap-[9.992px] items-start min-h-px relative w-full" data-node-id="230:3493" data-name="Fashion discovery grid">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[9.992px] items-start min-w-px relative" data-node-id="230:3494" data-name="Left product column">
            <SwipeAway gap={9.992}>
            <div className="tap bg-[#f0f0f0] border-[#dfdfdf] border-[0.999px] border-solid content-stretch flex flex-col h-[281.041px] items-start overflow-clip pt-[4.996px] px-[4.996px] relative rounded-[24.979px] shrink-0 w-full" data-node-id="230:3495" data-toast="Grey round neck hoodie · ₹450" data-name="Navy round neck hoodie">
              <div className="aspect-[89.9237289428711/96.58474731445312] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3496" data-name="Tokyo Talkies photograph">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
                  <img alt="" className="absolute h-[895.83%] left-[-303.77%] max-w-none top-[-230.19%] w-[451.87%]" src={imgStreetwearLook} />
                </div>
              </div>
              <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[6.661px] items-start pl-[6.661px] pr-[4.996px] pt-[9.992px] relative shrink-0 text-[#111] text-left w-full" data-node-id="230:3497">
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[23.314px] min-w-full relative shrink-0 text-[17.485px] w-[min-content]" data-node-id="230:3498">
                  Grey round neck hoodie
                </p>
                <p className="font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[10.325px] whitespace-nowrap" data-node-id="230:3499">
                  Roadster
                </p>
                <p className="font-['Inter'] font-medium leading-[normal] not-italic relative shrink-0 text-[12.656px] whitespace-nowrap" data-node-id="230:3500">
                  ₹450
                </p>
              </a>
              <HeartBtn className="left-[121px] top-[7px]" />
            </div>
            </SwipeAway>
            <SwipeAway gap={9.992}>
            <div className="tap bg-[#fff5d8] border-[#dfdfdf] border-[0.999px] border-solid content-stretch flex flex-col h-[393px] items-start pt-[4.996px] px-[4.996px] relative rounded-[24.979px] shrink-0 w-full" data-node-id="230:3503" data-toast="BROADSTAR corduroy trouser · ₹1200" data-name="BROADSTAR Solid Straight Regular Fit High-Rise Corduroy Black Trouser (28)">
              <div className="aspect-[486/649] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3504" data-name="image 19">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage19} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[9.992px] h-[169.856px] items-start pl-[8.326px] pr-[6.661px] pt-[11.657px] relative shrink-0 w-full" data-node-id="230:3505" data-name="Product details">
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[23.98px] min-w-full relative shrink-0 text-[15.154px] text-black w-[min-content]" data-node-id="230:3506">
                  BROADSTAR Solid Straight Regular Fit High-Rise Corduroy Black Trouser (28)
                </p>
                <p className="font-['Inter'] font-medium leading-[normal] not-italic relative shrink-0 text-[#555] text-[12.323px] whitespace-nowrap" data-node-id="230:3507">
                  Broadstar
                </p>
                <p className="font-['Inter'] font-medium leading-[normal] not-italic relative shrink-0 text-[12.656px] text-black whitespace-nowrap" data-node-id="230:3508">
                  ₹1200
                </p>
              </div>
              <HeartBtn className="left-[121px] top-[6.97px]" />
            </div>
            </SwipeAway>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[9.992px] items-start min-w-px relative" data-node-id="230:3511" data-name="Right product column">
            <SwipeAway gap={9.992}>
            <div className="tap bg-[#202027] content-stretch flex flex-col items-start overflow-clip pb-[12px] pt-[6.661px] px-[6.661px] relative rounded-[24.979px] shrink-0 w-full" data-node-id="230:3512" data-toast="Blue silk saree · ₹1950" data-name="Blue silk saree">
              <div className="aspect-[1728/2432] relative rounded-[24px] shrink-0 w-full" data-node-id="230:3513" data-name="image 18">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage18} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[6.661px] items-start pl-[6.661px] pr-[4.996px] pt-[9.992px] relative shrink-0 w-full" data-node-id="230:3514" data-name="Saree details">
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[21.149px] min-w-full relative shrink-0 text-[16.486px] text-white w-[min-content]" data-node-id="230:3515">
                  For peak winter weddings, this blue silk saree features an unstitched blouse
                </p>
                <p className="font-['Inter'] font-normal leading-[16.986px] min-w-full not-italic relative shrink-0 text-[#ababaf] text-[12.489px] w-[min-content]" data-node-id="230:3516">
                  Crafted with blue silk blend woven by skilled artisans.
                </p>
                <p className="font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[10.325px] text-white whitespace-nowrap" data-node-id="230:3517">
                  Akhilam
                </p>
                <p className="font-['Inter'] font-medium leading-[normal] not-italic relative shrink-0 text-[12.656px] text-white whitespace-nowrap" data-node-id="230:3518">
                  ₹1950
                </p>
              </div>
              <HeartBtn className="left-[122px] top-[8px]" />
            </div>
            </SwipeAway>
            <SwipeAway gap={9.992}>
            <div className="tap bg-[#a4816b] content-stretch flex flex-col h-[386.339px] items-start overflow-clip relative rounded-[24.979px] shrink-0 w-full" data-node-id="230:3521" data-toast="Finding a bed for your pet…" data-name="Find a bed for my pet">
              <div className="[word-break:break-word] content-stretch flex flex-col h-[93.254px] items-center leading-[normal] not-italic overflow-clip pt-[38.301px] relative shrink-0 text-white w-full whitespace-nowrap" data-node-id="230:3522" data-name="Pet bed headline">
                <p className="font-['Inter'] font-black relative shrink-0 text-[23.314px]" data-node-id="230:3523">
                  FIND A BED
                </p>
                <p className="font-['Inter'] font-bold relative shrink-0 text-[13.322px]" data-node-id="230:3524">
                  FOR MY PET 🐾
                </p>
              </div>
              <div className="h-[293.085px] relative shrink-0 w-full" data-node-id="230:3525" data-name="Sleeping dog in pet bed">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[423.14%] left-[-110%] max-w-none top-[-323.14%] w-[214.55%]" src={imgSleepingDogInPetBed} />
                </div>
              </div>
              <HeartBtn className="left-[122px] top-[7.57px]" />
            </div>
            </SwipeAway>
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-t bottom-0 from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] z-[5] pointer-events-none" data-node-id="230:3528" />
      <Composer nodeId="230:3529" className="absolute left-[8px] right-[8px] bottom-[48px] z-[6]" leftIcon={imgRectangle384} mascot={imgImage4} onLeft={live ? () => go("chatHistory") : undefined} onTap={live ? () => go("chatLanding") : undefined} />
    </div>
  );
}
(window as any).Screens.forYou = ForYou;
})();
