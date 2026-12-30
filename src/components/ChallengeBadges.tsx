import { Award } from "lucide-react";
import { t } from "../i18n";
import type { Challenge } from "../competition";

export function periodKey(period:"day"|"week", now=new Date()) {
  const date = new Date(now.getTime()+8*3600000);
  if (period==="week") date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
  return period+"-"+date.toISOString().slice(0,10);
}

export function stampChallenge(session:Challenge) {
  if (session.status !== "final_results") return;
  try {
    localStorage.setItem("heritage.stamp."+session.type, "earned");
    if (session.period) localStorage.setItem("heritage.stamp."+session.period,"earned");
  } catch { /* A shared device may have storage disabled. */ }
}
export function ChallengeBadges() {
  let stamps:string[] = [];
  try {
    stamps = ["quick","full",periodKey("day"),periodKey("week")].filter(key=>
      localStorage.getItem("heritage.stamp."+key)==="earned");
  } catch { return null; }
  if (!stamps.length) return null;
  return <div className="game-stamps">{stamps.map(stamp=><span key={stamp}>
    <Award aria-hidden="true" size={22}/>{t(stamp==="quick" ? "Quick Challenge" : stamp==="full" ? "Full Challenge" :
      stamp.startsWith("day-") ? "Daily challenge" : "Weekly challenge")}
  </span>)}</div>;
}
