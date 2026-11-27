// 230:3603 — Settings
(() => {
const { MaskIcon, stop } = (window as any).Lib;
const imgImage12 = "assets/Settings/2177a.png";
const imgChevronLeft = "assets/Settings/ce2ca.svg";
const imgRectangle376 = "assets/Settings/f2ea3.svg";
const imgRectangle377 = "assets/Settings/eb53b.svg";
const imgFrame = "assets/Settings/548b5.svg";
const imgChevronLeft1 = "assets/Settings/71c57.svg";
const imgRectangle378 = "assets/Settings/1fb59.svg";
const imgRectangle379 = "assets/Settings/33c23.svg";

const dm = { fontVariationSettings: '"opsz" 14' };
const label = "[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] tracking-[1px] whitespace-nowrap";
const rowText = "[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-left text-white whitespace-nowrap";
const card = (h: number, m = "-32.45 -6.7262e-8 5.5055e-9 -9.7988 311 74.5") => ({ backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 344 ${h}' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(${m})'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(23,27,25,1)' offset='0.68269'/><stop stop-color='rgba(41,41,41,1)' offset='1'/></radialGradient></defs></svg>")` });

function Row({ first, onClick, children, nodeId, className = "justify-between" }: any) {
  return (
    <a onClick={onClick} className={"row-hover cursor-pointer content-stretch flex items-center overflow-clip py-[14px] relative shrink-0 w-full " + className + (first ? "" : " border-[rgba(255,255,255,0.08)] border-solid border-t")} data-node-id={nodeId} data-name="Frame">
      {children}
    </a>
  );
}
const Chevron = () => (
  <div className="flex items-center justify-center relative shrink-0">
    <div className="flex-none rotate-180">
      <div className="relative size-[16px]" data-name="chevron-left">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft1} />
      </div>
    </div>
  </div>
);
const Toggle = () => (
  <div className="h-[32px] relative shrink-0 w-[56px]" data-name="Frame">
    <div className="absolute inset-[-37.5%_-28.57%_-62.5%_-28.57%]">
      <img alt="" className="block max-w-none size-full" src={imgFrame} />
    </div>
  </div>
);

function Settings({ go }: { go: (r: string) => void }) {
  return (
    <div className="bg-[#111] content-stretch flex flex-col gap-[12px] items-center pb-[48px] pt-[32px] px-[8px] relative size-full overflow-hidden" data-node-id="230:3603" data-name="Settings">
      <div className="bg-gradient-to-b content-stretch flex from-[#111] from-[61.076%] gap-[12px] h-[40px] items-center justify-center relative shrink-0 to-[rgba(17,17,17,0)] w-full" data-node-id="230:3604" data-name="Frame">
        <p className="[word-break:break-word] font-['DM_Sans'] font-extrabold leading-[1.12] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap" data-node-id="230:3605" style={dm}>
          Settings
        </p>
        <div onClick={() => go("forYou")} className="tap cursor-pointer -translate-y-1/2 absolute border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex items-center justify-center left-0 overflow-clip p-[8px] rounded-[999px] size-[40px] top-1/2" data-node-id="230:3606" data-name="Frame">
          <a className="block cursor-pointer relative shrink-0 size-[20px]" data-node-id="230:3607" data-name="chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
          </a>
        </div>
      </div>
      <div className="no-scrollbar flex-[1_0_0] min-h-0 w-[calc(100%+16px)] -mx-[8px] px-[8px] -mb-[48px] pb-[48px] overflow-y-auto">
        <div className="content-stretch flex flex-col gap-[24px] h-[891px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3608" data-name="Frame">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3609" data-name="Frame">
            <p className={label} data-node-id="230:3610" style={dm}>{`PEOPLE & STYLES`}</p>
            <div className="content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="230:3611" style={card(149)} data-name="Frame">
              {["Vinita", "Shwas"].map((n, i) => (
                <Row key={n} first={!i} onClick={() => go("yourStyles")}>
                  <p className={rowText} style={dm}>{n}</p>
                  <MaskIcon src={imgRectangle376} size={16} color="var(--text\/icon,#8a96a3)" />
                </Row>
              ))}
              <Row nodeId="230:3618" className="gap-[8px]" onClick={() => go("model")}>
                <MaskIcon src={imgRectangle377} size={16} color="var(--text\/icon,#8a96a3)" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-normal leading-[1.4] min-w-px relative text-[15px] text-[rgba(255,255,255,0.6)] text-left" data-node-id="230:3620" style={dm}>
                  Add Person
                </p>
              </Row>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3621" data-name="Frame">
            <p className={label} data-node-id="230:3622" style={dm}>PREFERENCES</p>
            <div className="content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="230:3623" style={card(221, "-32.45 -9.9765e-8 5.5055e-9 -14.534 311 110.5")} data-name="Frame">
              <Row first nodeId="230:3624" onClick={() => go("setNotifications")}><p className={rowText} style={dm}>Notifications</p><Toggle /></Row>
              <Row nodeId="230:3628" onClick={() => go("lockOn")}><p className={rowText} style={dm}>Smart LockScreen</p><Toggle /></Row>
              <Row nodeId="230:3632" onClick={() => go("setUnits")}><p className={rowText} style={dm}>Units (cm/ in)</p><Chevron /></Row>
              <Row nodeId="230:3635" onClick={() => go("setLanguage")}><p className={rowText} style={dm}>Language</p><Chevron /></Row>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3638" data-name="Frame">
            <a className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="230:3639">
              <p className="[word-break:break-word] font-['DM_Sans'] font-semibold leading-[1.4] relative shrink-0 text-[#b8b5b0] text-[12px] text-left tracking-[1px] whitespace-nowrap" data-node-id="230:3640" style={dm}>
                CONNECTORS
              </p>
              <div onClick={() => go("setConnectors")} className="tap cursor-pointer bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex gap-[4px] items-center overflow-clip pl-[8px] pr-[12px] py-[4px] relative rounded-[26px] shrink-0" data-node-id="230:3641" data-name="Frame">
                <MaskIcon src={imgRectangle378} size={20} color="#959595" />
                <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3643" style={dm}>
                  Add
                </p>
              </div>
            </a>
            <div onClick={() => go("setConnectors")} className="tap cursor-pointer content-stretch flex flex-col items-start overflow-clip p-[12px] relative rounded-[36px] shrink-0 w-full" data-node-id="230:3644" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 45' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-32.45 -2.0314e-8 5.5055e-9 -2.9594 311 22.5)'><stop stop-color='rgba(5,13,10,1)' offset='0.36538'/><stop stop-color='rgba(23,17,15,1)' offset='0.52404'/><stop stop-color='rgba(41,22,20,1)' offset='0.68269'/><stop stop-color='rgba(77,31,31,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
              <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="230:3645" data-name="Frame">
                <div className="flex flex-row items-center self-stretch" data-node-id="230:3646">
                  <div className="aspect-[27/27] h-full relative rounded-[999px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.4)] shrink-0" data-name="image 12">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[999px]">
                      <img alt="" className="absolute left-[-22.22%] max-w-none size-[144.44%] top-[-22.22%]" src={imgImage12} />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-semibold leading-[1.4] min-w-px relative text-[15px] text-[rgba(255,255,255,0.95)] text-left" data-node-id="230:3647" style={dm}>
                  Pinterest
                </p>
                <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.45)] text-left whitespace-nowrap" data-node-id="230:3648" style={dm}>
                  Connected
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="230:3649" data-name="Frame">
            <p className={label} data-node-id="230:3650" style={dm}>SUPPORT</p>
            <div className="content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="230:3651" style={card(149)} data-name="Frame">
              <Row first nodeId="230:3652" onClick={() => go("setHelp")}><p className={rowText} style={dm}>Help Center</p><Chevron /></Row>
              <Row nodeId="230:3655" onClick={() => go("setPrivacy")}><p className={rowText} style={dm}>Privacy Policy</p><Chevron /></Row>
              <Row nodeId="230:3658" onClick={() => go("setTerms")}><p className={rowText} style={dm}>Terms of Service</p><Chevron /></Row>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="230:3661" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 344 49' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.6000000238418579'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.05 0.05 -0.0088978 5.1696 39 24.5)'><stop stop-color='rgba(5,13,10,1)' offset='0'/><stop stop-color='rgba(23,17,15,1)' offset='0.25'/><stop stop-color='rgba(41,22,20,1)' offset='0.5'/><stop stop-color='rgba(77,31,31,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Frame">
            <Row first nodeId="230:3662" onClick={() => go("consent")}>
              <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[#d9594d] text-[15px] text-left whitespace-nowrap" data-node-id="230:3663" style={dm}>
                Log out
              </p>
              <MaskIcon src={imgRectangle379} size={16} color="#d9594d" />
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
}
(window as any).Screens.settings = Settings;
})();
