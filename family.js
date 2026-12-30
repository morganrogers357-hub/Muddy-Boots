// Coaching your kids' team opens the next generation: your child's career, with you as the parent.
function heirOf(s){const good=s.money>=1e6||s.legacy>=225;return{n:s.name,l:s.legacy,home:good?'rich':s.money>=6e4?'mid':'poor',good,g:(s.par?.g||1)+1}}
const isHeir=s=>!!s.par,famous=s=>!!s.par?.good;
const FAM=[
{id:'f_name',a:[7,11],w:30,when:isHeir,t:'The name on your back',x:s=>famous(s)?`The other parents are not watching you. They are watching ${s.par.n}, who is putting the cones out.`:`${s.par.n} is putting the cones out and telling anyone who will listen about the old days.`,o:[
 {t:'Ask to be treated like everyone else',h:'No favours',fx:{men:3,fan:8,mgr:2},r:'You carry the goalposts, like everyone else. It is a long walk.'},
 {t:'Ask for extra coaching at home',h:'You live with the coach',fx:{tec:4,mor:-3,mgr:4},r:'The washing-up is done as a passing drill.'},
 mkOpt(['Nutmeg your parent in front of everyone','The whole team has asked for this','D',.1,'The noise is unbelievable. You are grounded, proudly.',{tec:2,fan:14,mor:13},'Some things do not fade with age.',{mor:3,fan:4}]),
 mkOpt(['Pick a different position on purpose','Be your own player','M',0,'Nobody can compare you now.',{men:3,mor:6,pot:1},'You are terrible at it, and back by Sunday.',{mor:-4,men:1}])]},
{id:'f_car',a:[12,15],w:16,when:isHeir,t:'The drive home',x:'Your coach is also your parent, and you were substituted today. The car is very quiet.',o:[
 {t:'"Were you my coach or my parent today?"',h:'Somebody had to say it',fx:{men:4,mor:8},r:'A long pause. "Coach. Sorry." You stop for chips, with your parent.'},
 {t:'Put your headphones on',h:'It will pass',fx:{mor:-6,fit:3},r:'It passes. It takes until Wednesday.'},
 mkOpt(['Ask what you did wrong','Take the lesson','M',-.05,'You see it straight away. You will never do it again.',{men:3,tec:2,mgr:6},'It takes the whole journey, and then the driveway.',{mor:-7,men:2}])]},
{id:'f_shadow',a:[17,21],w:24,when:famous,t:'"Only here because of the surname"',x:s=>`A pundit has said it out loud. The programme has a photo of you next to one of ${s.par.n} at the same age.`,o:[
 {t:'Put only your first name on your shirt',h:'Your own career',fx:{men:3,mor:7,fame:5},r:'The shop has to reprint four thousand shirts.'},
 {t:'Wear the name proudly',h:'You love where you come from',fx:{fan:9,mor:5,fame:4},r:'Somebody in the family section is crying and pretending not to.'},
 mkOpt(['Answer it on the pitch','The only reply that counts','S',.1,'The pundit apologises, live, with a slight cough.',{g:1,fame:10,fan:11,mor:13},'He says it again next week.',{mor:-11,fan:-3}]),
 mkOpt(['Invite the pundit to training','Let him try to keep up','H',0,'He lasts eleven minutes and becomes your biggest fan.',{fame:7,mor:9},'He was a professional for fifteen years. Awkward.',{mor:-5,men:2}])]}];
KEV.push(FAM[0],FAM[1]);EV.push(FAM[2]);for(const e of FAM)EVM[e.id]=e;

// Three choices at a time: the core dilemma plus one that varies between plays. Kept in the view so it never changes under you.
const ALWAYS=['style','styled','agent','_yt','w_brands','h_all','boots'];
function shown(s,v,o){if(v.sh)return v.sh;const n=o.length;if(n<=3)return v.sh=o.map((_,i)=>i);
 if(v.k==='mom'){const p=o.map((x,i)=>[momOdds(s,x,v.m),i,x[4]]),safe=[...p].sort((a,b)=>b[0]-a[0])[0][1],hero=[...p].filter(x=>x[1]!==safe).sort((a,b)=>b[2]-a[2]||b[0]-a[0])[0][1],r=pick(p.filter(x=>x[1]!==safe&&x[1]!==hero))[1];return v.sh=[safe,r,hero]}
 const e=getEvent(s,v),c=e.core??(v.id==='_inj'?2:3),pool=[];for(let i=2;i<n;i++)if(ALWAYS.includes(v.id)?i===2:(i>=c||i===2))pool.push(i);
 return v.sh=[0,1,pick(pool)]}
