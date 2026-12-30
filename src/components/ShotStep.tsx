import { t } from "../i18n";
type Props = {
  label:string;
  value:number;
  min:number;
  max:number;
  step?:number;
  disabled?:boolean;
  onChange:(next:number)=>void;
};
export default function ShotStep({label,value,min,max,step=1,disabled=false,onChange}:Props) {
  return <div className="shot-step" role="group" aria-label={label} onKeyDown={event=>{
    if (disabled || !["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : -1;
    onChange(Math.min(max, Math.max(min,value + direction)));
  }}>
    <button type="button" aria-label={t("Decrease {0}",label)} disabled={disabled || value<=min}
      onClick={()=>onChange(Math.max(min,value-step))}>−</button>
    <output aria-live="polite">{value}</output>
    <button type="button" aria-label={t("Increase {0}",label)} disabled={disabled || value>=max}
      onClick={()=>onChange(Math.min(max,value+step))}>+</button>
  </div>;
}
