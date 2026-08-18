export type Upgrade = { id:string; icon:string; name:string; description:string; rarity:'common'|'rare'|'epic'; max:number; apply:(p:any)=>void };
export const weapons = [
  { id:'plasma', name:'PLASMA BLASTER', shots:1, damage:18, rate:0.18, speed:650, size:5, color:'#48e7ff' },
  { id:'shotgun', name:'ION SHOTGUN', shots:6, damage:11, rate:0.6, speed:510, size:4, color:'#ffb84a' },
  { id:'laser', name:'LASER RIFLE', shots:1, damage:52, rate:0.62, speed:1050, size:3, color:'#dc71ff' },
  { id:'orb', name:'ENERGY ORB', shots:1, damage:30, rate:0.8, speed:290, size:15, color:'#a674ff', splash:70 },
  { id:'rocket', name:'ROCKET LAUNCHER', shots:1, damage:90, rate:1.15, speed:400, size:8, color:'#ff5e87', splash:105 }
];
export const upgrades: Upgrade[] = [
  ['damage','✦','Amplified Core','+15% weapon damage','common',5,(p:any)=>p.damage*=1.15],
  ['rapid','↯','Overclock','+12% fire rate','common',5,(p:any)=>p.rate*=0.88],
  ['speed','➜','Vector Thrusters','+10% movement speed','common',5,(p:any)=>p.speed*=1.1],
  ['vitality','♥','Titanium Heart','+20 max HP and heal','rare',4,(p:any)=>{p.maxHp+=20;p.hp=Math.min(p.maxHp,p.hp+25)}],
  ['crit','✹','Targeting Matrix','+6% critical chance','rare',4,(p:any)=>p.crit+=.06],
  ['critd','✷','Critical Mass','+30% critical damage','rare',3,(p:any)=>p.critD+=.3],
  ['velocity','➤','Particle Accelerator','+18% projectile velocity','common',4,(p:any)=>p.projectileSpeed*=1.18],
  ['size','◉','Unstable Matter','+20% projectile size','common',3,(p:any)=>p.projectileSize*=1.2],
  ['multi','✣','Split Emitter','+1 projectile','epic',3,(p:any)=>p.extraShots++],
  ['xp','◇','Data Uplink','+12% XP gain','common',4,(p:any)=>p.xpGain*=1.12],
  ['dash','➠','Phase Drive','+18% dash range','rare',3,(p:any)=>p.dashPower*=1.18],
  ['cooldown','◌','Flux Capacitor','-15% dash cooldown','rare',3,(p:any)=>p.dashCd*=.85],
  ['armor','⬡','Reactive Plating','+12% armor','rare',4,(p:any)=>p.armor+=.12],
  ['regen','✚','Nanite Repair','+0.8 HP / second','epic',4,(p:any)=>p.regen+=.8],
  ['leech','☄','Siphon Field','+3% lifesteal','epic',3,(p:any)=>p.leech+=.03]
].map(([id,icon,name,description,rarity,max,apply])=>({id:id as string,icon:icon as string,name:name as string,description:description as string,rarity:rarity as Upgrade['rarity'],max:max as number,apply:apply as (p:any)=>void}));
