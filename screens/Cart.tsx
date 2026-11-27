// 230:3942 — Cart
(() => {
const { MaskIcon, focusThen } = (window as any).Lib;
const imgFrame = "assets/Cart/69d15.png";
const imgFrame1 = "assets/Cart/2674d.png";
const imgFrame2 = "assets/Cart/620fd.png";
const imgFrame3 = "assets/Cart/24407.png";
const imgImage4 = "assets/Cart/3e27d.png";
const imgChevronLeft = "assets/Cart/ce2ca.svg";
const imgRectangle376 = "assets/Cart/20520.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
type Item = { img: string; imgClass: string; brand: string; name: string; vendor: string; price: string };
const left: Item[] = [
  { img: imgFrame, imgClass: "h-[548.8%] left-[-144.19%] top-[-228.2%] w-[269.8%]", brand: "Dressberry", name: "Black Tailored Trousers", vendor: "Buy on Ajio for", price: "₹2,499" },
  { img: imgFrame1, imgClass: "left-0 size-full top-0", brand: "Fabindia", name: "Yellow Block-Print Midi Dress", vendor: "Buy on Nykaa for", price: "₹3,299" },
];
const right: Item[] = [
  { img: imgFrame2, imgClass: "left-0 size-full top-0", brand: "Libas", name: "Ivory Chikankari Kurta Set", vendor: "Buy on Myntra for", price: "₹4,199" },
  { img: imgFrame3, imgClass: "left-0 size-full top-0", brand: "Sabyasachi", name: "Banarasi Silk Saree", vendor: "Buy on Amazon for", price: "₹6,999" },
];

function CartCard({ it, go }: { it: Item; go: (r: string) => void }) {
  return (
    <div className="bg-[#1f1f1f] content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[8px] relative rounded-[20px] shrink-0 w-full" data-name="Frame">
      <div className="h-[177px] overflow-clip relative rounded-[14px] shrink-0 w-[168px]" data-name="Frame">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[14px]">
          <img alt="" className={"absolute max-w-none " + it.imgClass} src={it.img} />
        </div>
        <div data-toast="Removed from cart" className="tap absolute bg-[rgba(17,17,17,0.3)] left-[132px] overflow-clip rounded-[999px] size-[24px] top-[10px]" data-name="Frame">
          <div className="absolute left-[4px] top-[4px]"><MaskIcon src={imgRectangle376} size={16} /></div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[8px] relative shrink-0 w-full" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] w-full" style={dm}>{it.brand}</p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.3] relative shrink-0 text-[14px] text-white w-full" style={dm}>{it.name}</p>
        <a onClick={() => go("orderConfirmed")} className="buy-row content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Frame">
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-normal leading-[1.4] min-w-px relative text-[#b8b5b0] text-[12px] text-left" style={dm}>{it.vendor}</p>
          <div className="price-pill bg-[rgba(255,255,255,0.07)] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[3px] relative rounded-[26px] shrink-0" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[12px] text-left text-white whitespace-nowrap" style={dm}>{it.price}</p>
          </div>
        </a>
      </div>
    </div>
  );
}

function Cart({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-start pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3942" data-name="Cart">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center justify-center relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id="230:3943" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="230:3944" style={dm}>
          Cart
        </p>
        <div onClick={() => go("forYou")} className="tap cursor-pointer absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-0 overflow-clip p-[8px] rounded-[999px] size-[40px] top-0" data-node-id="230:3945" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3946" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
      </div>
      <div className="no-scrollbar content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px relative w-full overflow-y-auto" data-node-id="230:3947" data-name="Frame">
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[168px]" data-node-id="230:3948" data-name="Frame">
          {left.map(it => <CartCard key={it.name} it={it} go={go} />)}
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[168px]" data-node-id="230:3971" data-name="Frame">
          {right.map(it => <CartCard key={it.name} it={it} go={go} />)}
        </div>
      </div>
      <div className="absolute bg-gradient-to-t from-[#111] h-[105px] left-0 to-[rgba(17,17,17,0)] top-[695px] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] pointer-events-none" data-node-id="230:3994" data-name="Frame" />
      <a onClick={focusThen(() => go("chatLanding"))} className="composer bg-[rgba(255,255,255,0.1)] content-stretch cursor-text flex gap-[12px] items-center px-[24px] py-[12px] relative rounded-[26px] shrink-0 w-[344px]" data-node-id="230:3995" data-name="Frame">
        <div className="flex flex-row items-center self-stretch" data-node-id="230:3996">
          <div className="h-full relative shrink-0 w-[21px]">
            <div className="absolute left-[-11px] size-[38px] top-[-8.5px]" data-node-id="230:3997" data-name="image 4">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
            </div>
          </div>
        </div>
        <span className="caret" />
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.6)] text-left whitespace-nowrap" data-node-id="230:3998" style={dm}>
          Ask Mirr
        </p>
      </a>
    </div>
  );
}
(window as any).Screens.cart = Cart;
})();
