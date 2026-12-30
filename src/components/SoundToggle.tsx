import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { currentMute, subscribeMute, writeArcadeMute } from "../games/arcadePreferences";
import { t } from "../i18n";

export function useMute() {
  return useSyncExternalStore(subscribeMute, currentMute, () => false);
}

export default function SoundToggle() {
  const muted = useMute();
  const label = t(muted ? "Sound Off" : "Sound On");
  return <button className="shared-sound" type="button" title={label} aria-label={label}
    aria-pressed={!muted} onClick={() => writeArcadeMute(!muted)}>
    {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
  </button>;
}
