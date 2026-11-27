// 240:984 / 993 / 1002 / 1011 / 1020 / 1029 / 1038 — Settings detail screens (one shared Figma template)
(() => {
const imgFrame = "assets/SettingsDetail/3aa95.svg";

const dm = { fontVariationSettings: '"opsz" 14' };

function SettingsDetail({ go, title, nodeId }: { go: (r: string) => void; title: string; nodeId: string }) {
  return (
    <div className="bg-[#111] relative size-full" data-node-id={nodeId} data-name={`Settings - ${title}`}>
      <div className="absolute content-stretch flex flex-col gap-[24px] h-[800px] items-start left-0 overflow-clip p-[16px] top-0 w-[360px]" data-name="Frame">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full p-[2px] -m-[2px]" data-name="Frame">
          <a onClick={() => go("settings")} className="tap block cursor-pointer relative shrink-0 size-[40px] rounded-full" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
          </a>
          <p className="[word-break:break-word] flex-[1_0_0] font-['DM_Sans'] font-extrabold leading-[1.24] min-w-px relative text-[18px] text-white" style={dm}>
            {title}
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-center justify-center overflow-clip pt-[120px] relative shrink-0 w-full" data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[999px] shrink-0 size-[56px]" data-name="Frame" />
          <p className="[word-break:break-word] font-['DM_Sans'] font-normal leading-[1.4] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] text-center w-[260px]" style={dm}>
            {title} settings for Mirr would live here.
          </p>
        </div>
      </div>
    </div>
  );
}

const S = (window as any).Screens;
const make = (title: string, nodeId: string) => ({ go }: any) => <SettingsDetail go={go} title={title} nodeId={nodeId} />;
S.setNotifications = make("Notifications", "240:984");
S.setUnits = make("Units & Measurements", "240:993");
S.setLanguage = make("Language", "240:1002");
S.setConnectors = make("Connectors", "240:1011");
S.setHelp = make("Help Center", "240:1020");
S.setPrivacy = make("Privacy Policy", "240:1029");
S.setTerms = make("Terms of Service", "240:1038");
})();
