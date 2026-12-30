// Everything here does something you can see. g: section, at/fx: what it gives, d: a lasting effect, rep: can be bought once every season, gk: goalkeeper's version of the name
const NEWSHOP={
 boot:{n:'Custom-made boots',p:900,g:0,at:{S:2}},wall:{n:'Rebound wall',p:2500,g:0,at:{A:3},gk:'Ball-launching machine'},gym:{n:'Home gym',p:6000,g:0,at:{H:4},gk:'Positioning cameras in your goal'},
 sprint:{n:'Private sprint coach',p:12e3,g:0,at:{P:4},gk:'Private diving coach'},drib:{n:'Dribbling coach',p:15e3,g:0,at:{D:4},gk:'Private reflex coach'},fin:{n:'Finishing coach',p:18e3,g:0,at:{S:4},gk:'Private handling coach'},def:{n:'One-to-one defending coach',p:12e3,g:0,at:{F:4},gk:'Command-of-your-box coach'},pas:{n:'Passing masterclass',p:22e3,g:0,at:{A:4},gk:'Distribution coach'},
 camp:{n:'Summer camp for your weakest stat',p:3e4,g:0,rep:1,weak:2},ana:{n:'Your own video analyst',p:8e4,g:0,fx:{men:5,mgr:6}},coach:{n:'Full-time skills coach',p:25e4,g:0,d:'You improve 12% faster, every season'},legend:{n:'A year with a retired great',p:6e5,g:0,fx:{pot:2,men:3}},
 hol:{n:'A proper holiday',p:4000,g:1,rep:1,fx:{mor:14,fit:8}},physio:{n:'Private physio',p:9000,g:1,d:'15% fewer injuries'},treat:{n:'Two weeks at a recovery clinic',p:16e3,g:1,rep:1,fx:{fit:26}},diet:{n:'Weight and conditioning plan',p:7000,g:1,rep:1,fx:{xw:-4,fit:8}},
 chef:{n:'Personal chef',p:6e4,g:1,d:'+8 Fitness every season, and weight stays down'},psych:{n:'Sports psychologist',p:12e4,g:1,d:'Morale never collapses, and you are better in big games'},lab:{n:'Home recovery lab',p:1.2e6,g:1,d:'30% fewer injuries, and you age slower'},
 debt:{n:'Clear your family\'s debts',p:28e3,g:2,fx:{mor:18},d:'Cheaper to live from now on'},law:{n:'Contract lawyer',p:4e4,g:2,d:'+15% chance when you demand more money'},scoutr:{n:'Agent\'s scouting network',p:9e4,g:2,d:'More clubs come for you, and bigger ones'},house:{n:'Family house',p:45e4,g:2,fx:{mor:12},d:'+4 Morale every season'},mumh:{n:'A house for your mum',p:38e4,g:2,fx:{mor:30},d:'+3 Morale every season'},
 prop:{n:'Property portfolio',p:3e6,g:2,d:'Pays you £210k every season'},pitch:{n:'New pitch for your boyhood club',p:2e6,g:2,fx:{mor:10},d:'They get stronger, and it builds your legacy'},own:{n:'Buy your boyhood club',p:12e6,g:2,d:'They climb the leagues, and it is yours when you retire'}};
const NEWK={kc:{n:'Cones and a ladder',p:15,at:{D:2}},kb:{n:'Resistance bands',p:22,at:{H:2}},k5:{n:'Physio visit',p:45,fx:{fit:18},rep:1},k1:{n:'Boots that fit',p:55,at:{P:3}},kg:{n:'Goal for the garden',p:65,at:{S:3},gk:'Gloves that grip'},k2:{n:'Rebound net',p:75,at:{A:3}},kt:{n:'Bag of balls and a wall target',p:90,at:{S:2,A:1}},k3:{n:'Bus pass',p:120,fx:{fit:16}},kw:{n:'Weights and lessons',p:140,at:{H:4},from:13},kp:{n:'Ten private coaching sessions',p:180,weak:3},k6:{n:'Week at a football camp',p:240,at:{D:2},fx:{pot:1}}};
for(const k in SHOP)delete SHOP[k];for(const k in KSHOP)delete KSHOP[k];for(const k in KFX)delete KFX[k];
for(const k in NEWSHOP)SHOP[k]=[NEWSHOP[k].n,NEWSHOP[k].p,''];for(const k in NEWK)KSHOP[k]=[NEWK[k].n,NEWK[k].p,''];
const SEC=['Get better','Stay fit and happy','Home and future'],itm=(s,k)=>s.kid?NEWK[k]:NEWSHOP[k],yr=s=>s.kid?'k'+s.age:s.season;
const owned=(s,k)=>itm(s,k)?.rep?(s.rep||{})[k]===yr(s):s.own.includes(k);
const weakest=s=>{const a=attrs(s),key={GK:'PSADFH',DEF:'PAFH',MID:'PSAD',WNG:'PSAD',ST:'PSDH'}[s.pos];return[...key].sort((x,y)=>a[SI[x]][1]-a[SI[y]][1])[0]};
const itemFx=(s,k)=>{const i=itm(s,k);return{...(i.fx||{}),...(i.weak?{at:{[weakest(s)]:i.weak}}:i.at?{at:i.at}:{})}};
const itemName=(s,k)=>s.pos==='GK'&&itm(s,k).gk||itm(s,k).n;
const itemGives=(s,k)=>{const i=itm(s,k),f=itemFx(s,k),g=gains(s,f).map(gtxt);if(f.xw&&s.age>=18)g.unshift(`−${Math.min(4,Math.max(0,Math.round(over(s)+1)))} kg`);return[g.join(', '),i.d].filter(Boolean).join('. ')+(i.rep?'. Every season':'')};
function shopShowF(s,k){const i=itm(s,k);return!(k==='debt'&&s.wealth!=='poor')&&!(i.from&&s.age<i.from)&&!(k==='diet'&&over(s)<2)&&!(k==='legend'&&s.age>29)&&!(k==='coach'&&s.age>29&&!owned(s,k))}
canBuyF=s=>s.over||s.view.first||s.view.start?[]:Object.keys(shopOf(s)).filter(k=>shopShowF(s,k)&&!owned(s,k)&&s.money>=itm(s,k).p);
function buy(s,k){const i=itm(s,k);if(!i||owned(s,k)||s.money<i.p)return;const name=itemName(s,k),f=itemFx(s,k);s.money-=i.p;applyFx(s,{...f,soft:.1});if(i.rep)(s.rep=s.rep||{})[k]=yr(s);else s.own.push(k);
 if(k==='own')s.st[s.boy]+=4;if(k==='mumh')s.legacy+=15;if(k==='scoutr')s.fl.clause=1;const pr=k==='mumh'&&s.fl.promise,big=['own','pitch','mumh','debt','legend'].includes(k);
 if(big)s.log.push({a:s.age,t:pr?'You kept a promise made in a cold hallway':'Bought',c:pr?'A house for your mum, with radiators in every room':name,big:1})}
const raiseP0=raiseP;raisePF=s=>clamp(raiseP0(s)+(s.own.includes('law')?.15:0),.05,.92);
// ---------- fewer, better scenarios: these ones were padding, or repeated what the practical decisions now do
const CUT=new Set('spurt oldpro freekick diet video bigfish troll leak letter doc r_oldpost r_neigh r_var r_press r_concuss r_booed r_country r_rent b_xmas b_strength p_family p_bonus v_sir v_record v_stairs w_mania k_wall k_sports k_small k_boots k_futsal k_games k_ref k_posn'.split(' '));
for(const L of[EV,KEV])for(let i=L.length-1;i>=0;i--)if(CUT.has(L[i].id))L.splice(i,1);
