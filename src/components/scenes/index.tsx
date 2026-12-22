import { GenerativeAiScene } from "./GenerativeAi";
import { AgenticAiScene } from "./AgenticAi";
import { MobileAppsScene } from "./MobileApps";
import { WebDevelopmentScene } from "./WebDevelopment";
import { EcommerceScene } from "./Ecommerce";
import { CustomSoftwareScene } from "./CustomSoftware";
import { SaasScene } from "./Saas";
import { AutomationScene } from "./Automation";
import { UiUxScene } from "./UiUx";

const scenes = {
  GenerativeAi: GenerativeAiScene,
  AgenticAi: AgenticAiScene,
  MobileApps: MobileAppsScene,
  WebDevelopment: WebDevelopmentScene,
  Ecommerce: EcommerceScene,
  CustomSoftware: CustomSoftwareScene,
  Saas: SaasScene,
  Automation: AutomationScene,
  UiUx: UiUxScene,
};

export type SceneName = keyof typeof scenes;

/** Decorative service illustration. The surrounding text carries the meaning. */
export function Scene({ name, className = "" }: { name: SceneName; className?: string }) {
  const Illustration = scenes[name];
  return (
    <div className={`scene ${className}`} aria-hidden>
      <svg viewBox="0 0 480 310" preserveAspectRatio="xMidYMid slice">
        <Illustration />
      </svg>
    </div>
  );
}
