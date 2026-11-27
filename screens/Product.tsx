// 230:3665 — Product Details
(() => {
const { MaskIcon, Composer, DragCarousel, LikeButton } = (window as any).Lib;
const imgImage16 = "assets/Product/2674d.png";
const imgImage17 = "assets/Product/6cdf3.png";
const imgImage12 = "assets/Product/cf039.png";
const imgImage13 = "assets/Product/a07c2.png";
const imgImage4 = "assets/Product/3e27d.png";
const imgChevronLeft = "assets/Product/ce2ca.svg";
const imgRectangle376 = "assets/Product/ef623.svg";
const imgRectangle377 = "assets/Product/a3e2e.svg";
const imgRectangle378 = "assets/Product/b921f.svg";
const imgRectangle379 = "assets/Product/1c192.svg";
const imgRectangle380 = "assets/Product/7a250.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const priceBg = (stops: string) => ({ backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 180 71' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-16.98 -3.2051e-8 2.8808e-9 -4.6692 162.73 35.5)'>${stops}</radialGradient></defs></svg>")` });
const ajioStops = "<stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(9,22,27,1)' offset='0.52404'/><stop stop-color='rgba(14,32,44,1)' offset='0.68269'/><stop stop-color='rgba(22,51,78,1)' offset='1'/>";
const myntraStops = "<stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(20,15,21,1)' offset='0.44471'/><stop stop-color='rgba(36,17,31,1)' offset='0.52404'/><stop stop-color='rgba(67,21,52,1)' offset='0.68269'/><stop stop-color='rgba(97,25,73,1)' offset='0.84135'/><stop stop-color='rgba(128,29,94,1)' offset='1'/>";

function PriceCard({ logo, store, price, note, stops, onClick, nodeId }: any) {
  return (
    <div onClick={onClick} className="tap cursor-pointer content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0 w-[180px]" data-node-id={nodeId} style={priceBg(stops)} data-name="Frame">
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
        <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px relative">
          <div className="bg-white overflow-clip relative rounded-[999px] shrink-0 size-[20px]">
            <div className="absolute aspect-[26/26] left-[3.85%] right-[3.85%] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] top-px" data-name="image 12">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={logo} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Frame">
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0 w-[42px]" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-semibold leading-[1.4] min-w-px relative text-[12px] text-left text-white" style={dm}>{store}</p>
            </a>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.07)] border-[0.5px] border-[rgba(255,255,255,0.2)] border-solid content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[26px] shrink-0">
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[12px] text-white whitespace-nowrap" style={dm}>{price}</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start pl-[23px] relative shrink-0">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#8c8a87] text-[12px] whitespace-nowrap" style={dm}>{note}</p>
      </div>
    </div>
  );
}

/* ---- Added sections (not in the Figma frame): built from the screen's own card / label / pill styles and
   product photos already pulled from this Figma file. ---- */
const imgPlus = "assets/Model/1fb59.svg";
type PairItem = { brand: string; name: string; price: string; img: string; crop?: boolean };
const pairing: PairItem[] = [
  { brand: "Yoho", name: "Tan Leather Loafers", price: "₹1,499", img: "assets/Product/pair-loafers.png" },
  { brand: "Yoho", name: "White Chunky Sneakers", price: "₹1,499", img: "assets/Product/pair-sneakers-look.png", crop: true },
  { brand: "Bershka", name: "Cropped Bomber Jacket", price: "₹2,799", img: "assets/Product/pair-bomber.png" },
];
type MoreItem = { brand: string; name: string; vendor: string; price: string; img: string; aspect: string };
const moreLeft: MoreItem[] = [
  { brand: "Libas", name: "Ivory Chikankari Kurta Set", vendor: "Buy on Myntra for", price: "₹4,199", img: "assets/Product/more-kurta-set.png", aspect: "1080/1348" },
  { brand: "FabIndia", name: "Mint Embroidered Kurta", vendor: "Buy on Nykaa for", price: "₹1,999", img: "assets/Product/more-mint-kurta.png", aspect: "1677/2500" },
];
const moreRight: MoreItem[] = [
  { brand: "Akhilam", name: "Blue Silk Saree", vendor: "Buy on Ajio for", price: "₹1,950", img: "assets/Product/more-blue-saree.png", aspect: "1728/2432" },
  { brand: "Sabyasachi", name: "Banarasi Silk Saree", vendor: "Buy on Amazon for", price: "₹6,999", img: "assets/Product/more-banarasi.png", aspect: "2000/2678" },
];
const sectionLabel = "[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px] whitespace-nowrap";

function PairCard({ it }: { it: PairItem }) {
  return (
    <div data-toast={`${it.name} · ${it.price}`} className="tap cursor-pointer bg-[#1f1f1f] content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[8px] relative rounded-[20px] shrink-0 w-[140px]" data-name="Pairing item">
      <div className="h-[150px] overflow-clip relative rounded-[14px] shrink-0 w-full bg-white">
        {it.crop
          ? <div className="absolute inset-0 overflow-hidden"><img alt="" draggable={false} className="absolute h-[882.76%] left-[-300%] max-w-none top-[-532.76%] w-[445.28%]" src={it.img} /></div>
          : <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={it.img} />}
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[8px] relative shrink-0 w-full">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] w-full" style={dm}>{it.brand}</p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.3] relative shrink-0 text-[14px] text-white w-full" style={dm}>{it.name}</p>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[3px] relative rounded-[26px] shrink-0">
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[12px] text-white whitespace-nowrap" style={dm}>{it.price}</p>
          </div>
          <div data-toast={`Added ${it.name} to cart`} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[26px]" data-name="Add">
            <MaskIcon src={imgPlus} size={16} color="#959595" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MoreCard({ it, go }: { it: MoreItem; go: (r: string) => void }) {
  return (
    <div data-toast={`${it.name} · ${it.price}`} className="cursor-pointer bg-[#1f1f1f] content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[8px] relative rounded-[20px] shrink-0 w-full" data-name="More like this item">
      <div className="relative rounded-bl-[14px] rounded-br-[14px] shrink-0 w-full" style={{ aspectRatio: it.aspect }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[14px] rounded-br-[14px] size-full" src={it.img} />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[8px] relative shrink-0 w-full">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] w-full" style={dm}>{it.brand}</p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.3] relative shrink-0 text-[14px] text-white w-full" style={dm}>{it.name}</p>
        <a data-toast="" onClick={(e: any) => { e.stopPropagation(); go("orderConfirmed"); }} className="buy-row content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-normal leading-[1.4] min-w-px relative text-[#b8b5b0] text-[12px] text-left" style={dm}>{it.vendor}</p>
          <div className="price-pill bg-[rgba(255,255,255,0.07)] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[3px] relative rounded-[26px] shrink-0">
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[12px] text-left text-white whitespace-nowrap" style={dm}>{it.price}</p>
          </div>
        </a>
      </div>
      <LikeButton className="right-[10px] top-[10px]" />
    </div>
  );
}

function Product({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-center pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3665" data-name="Product Details">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] items-center justify-between overflow-clip relative shrink-0 to-[rgba(17,17,17,0)] w-full z-[6]" data-node-id="230:3666" data-name="Frame">
        <div onClick={() => go("forYou")} className="tap cursor-pointer border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[40px]" data-node-id="230:3667" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3668" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="230:3669">
          <div className="tap border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[999px] shrink-0 size-[36px]" data-node-id="230:3670" data-toast="Link copied — ready to share" data-name="Frame">
            <MaskIcon src={imgRectangle376} size={16} />
          </div>
          <LikeButton inline nodeId="230:3672" />
        </div>
      </div>
      <div className="no-scrollbar content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px relative w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[130px] overflow-y-auto overflow-x-hidden" data-node-id="230:3674" data-name="body">
        <DragCarousel className="relative shrink-0 w-[calc(100%+8px)] -mr-[8px]">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="230:3675">
            <div className="content-stretch flex h-[245px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[184px]" data-node-id="230:3676">
              <div className="aspect-[1500/2000] flex-[1_0_0] min-w-px relative" data-node-id="230:3677" data-name="image 16">
                <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
              </div>
            </div>
            <div className="content-stretch flex h-[245px] items-center overflow-clip relative rounded-[8px] shrink-0 w-[184px]" data-node-id="230:3678">
              <div className="aspect-[1500/2000] flex-[1_0_0] min-w-px relative" data-node-id="230:3679" data-name="image 16">
                <img alt="" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage17} />
              </div>
            </div>
          </div>
        </DragCarousel>
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="230:3680" data-name="Frame">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="230:3681" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-bold leading-[1.4] relative shrink-0 text-[17px] text-white whitespace-nowrap" data-node-id="230:3682" style={dm}>
              DressBerry
            </p>
          </div>
          <a onClick={() => go("chatLanding")} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex gap-[12px] items-center justify-center overflow-clip px-[12px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="230:3683" data-name="Frame">
            <MaskIcon src={imgRectangle378} size={20} color="#959595" />
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3685" style={dm}>
              Style me
            </p>
          </a>
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.44] relative shrink-0 text-[#b8b5b0] text-[14px] w-full" data-node-id="230:3686" style={dm}>
          Floral Wrap Midi Dress in soft crepe with a self-tie waist belt
        </p>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="230:3687" data-name="Frame">
          <a onClick={() => go("cart")} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[12px] items-center justify-center min-w-px overflow-clip px-[12px] py-[8px] relative rounded-[26px]" data-node-id="230:3688" data-name="Frame">
            <MaskIcon src={imgRectangle379} size={20} color="#959595" />
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3690" style={dm}>
              Add to cart
            </p>
          </a>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="230:3691">
            <a onClick={() => go("orderConfirmed")} className="tap bg-[#f0f0f0] content-stretch cursor-pointer flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip px-[12px] py-[8px] relative rounded-[28px] shadow-[0px_0px_36px_0px_rgba(244,241,255,0.3)]" data-name="Frame">
              <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#1e1e1e] text-[15px] text-left whitespace-nowrap" data-node-id="230:3692" style={dm}>
                Buy on Ajio
              </p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="230:3693" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] whitespace-nowrap" data-node-id="230:3694" style={dm}>
            Compare Prices
          </p>
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-node-id="230:3695">
            <PriceCard nodeId="230:3696" logo={imgImage12} store="Ajio" price={`₹1,199 `} note="2 day delivery" stops={ajioStops} onClick={() => go("orderConfirmed")} />
            <PriceCard nodeId="230:3708" logo={imgImage13} store="Myntra" price={`₹1,299 `} note="Get it by Tues, 16 Sept" stops={myntraStops} onClick={() => go("orderConfirmed")} />
          </div>
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#666] text-[11.5px] w-[min-content]" data-node-id="230:3720" style={dm}>
            Prices last checked a few minutes ago. Mirr may earn a commission.
          </p>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3721" data-name="Frame">
          <p className="font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px] whitespace-nowrap" data-node-id="230:3722" style={dm}>
            DETAILS
          </p>
          <p className="font-['DM_Sans'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#8c8a87] text-[14px] w-[min-content]" data-node-id="230:3723" style={dm}>
            A flowy wrap-style midi dress in soft floral crepe, cinched at the waist with a self-tie belt. Breathable, lightly lined, perfect for daytime events and golden-hour photos.
          </p>
        </div>
        {/* ---- Added: Pairing suggestions ---- */}
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Pairing suggestions">
          <p className={sectionLabel} style={dm}>PAIRING SUGGESTIONS</p>
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.44] relative shrink-0 text-[#b8b5b0] text-[14px] w-full" style={dm}>
            Pair this with loafers or white sneakers, and a cropped jacket for cooler evenings.
          </p>
          <DragCarousel className="relative shrink-0 w-[calc(100%+8px)] -mr-[8px] pt-[4px]">
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0 pr-[8px]">
              {pairing.map(it => <PairCard key={it.name} it={it} />)}
            </div>
          </DragCarousel>
        </div>
        {/* ---- Added: More like this ---- */}
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="More like this">
          <p className={sectionLabel} style={dm}>MORE LIKE THIS</p>
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">{moreLeft.map(it => <MoreCard key={it.name} it={it} go={go} />)}</div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative">{moreRight.map(it => <MoreCard key={it.name} it={it} go={go} />)}</div>
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-t bottom-0 from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] z-[5] pointer-events-none" data-node-id="230:3724" />
      <Composer nodeId="230:3725" className="absolute left-[8px] right-[8px] bottom-[48px] z-[6]" leftIcon={imgRectangle380} mascot={imgImage4} onLeft={() => go("chatHistory")} onTap={() => go("chatLanding")} />
    </div>
  );
}
(window as any).Screens.product = Product;
})();
