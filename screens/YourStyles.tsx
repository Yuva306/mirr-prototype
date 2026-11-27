// 230:3536 — Your Styles
(() => {
const { MaskIcon } = (window as any).Lib;
const imgChevronLeft = "assets/YourStyles/ce2ca.svg";
const imgRectangle376 = "assets/YourStyles/1fb59.svg";
const imgFrame = "assets/YourStyles/13a99.svg";
const imgFrame1 = "assets/YourStyles/0174d.svg";
const imgFrame2 = "assets/YourStyles/194df.svg";
const imgFrame3 = "assets/YourStyles/5824d.svg";
const imgFrame4 = "assets/YourStyles/257d5.svg";
const imgFrame5 = "assets/YourStyles/b3f6c.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const label = "[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px] whitespace-nowrap";
const measurements = [["Height", "5 ft 2 in"], ["Gender", "Female"], ["Build", "Regular"], ["Top size", "M"], ["Bottom size", "30"], ["Shoe size", "UK 6"]];
const prefs = ["Minimal", "Streetwear", "Boho", "Formal", "Athleisure", "Vintage"];

function YourStyles({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-center pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3536" data-name="Your Styles">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center justify-center relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id="230:3537" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="230:3538" style={dm}>
          Vinita’s Styles
        </p>
        <div onClick={() => go("settings")} className="tap cursor-pointer -translate-y-1/2 absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-0 overflow-clip p-[8px] rounded-[999px] size-[40px] top-1/2" data-node-id="230:3539" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3540" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
      </div>
      <div className="no-scrollbar flex-[1_0_0] min-h-0 w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[48px] overflow-y-auto">
        <div className="content-stretch flex flex-col gap-[12px] h-[796px] items-start relative shrink-0 w-full" data-node-id="230:3541" data-name="Frame">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3542" data-name="Frame">
            <p className={label} data-node-id="230:3543" style={dm}>YOUR PHOTOS</p>
            <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3544" data-name="Frame">
              <div className="tap bg-[#997366] opacity-40 relative rounded-[14px] shrink-0 size-[120px]" data-node-id="230:3545" data-toast="Opened your photo" data-name="Frame" />
              <div className="tap border-[1.5px] border-[rgba(255,255,255,0.25)] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[120px]" data-node-id="230:3546" data-toast="Opened camera / gallery" data-name="Frame">
                <p className="[word-break:break-word] font-['DM_Sans'] font-light leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[24px] whitespace-nowrap" data-node-id="230:3547" style={dm}>+</p>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.4] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="230:3548" data-name="Frame">
            <p className="font-['DM_Sans'] font-semibold relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px]" data-node-id="230:3549" style={dm}>MEASUREMENTS</p>
            <div className="content-stretch flex flex-col items-start overflow-clip px-[12px] relative rounded-[12px] shrink-0 text-[14px] w-full" data-node-id="230:3550" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 293' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-32.45 -1.3227e-7 5.5055e-9 -19.269 311 146.5)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(23,27,25,1)' offset='0.68269'/><stop stop-color='rgba(41,41,41,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
              {measurements.map(([k, v], i) => (
                <div key={k} data-toast={`Editing ${k.toLowerCase()}`} className={"row-hover cursor-pointer content-stretch flex items-center justify-between overflow-clip py-[14px] relative shrink-0 w-full " + (i ? "border-[rgba(255,255,255,0.08)] border-solid border-t" : "")} data-name="Frame">
                  <p className="font-['DM_Sans'] font-normal relative shrink-0 text-[#b8b5b0]" style={dm}>{k}</p>
                  <p className="font-['DM_Sans'] font-semibold relative shrink-0 text-white" style={dm}>{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3569" data-name="Frame">
            <p className={label} data-node-id="230:3570" style={dm}>STYLE PREFERENCES</p>
            <div className="content-center flex flex-wrap gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="230:3571" data-name="Frame">
              {prefs.map(p => (
                <div key={p} data-toast={`${p} added to your styles`} className="tap border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-name="Frame">
                  <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[13px] whitespace-nowrap" style={dm}>{p}</p>
                </div>
              ))}
              <div className="tap border border-[rgba(255,255,255,0.18)] border-solid content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="230:3584" data-toast="Add a style preference" data-name="Frame">
                <MaskIcon src={imgRectangle376} size={20} color="#959595" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3586" data-name="Frame">
            <p className={label} data-node-id="230:3587" style={dm}>FAVORITE COLORS</p>
            <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3588" data-name="Frame">
              {[[imgFrame, 35], [imgFrame1, 32], [imgFrame2, 35], [imgFrame3, 32], [imgFrame4, 32], [imgFrame5, 32]].map(([src, s]: any, i) => (
                <div key={i} data-toast="Favourite colour updated" className="tap relative shrink-0" style={{ width: s, height: s }} data-name="Frame">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={src} />
                </div>
              ))}
            </div>
          </div>
          <a onClick={() => go("settings")} className="tap bg-white content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[999px] shadow-[0px_0px_28px_0px_rgba(242,240,255,0.25)] shrink-0 w-full" data-node-id="230:3601" data-name="Frame">
            <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#121212] text-[15px] text-center whitespace-nowrap" data-node-id="230:3602" style={dm}>
              Save changes
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
(window as any).Screens.yourStyles = YourStyles;
})();
