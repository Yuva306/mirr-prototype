// 240:958 — AI Chat - Footwear Suggestions
(() => {
const imgYohoPhotograph = "assets/Footwear/15254.png";
const imgFrame = "assets/Footwear/40b56.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

function Shoe({ onClick }: any) {
  return (
    <div onClick={onClick} className="tap cursor-pointer bg-[#94967b] content-stretch flex flex-col h-[107.524px] items-start overflow-clip relative rounded-[8px] shrink-0 w-[66px]" data-name="Yoho">
      <div className="aspect-[89.9237289428711/96.58474731445312] relative rounded-[9.992px] shrink-0 w-full" data-name="Yoho photograph">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9.992px] size-full" src={imgYohoPhotograph} />
      </div>
      <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['DM_Sans'] font-normal gap-[2px] h-[36.636px] items-start leading-[normal] overflow-clip pt-[4px] px-[4px] relative shrink-0 text-left w-full" data-name="Product label">
        <p className="relative shrink-0 text-[#d2d0cb] text-[9.159px] w-[21px]" style={dm}>Yoho</p>
        <p className="relative shrink-0 text-[9.658px] text-white w-[42px]" style={dm}>₹1499.00</p>
      </a>
    </div>
  );
}

function Footwear({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] relative size-full" data-node-id="240:958" data-name="AI Chat - Footwear Suggestions">
      <div className="absolute content-stretch flex flex-col gap-[16px] h-[800px] items-start left-0 overflow-clip p-[16px] top-0 w-[360px]" data-node-id="240:959" data-name="Frame">
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="240:960" data-name="Frame">
          <a onClick={() => go("chatMid")} className="tap block cursor-pointer relative shrink-0 size-[40px] rounded-full" data-node-id="240:961" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
          </a>
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[1.24] min-w-px relative text-[17px] text-center text-white" data-node-id="240:963" style={dm}>
            Footwear Suggestions
          </p>
          <div className="relative shrink-0 size-[40px]" data-node-id="240:964" data-name="Frame" />
        </div>
        <div className="content-stretch flex items-start justify-end overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="240:965" data-name="Frame">
          <div className="bg-[rgba(240,240,240,0.8)] content-stretch flex items-start overflow-clip px-[16px] py-[11px] relative rounded-[18px] shrink-0" data-node-id="240:966" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-medium leading-[1.24] relative shrink-0 text-[#141414] text-[14px] whitespace-nowrap" data-node-id="240:967" style={dm}>
              Yes please!
            </p>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-start overflow-clip px-[16px] py-[12px] relative rounded-[18px] shrink-0" data-node-id="240:968" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.32] relative shrink-0 text-[14px] text-white w-[290px]" data-node-id="240:969" style={dm}>
            Here are a couple of pairs that go well with the olive outfit:
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 p-[2px] -m-[2px]" data-node-id="240:970" data-name="Frame">
          <Shoe onClick={() => go("product")} />
          <Shoe onClick={() => go("product")} />
        </div>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 p-[2px] -m-[2px]" data-node-id="240:981" data-name="Frame">
          <a onClick={() => go("cart")} className="tap bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.18)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[16px] py-[10px] relative rounded-[20px] shrink-0" data-node-id="240:982" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[15px] text-left text-white whitespace-nowrap" data-node-id="240:983" style={dm}>
              Add to cart
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
(window as any).Screens.chatFootwear = Footwear;
})();
