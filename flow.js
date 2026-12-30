// The loop: one summer page of choices -> the season plays out month by month -> a report -> summer again.
// S.view.k is one of: home, run, sum, ksum, retire, end.
function startSeason(){}
function setFocus(s,k){s.focus=k;applyFx(s,{tec:{fit:-4},phy:{fit:-8},men:{mgr:4,fit:-2},fit:{fit:15,mor:-2,mgr:2},rest:{fit:20,mor:7},fame:{fame:6,fan:4,money:Math.round(s.fame*s.fame*70),mgr:-4}}[k])}
EVM.r_loanmgr.when=()=>false;
function drawPro(s,n){const out=[];
 const due=s.echo.filter(e=>e.y<=s.season+1).sort((a,b)=>a.y-b.y)[0];if(due){s.echo=s.echo.filter(e=>e!==due);s.seen[due.id]=s.season+1;out.push({k:'ev',id:due.id,why:due.why,wa:due.a})}
 while(out.length<n){const el=EV.filter(e=>eligible(s,e)&&!out.some(o=>o.id===e.id));if(!el.length)break;const f=el.filter(e=>e.w>=99);let e;if(f.length)e=f[0];else{let t=el.reduce((a,b)=>a+b.w,0)*R();e=el.find(x=>(t-=x.w)<0)||el[0]}s.seen[e.id]=s.season+1;out.push({k:'ev',id:e.id})}
 return out}
function drawKid(s,n){const out=[];while(out.length<n){const el=KEV.filter(e=>s.age>=e.a[0]&&s.age<=e.a[1]&&!s.seen[e.id]&&(!e.p||e.p===s.path)&&(!e.not||!e.not.includes(s.pos))&&(!e.when||e.when(s)));if(!el.length)break;let e=el.find(x=>x.w>=99);if(!e){let t=el.reduce((a,b)=>a+b.w,0)*R();e=el.find(x=>(t-=x.w)<0)||el[0]}s.seen[e.id]=.5;out.push({k:'ev',id:e.id})}return out}
const fix=(s,ev)=>{for(const v of ev)shown(s,v,getEvent(s,v).o);return ev};
function proHome(s){s.view={k:'home',offers:makeOffers(s),loans:s.age<=23&&shareAt(s,s.club)<.42&&s.years>0?makeLoans(s):[],renew:renewOffer(s),ev:fix(s,[...drawDev(s),...drawPro(s,1)]),pick:{}};if(s.years>0)s.view.pick.club='stay';else if(s.view.renew)s.view.pick.club='renew';if(s.agentMad){s.note=(s.note?s.note+' ':'')+agentLine(s);s.agentMad=0}}
function kNext(s){const off=kidOffers(s);s.view={k:'home',kid:1,ko:off,ev:fix(s,[...drawDev(s),...drawKid(s,1)]),pick:off.length?{club:'stay'}:{}}}
const need=s=>{const v=s.view,p=v.pick;let n=v.ev.filter((_,i)=>p['e'+i]==null).length;if((v.first||v.start||(!v.kid&&s.years<=0))&&p.club==null)n++;return n};
// ---------- everything that happens without you having to press anything
const news=(s,t,ok,m,c)=>s.feed.push({t,ok,m,c});
function resolve(s,v,i){s.view=v;const st=r=>r.ch.filter(c=>c[0]==='at').map(c=>`${c[2]>0?'+':'−'}${Math.abs(c[2])} ${attrs(s)[SI[c[1]]][0]}`).join(', ');choose(s,i);const r=s.view,tr=r.ch.find(c=>c[0]==='trait');const gt=st(r);news(s,r.r+(gt?` ${gt}.`:'')+(tr?` New trait: ${TRAITS[tr[1]][0]}.`:''),r.ok,undefined,r.c)}
function autoMoment(s){const v=s.view,o=momSet(v)[1];playMoment(s,pick(o.map((x,i)=>[momOdds(s,x,v.m),i]).sort((a,b)=>b[0]-a[0]).slice(v.m.kid?0:1,v.m.kid?3:4))[1]);const r=s.view,kid=v.m.kid;
 news(s,kid?`${v.m.t}: ${r.r}`:`${v.m.t}: ${r.ok?'you are the difference. ':'you cannot make the difference. '}${r.r.split(/(?<=[.])\s/).slice(-1)[0]}`,r.ok,v.m.nat?'June':'May')}
function nextMoment(s){const m=s.moms.shift();if(!m)return finish(s);
 if(s.share<.12){news(s,`${m.t}: ${settle(s,m,R()<.45)}`,s.view.ok,'May');return nextMoment(s)}
 const g={GK:'K',DEF:'D',MID:R()<.5?'M':'A',WNG:'A',ST:'A'}[s.pos];s.view={k:'mom',m,g,i:ri(0,MOM[g].length-1)};autoMoment(s);nextMoment(s)}
const MONTHS=['August','September','October','November','December','January','February','March','April','May'];
function months(s,ap,g,a,pos,n,kid){const L=MONTHS.map(m=>({m,ap:0,g:0,a:0,pos:0,news:[]}));const spread=(k,t,w)=>{for(let i=0;i<t;i++){let r=R()*w.reduce((x,y)=>x+y,0),j=w.findIndex(x=>(r-=x)<0);L[j<0?0:j][k]++}};
 const off=Math.round(clamp(s.inj,0,1)*9),st=off?ri(0,Math.max(0,9-off)):0,w=MONTHS.map((_,i)=>kid&&!i?0:off&&i>=st&&i<st+off?.02:!kid&&s.kick&&i<5?.3:1);{const fr=w.map((x,i)=>x===1?i:-1).filter(i=>i>=0),b=Math.floor(ap*.75/fr.length);fr.forEach(i=>L[i].ap=b);spread('ap',ap-b*fr.length,w)}const wa=L.map(x=>x.ap);if(ap){spread('g',g,wa);spread('a',a,wa)}
 if(pos){let p=clamp(pos+ri(-6,6),1,n);L.forEach((x,i)=>{p=Math.round(clamp(p+(pos-p)*(i/9)+ri(-2,2)*(1-i/9),1,n));x.pos=i===9?pos:p})}
 const free=s.feed.filter(f=>!f.m);free.forEach((f,i)=>L[Math.min(9,1+Math.round(i*(6/Math.max(1,free.length-1))))].news.push(f));s.feed.filter(f=>MONTHS.includes(f.m)).forEach(f=>L[MONTHS.indexOf(f.m)].news.push(f));
 const o=kid?L.slice(1):L;const j=s.feed.filter(f=>f.m==='June');if(j.length)o.push({m:'June',ap:0,g:0,a:0,pos:0,sum:1,news:j});return o}
function playPro(s){const v=s.view,p=v.pick;s.feed=[];s.season++;s.inj=0;s.bonusG=0;s.bonusA=0;s.moms=[];s.done=[];s.pre={ab:{...s.ab},pot:s.pot,ovr:s.ovr,mor:s.mor,tec:s.tec,phy:s.phy,men:s.men};
 v.ev.forEach((e,i)=>resolve(s,e,p['e'+i]));if(s.forced==='banned')return retire(s,'banned');
 s.view=v;s.note='';const[k,i]=String(p.club||'stay').split(':');
 if(v.first){s.season=0;join(s,v.offers[+i]);s.season=1}else if(k==='raise')raise(s,v);else if(k!=='stay')summerAct(s,k,+i);
 if(s.note)news(s,s.note,k!=='raise'||s.won,'');s.note='';
 setFocus(s,s.focus||'tec');
 if(R()<injRisk(s)){let t=INJ.reduce((a,b)=>a+b[2],0)*R();const ij=INJ.find(b=>(t-=b[2])<0)||INJ[0],w=Math.max(2,Math.round(ij[1]*rnd(.75,1.3)));s.inj=clamp(s.inj+w/42,0,1);s.fit=clamp(s.fit+6,0,100);if(w>30){s.phy-=3;s.mor=clamp(s.mor-12,0,100);sync(s);s.log.push({a:s.age,t:ij[0],c:`Out for ${w} weeks`,big:1})}news(s,`${ij[0]}. Out for ${w} weeks.`,false)}
 s.kick=0;agentCall(s);simSeason(s);const l=s.last;if(s.app&&l.apps){const m=Math.round(s.app*l.apps*.6);s.money+=m;l.pay+=m}
 if(l.up)news(s,`${clubName(s,l.club)} are promoted.`,true,'May');if(l.down)news(s,`${clubName(s,l.club)} are relegated.`,false,'May');if(l.caps&&s.caps===l.caps)news(s,`You win your first cap for ${s.nat}.`,true);
 if(s.natRun){const n=s.natRun;playNat(s);if(s.view.k==='mom')autoMoment(s);else news(s,s.view.r,s.view.ok,'June');l.nat=n.cup}
 s.view={k:'run',mo:months(s,l.apps,l.g,l.a,l.pos,l.n),next:{k:'sum'},c:l.club}}
function raise(s,v){s.won=R()<raiseP(s);if(s.won){s.wage=Math.round(Math.max(v.renew.w,s.wage)*1.45);s.years=v.renew.y;s.mgr-=3;s.note='They blinked. You are now one of the best-paid players at the club.'}else{s.mgr=clamp(s.mgr-14,0,100);s.fan=clamp(s.fan-12,0,100);if(s.years<=0){s.years=1;s.wage=Math.round(v.renew.w*.85)}s.note='Your wage demands leaked. The fans did not enjoy reading them.'}}
function playKid(s){if(!s.ky)s.ky={tec:s.tec,phy:s.phy,men:s.men,pot:s.pot,ab:{...s.ab}};const v=s.view,p=v.pick;s.feed=[];s.bonusG=0;
 if(v.start){const o=v.o[+p.club.split(':')[1]];kJoin(s,o.p,o.c);s.log.push({a:6,t:o.p==='acad'?`Joined the ${o.t} at six`:`Started out at ${s.boyName}`,c:o.tag,big:1})}
 v.ev.forEach((e,i)=>resolve(s,e,p['e'+i]));if(v.ko?.length&&String(p.club).startsWith('ko:'))kidMove(s,v.ko[+p.club.split(':')[1]]);else if(v.ko?.length)s.mgr=clamp(s.mgr+6,0,100);const c=s.club;s.view={};kMile(s);if(s.view.k==='mom'){autoMoment(s);kYear(s)}
 const r=s.view;if(r.won)news(s,'The national news is calling you a wonderkid.',true,'May');s.inj=0;s.view={k:'run',mo:months(s,r.gp,r.g,r.as,0,0,1),next:r,c}}
const play=s=>s.view.kid||s.view.start?playKid(s):playPro(s);
function kGo(s){if(s.age<16)return kNext(s);kFinish(s);const v=s.view;s.view={...v,k:'home',ev:[],pick:{}}}
// older saves were stopped at screens that no longer exist
function upgrade(s){if(s&&s.focus==='fame')s.focus='tec';if(s)s.pot=clamp(s.pot,75,99);if(!s||['home','run','sum','ksum','retire','end'].includes(s.view.k))return;s.focus=s.focus||'tec';const v=s.view;
 if(v.k==='kstart'){s.view={k:'home',start:1,kid:1,o:v.o,ev:fix(s,drawKid(s,1)),pick:{}};return}if(s.kid)return kNext(s);
 if(v.first||!s.hist.length){s.season=0;s.view={k:'home',first:1,wonder:v.wonder,offers:v.offers||[s.boy,...inLg(s,bottomTier(s.home)).slice(0,2)].map(i=>mkOffer(s,i,2)),ev:[],pick:{}};return}
 s.season=s.hist.length;proHome(s)}
