import { useRef } from "react";
import { t } from "../i18n";
import type { GameKey } from "../types";
const panorama = "/void-deck-panorama.png";

const memories:Record<GameKey,[string,string]> = {
  marbles: ["A circle on the ground", "Draw a ring on the ground and everyone could join in. A swirl of glass in a pocket was all you needed to bring to the next game."],
  "pick-up-sticks": ["Quiet hands at the table", "At a table downstairs, a bundle of coloured sticks could keep a whole group quiet. Everyone watched for the tiniest twitch."],
  carom: ["A seat at the board", "At the void deck, the click of a striker drew neighbours to the board. Those waiting for a turn could lean in and suggest a better angle."],
  "tin-can-knockdown": ["A second life for a tin", "At a kampong gathering, a few empty tins could become a tower. One player took aim while a friend waited to stack them up again."],
  "sky-1942": ["Above the harbour", "Imagine looking down on Singapore from a plane. In the little gaps between ships you might spot a bumboat heading for the river."],
  "galaxy-defenders": ["After the lights came on", "A row of lit windows in the flats could look like a whole galaxy. Imagine turning the void deck into a control room for the evening."]
};
export default function HeritageStory({game}:{game:GameKey}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name,body] = memories[game];
  const focus: Record<GameKey, string> = {
    marbles:"50%", "pick-up-sticks":"39%", carom:"64%",
    "tin-can-knockdown":"5%", "sky-1942":"82%", "galaxy-defenders":"99%"
  };
  return <>
    <button type="button" className="memory-link" onClick={()=>ref.current?.showModal()}>{t("A neighbourhood story")}</button>
    <dialog className="play-guide story-panel" ref={ref} aria-label={t(name)}>
      <figure><img src={panorama} style={{objectPosition:focus[game]+" 65%"}} alt={t("Neighbours playing together beneath a housing block.")}/></figure>
      <h2>{t(name)}</h2><p>{t(body)}</p>
      <button className="primary-button" onClick={()=>ref.current?.close()}>{t("Close")}</button>
    </dialog>
  </>;
}
