// 240:949 — Order Confirmed
(() => {
const imgFrame = "assets/OrderConfirmed/faafc.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

function OrderConfirmed({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] relative size-full" data-node-id="240:949" data-name="Order Confirmed">
      <div className="absolute content-stretch flex flex-col gap-[20px] h-[800px] items-center justify-center left-0 overflow-clip px-[32px] top-0 w-[360px]" data-node-id="240:950" data-name="Frame">
        <div className="relative shrink-0 size-[84px]" data-node-id="240:951" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.24] relative shrink-0 text-[22px] text-center text-white whitespace-nowrap" data-node-id="240:953" style={dm}>
          Order confirmed!
        </p>
        <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.65)] text-center w-[280px]" data-node-id="240:954" style={dm}>
          Your order is on its way. Mirr will keep you posted on delivery.
        </p>
        <div className="h-[32px] relative shrink-0 w-[10px]" data-node-id="240:955" data-name="Frame" />
        <a onClick={() => go("forYou")} className="tap bg-[#f0f0f0] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[28px] py-[14px] relative rounded-[28px] shrink-0" data-node-id="240:956" data-name="Frame">
          <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.24] relative shrink-0 text-[#141414] text-[15px] text-left whitespace-nowrap" data-node-id="240:957" style={dm}>
            Continue shopping
          </p>
        </a>
      </div>
    </div>
  );
}
(window as any).Screens.orderConfirmed = OrderConfirmed;
})();
