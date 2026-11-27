// 230:3999 — Likes
(() => {
const { focusThen } = (window as any).Lib;
const imgImage22 = "assets/Likes/6afd8.png";
const imgImage24 = "assets/Likes/d6c0c.png";
const imgImage26 = "assets/Likes/c34c8.png";
const imgImage28 = "assets/Likes/7ec6d.png";
const imgImage23 = "assets/Likes/1101e.png";
const imgImage25 = "assets/Likes/f8139.png";
const imgImage27 = "assets/Likes/32a28.png";
const imgImage29 = "assets/Likes/ef6f9.png";
const imgEllipse = "assets/Likes/c881d.png";
const imgChevronLeft = "assets/Likes/ce2ca.svg";
const imgHeart = "assets/Likes/2da34.svg";
const imgRectangle376 = "assets/Likes/c0ff9.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
type Item = [string, string, string, string, string, string]; // img, aspect, brand, name, vendor, price
const leftCol: Item[] = [
  [imgImage22, "850/1275", "Zara", "Olive Button-Down Shirt", "Buy on Myntra for", "₹1,899"],
  [imgImage24, "1467/2200", "H&M", "Blue Ringer Tee & Skirt Set", "Buy on Ajio for", "₹1,299"],
  [imgImage26, "1024/1365", "Mango", "Emerald Ribbed Sweater", "Buy on Nykaa for", "₹2,199"],
  [imgImage28, "473/593", "H&M", "Pink Crew Neck Tee", "Buy on Myntra for", "₹799"],
];
const rightCol: Item[] = [
  [imgImage23, "1034/1376", "Levi's", "Classic White Tee", "Buy on Myntra for", "₹699"],
  [imgImage25, "1677/2500", "FabIndia", "Mint Embroidered Kurta", "Buy on Nykaa for", "₹1,999"],
  [imgImage27, "2048/3072", "Zara", "Oversized Blue Top", "Buy on Ajio for", "₹1,599"],
  [imgImage29, "740/1180", "Bershka", "Cropped Bomber Jacket", "Buy on Amazon for", "₹2,799"],
];

function LikeCard({ it, go }: { it: Item; go: (r: string) => void }) {
  const [img, aspect, brand, name, vendor, price] = it;
  const [liked, setLiked] = React.useState(true);
  const [pop, setPop] = React.useState(0);
  return (
    <div className="bg-[#1f1f1f] content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[8px] relative rounded-[20px] shrink-0 w-full" data-name="Frame">
      <div className="relative rounded-bl-[14px] rounded-br-[14px] shrink-0 w-full" style={{ aspectRatio: aspect }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[14px] rounded-br-[14px] size-full" src={img} />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[8px] relative shrink-0 w-full" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] w-full" style={dm}>{brand}</p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.3] relative shrink-0 text-[14px] text-white w-full" style={dm}>{name}</p>
        <a onClick={() => go("orderConfirmed")} className="buy-row content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Frame">
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-normal leading-[1.4] min-w-px relative text-[#b8b5b0] text-[12px] text-left" style={dm}>{vendor}</p>
          <div className="price-pill bg-[rgba(255,255,255,0.07)] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[3px] relative rounded-[26px] shrink-0" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[12px] text-left text-white whitespace-nowrap" style={dm}>{price}</p>
          </div>
        </a>
      </div>
      <div role="button" aria-pressed={liked} data-toast="" onClick={(e: any) => { e.stopPropagation(); const v = !liked; setLiked(v); setPop(p => p + 1); (window as any).toast(v ? "Added to Likes" : "Removed from Likes"); }}
        className="tap absolute bg-[rgba(17,17,17,0.3)] overflow-clip right-[10px] rounded-[999px] size-[24px] top-[10px]" data-name="Frame">
        <div key={pop} className={"absolute left-[4px] size-[16px] top-[4px] " + (pop ? "like-pop" : "")} data-name="heart">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={liked ? imgHeart : "assets/shared/heart-outline.svg"} />
        </div>
      </div>
    </div>
  );
}

function Likes({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-start pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3999" data-name="Likes">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center justify-center relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id="230:4000" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="230:4001" style={dm}>
          Likes
        </p>
        <div onClick={() => go("forYou")} className="tap cursor-pointer absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-0 overflow-clip p-[8px] rounded-[999px] size-[40px] top-0" data-node-id="230:4002" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:4003" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
      </div>
      <div className="no-scrollbar flex-[1_0_0] min-h-0 w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[110px] overflow-y-auto">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:4004" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="230:4005" data-name="Frame">
            {leftCol.map(it => <LikeCard key={it[3]} it={it} go={go} />)}
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="230:4050" data-name="Frame">
            {rightCol.map(it => <LikeCard key={it[3]} it={it} go={go} />)}
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-t from-[#111] h-[119px] left-0 to-[rgba(17,17,17,0)] top-[681px] via-[78.665%] via-[rgba(17,17,17,0.7)] w-[360px] pointer-events-none" data-node-id="230:4095" data-name="Frame" />
      <div className="absolute content-stretch flex gap-[8px] h-[45px] items-center left-[8px] overflow-clip top-[707px] w-[344px]" data-node-id="230:4096" data-name="Frame">
        <div className="tap bg-[rgba(255,255,255,0.1)] content-stretch flex h-[45px] items-center justify-center overflow-clip relative rounded-[26px] shrink-0 w-[47px]" data-node-id="230:4097" data-toast="Opened style editor" data-name="Frame">
          <div className="flex items-center justify-center relative shrink-0 size-[27.138px]" data-node-id="230:4098">
            <div className="flex-none rotate-[-28.63deg]">
              <div className="content-stretch flex items-center relative size-[20px]" data-name="Icon">
                <div className="content-stretch flex items-center relative shrink-0">
                  <div className="relative shrink-0 size-[24px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--color-text-on-accent,white)] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[32.566px_32.566px] size-[24px] top-1/2" style={{ maskImage: `url("${imgRectangle376}")` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a onClick={focusThen(() => go("chatLanding"))} className="composer bg-[rgba(255,255,255,0.1)] content-stretch cursor-text flex flex-[1_0_0] gap-[10px] h-[45px] items-center justify-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[10px] relative rounded-[26px]" data-node-id="230:4099" data-name="Frame">
          <div className="relative shrink-0 size-[22px]" data-node-id="230:4100" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="22" src={imgEllipse} width="22" />
          </div>
          <span className="caret" />
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.6)] text-left whitespace-nowrap" data-node-id="230:4101" style={dm}>
            Ask Mirr
          </p>
        </a>
      </div>
    </div>
  );
}
(window as any).Screens.likes = Likes;
})();
