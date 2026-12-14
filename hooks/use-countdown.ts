'use client';
import { useEffect, useState } from 'react';
export type Countdown = { days:number; hours:number; minutes:number; seconds:number };
export function useCountdown(target: string): Countdown {
  const calculate = (): Countdown => {
    const distance = Math.max(0, new Date(target).getTime() - Date.now());
    return { days:Math.floor(distance/86400000), hours:Math.floor(distance/3600000)%24, minutes:Math.floor(distance/60000)%60, seconds:Math.floor(distance/1000)%60 };
  };
  const [time,setTime] = useState<Countdown>(calculate);
  useEffect(()=>{ const timer=window.setInterval(()=>setTime(calculate()),1000); return ()=>window.clearInterval(timer); },[target]);
  return time;
}
