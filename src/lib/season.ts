/**
 * The Christmas theme switch. The whole seasonal look hangs off one attribute,
 * `data-theme="christmas"` on <html>: christmas.css recolours the site under
 * it and the decorations in components/christmas render only when it is set.
 *
 * To retire the theme for good, delete this file, styles/christmas.css,
 * components/christmas/, and the lines that import them.
 */
import { useEffect, useState } from "react";

// Inclusive, in Jakarta time (UTC+7): 1 December through 6 January.
const SEASON_START = { month: 12, day: 1 };
const SEASON_END = { month: 1, day: 6 };

const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;

// `?theme=christmas` / `?theme=default` forces the theme for this tab, so it
// can be checked outside December.
const OVERRIDE_KEY = "booklab:theme";

export function isChristmasSeason(now: Date = new Date()): boolean {
  const jakarta = new Date(now.getTime() + JAKARTA_OFFSET_MS);
  const month = jakarta.getUTCMonth() + 1;
  const day = jakarta.getUTCDate();
  return (
    (month === SEASON_START.month && day >= SEASON_START.day) ||
    (month === SEASON_END.month && day <= SEASON_END.day)
  );
}

/**
 * Runs in <head> before first paint (see pages/_document.tsx), so a themed
 * page never flashes the everyday colours first. Mirrors isChristmasSeason.
 */
export const THEME_INIT_SCRIPT = `(function(){try{
var k=${JSON.stringify(OVERRIDE_KEY)},q=new URLSearchParams(location.search).get("theme"),s=null;
try{if(q==="christmas"||q==="default")sessionStorage.setItem(k,q);s=sessionStorage.getItem(k)}catch(e){s=q}
var d=new Date(Date.now()+${JAKARTA_OFFSET_MS}),m=d.getUTCMonth()+1,a=d.getUTCDate();
var on=(m===${SEASON_START.month}&&a>=${SEASON_START.day})||(m===${SEASON_END.month}&&a<=${SEASON_END.day});
if(s==="christmas")on=true;if(s==="default")on=false;
if(on)document.documentElement.setAttribute("data-theme","christmas");
}catch(e){}})();`;

/**
 * Whether the Christmas theme is on. False for the first render (the server
 * cannot know), then follows the attribute the init script set.
 */
export function useChristmas(): boolean {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(document.documentElement.getAttribute("data-theme") === "christmas");
  }, []);
  return active;
}
