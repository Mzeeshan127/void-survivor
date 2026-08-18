export type Save = { bestScore:number; bestWave:number; bestTime:number; totalKills:number; shards:number; sound:boolean; shake:boolean; reduced:boolean; boosts:Record<string,number>; scores:{score:number;wave:number;time:number}[] };
const key='void-survivor-save'; const initial:Save={bestScore:0,bestWave:0,bestTime:0,totalKills:0,shards:0,sound:true,shake:true,reduced:false,boosts:{},scores:[]};
export const load=():Save=>{try{return {...initial,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return initial}};
export const save=(s:Save)=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
