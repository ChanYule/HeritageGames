import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { BookOpen, Crosshair, Hand, ArrowUpRight, Trophy, type LucideIcon } from "lucide-react";
import { t, useLanguage } from "../i18n";
import { isArcadeGame } from "../gameCatalog";
import type { GameKey } from "../types";

const tips: Record<GameKey, string[]> = {
  marbles: ["Find the target letter.", "Aim at that marble first.", "Shoot it out of the ring."],
  "pick-up-sticks": ["Tap a top stick.", "Watch for movement.", "Lift without disturbing others."],
  carom: ["Place the striker on your line.", "Aim at your coins.", "Shoot towards a pocket."],
  "tin-can-knockdown": ["Choose the launch angle.", "Set the strength.", "Shoot at the base."],
  "sky-1942": ["Steer the plane.", "Fire or use auto fire.", "Loop to dodge bullets."],
  "galaxy-defenders": ["Move left or right.", "Fire through the gaps.", "Keep aliens above the line."],
};
const icons: LucideIcon[] = [Hand, Crosshair, ArrowUpRight];
export type PlayMode = "standard" | "solo" | "practice" | "duel";
type Session = {
  mode: PlayMode;
  game?: GameKey;
  endPractice: () => void;
  openGuide?: () => void;
  record: (score: number, level?: string, stars?: number) => void;
};
const SessionContext = createContext<Session>({mode:"standard", endPractice:()=>{}, record:()=>{}});
export const useSession = () => useContext(SessionContext);
type Progress = { best: number; stars: number };
export function readProgress(key: string): Progress | null {
  try {
    const item = JSON.parse(localStorage.getItem("heritage.progress." + key) ?? "null");
    return Number.isFinite(item?.best) && Number.isFinite(item?.stars) ? item : null;
  } catch { return null; }
}
function updateProgress(key: string, score: number, stars: number) {
  const previous = readProgress(key);
  try {
    localStorage.setItem("heritage.progress." + key, JSON.stringify({
      best: Math.max(score, previous?.best ?? 0),
      stars: Math.max(stars, previous?.stars ?? 0)
    }));
  } catch { /* Scores are optional when local storage is unavailable. */ }
}

export function GameSession({game, children, solo = false}: {game:GameKey; children:ReactNode; solo?:boolean}) {
  const [mode, setMode] = useState<PlayMode>(solo && !isArcadeGame(game) ? "solo" : "standard");
  const guide = useRef<HTMLDialogElement>(null);
  const [practiceDone, setPracticeDone] = useState(false);
  const [round, setRound] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const reset = (next:PlayMode) => {
    setPracticeDone(false);
    setLast(null);
    setMode(next);
    setRound(value => value+1);
  };
  const record = (score:number,level?:string,stars=0) => {
    if (mode === "practice" || !Number.isFinite(score) || score < 0) return;
    if (game !== "tin-can-knockdown" || !level) {
      setLast(score);
      updateProgress(game,score,stars);
    }
    if (level) updateProgress(game+"."+level, score, stars);
  };
  return <SessionContext.Provider value={{mode,game,record,openGuide:()=>guide.current?.showModal(),endPractice:()=>setPracticeDone(true)}}>
    <div className={"session-root venue-"+game} key={round}>{!practiceDone && children}</div>
    {last !== null && !isArcadeGame(game) && <aside className="match-again" role="status">
      <strong>{t("Match complete")} · {last}</strong>
      <button className="primary-button" onClick={()=>reset(mode)}>{t("Rematch")}</button>
    </aside>}
    {practiceDone && <PracticeEnd onPlay={()=>reset("standard")} onRetry={()=>reset("practice")} />}
    <ModeDialog game={game} mode={mode} reset={reset} guide={guide} />
  </SessionContext.Provider>;
}
function PracticeEnd({onPlay,onRetry}:{onPlay:()=>void;onRetry:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return <dialog className="play-guide" ref={ref} onCancel={onPlay}>
    <h2>{t("Practice complete")}</h2><p>{t("Practice scores stay out of your records.")}</p>
    <button onClick={onPlay}>{t("Start a match")}</button><button onClick={onRetry}>{t("Practise again")}</button>
  </dialog>;
}
function ModeDialog({game,mode,reset,guide:ref}:{game:GameKey;mode:PlayMode;reset:(mode:PlayMode)=>void;guide:React.RefObject<HTMLDialogElement>}) {
  useLanguage();
  const arcade = isArcadeGame(game);
  const choices:PlayMode[] = arcade ? ["standard","duel","practice"] : ["standard","solo","practice"];
  const labels = {
    standard: arcade ? "One player" : "Two players",
    solo: game === "pick-up-sticks" ? "Solo score chase" : "Play the computer",
    practice: arcade ? "Practice flight" : "One practice turn",
    duel:"Two-player score duel"
  };
  return <dialog ref={ref} className="play-guide" aria-labelledby="play-guide-name">
    <h2 id="play-guide-name">{t("How to play")}</h2>
    <ol>{tips[game].map((tip,index)=>{const Icon=icons[index];return <li key={tip}><Icon size={34} aria-hidden="true"/>{t(tip)}</li>})}</ol>
    <p className="guide-access">{t("The board needs sight. Screen readers can read the controls and scores.")}</p>
    <button className="primary-button" onClick={()=>ref.current?.close()}>{t("Back to game")}</button>
    <p>{t("Choose a mode to start a fresh game.")}</p>
    <div className="guide-modes">{choices.map(choice=><button key={choice} aria-pressed={mode===choice} onClick={()=>{ref.current?.close();reset(choice)}}>{t(labels[choice])}</button>)}</div>
  </dialog>;
}
export function GuideButton() {
  const {game,mode,openGuide} = useSession();
  if (!game) return null;
  return <button className="guide-button" title={t("How to play and game modes")} aria-label={t("How to play and game modes")} aria-haspopup="dialog" aria-pressed={mode!=="standard"}
    onClick={openGuide}><BookOpen size={20}/><span className="guide-caption">{t("How to play")}</span>{mode!=="standard" && <small>{t(mode==="practice"?"Practice":mode==="duel"?"Duel":"Solo")}</small>}</button>;
}
