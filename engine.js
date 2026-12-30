// Game state lives in one plain object, S. Screens are described by S.view, so a saved career resumes exactly where it stopped.
let S=null;
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(R()*a.length)],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const gauss=()=>(R()+R()+R()+R()-2)*1.73;
const LEN=CLUBS.length;
function clubDef(s,i){return i===LEN?{n:s.boyName,lg:'L0',c1:s.kit[0],c2:s.kit[1],p:s.kit[2]}:CLUBS[i]}
const clubName=(s,i)=>clubDef(s,i).n;
const clubStr=(s,i)=>s.st[i],clubLg=(s,i)=>s.lg[i];
function lgInfo(s,id){if(id==='L0')return{id,n:'Regional League',c:s.home,tier:9,mon:.4,up:1,down:0};const l=LEAGUES[id];return{id,n:l[0],c:l[1],tier:l[2],mon:l[3],up:l[4],down:l[5],conf:l[6],slots:l[7]}}
const leagueOf=s=>lgInfo(s,s.lg[s.club]);
const inLg=(s,id)=>s.lg.map((l,i)=>l===id?i:-1).filter(i=>i>=0);
const bottomTier=c=>Object.keys(LEAGUES).filter(k=>LEAGUES[k][1]===c).sort((a,b)=>LEAGUES[b][2]-LEAGUES[a][2])[0];
const has=(s,t)=>s.tr.includes(t);
const ovrOf=s=>{const w=POS[s.pos].w;return s.tec*w[0]+s.phy*w[1]+s.men*w[2]};
const sync=s=>{s.ovr=ovrOf(s);s.peak=Math.max(s.peak||0,s.ovr)};
const WG=[[40,100],[45,400],[51,1500],[57,3700],[62,7500],[70,21000],[75,32000],[79,46000],[85,98000],[90,215000],[94,330000],[99,450000]];
function wageFor(s,club){const o=s.ovr;let i=0;while(i<WG.length-2&&o>WG[i+1][0])i++;const[a,x]=WG[i],[b,y]=WG[i+1];
 let w=x*Math.pow(y/x,clamp((o-a)/(b-a),0,1));const cap=clubStr(s,club);w*=clamp(1+(cap-o)*.02,.55,1.25)*lgInfo(s,clubLg(s,club)).mon;
 if(has(s,'wonder'))w*=s.age<17?.6:s.age<18?2:s.age<21?2.3:1.5;else if(s.age<20)w*=s.age<17?.09:s.age<18?.2:s.age<19?.45:.75;if(s.fl.ag_shark)w*=1.25;if(has(s,'merc'))w*=1.25;if(s.fl.ag_fam)w*=.95;return Math.max(60,+(w*rnd(.92,1.08)).toPrecision(2))}
const valueOf=s=>{const v=Math.pow(1.2,s.ovr-50)*95e3*clamp((35-s.age)/9,.06,1.35)*(s.age<20?.7:1);return +v.toPrecision(2)};
function shareAt(s,club,mgr=s.mgr){const d=s.ovr-drag(s)*.7-clubStr(s,club)+(s.age<=20?1.5:0)+(has(s,'wonder')?(s.age<=19?11:5):0);const pm=s.mins&&s.mins.c===club&&s.mins.y===s.season?.2:0,pf=(s.fl.pfirst?.15:0)+pm,cap=s.age<=16?.35+pf:s.age===17?.55+pf:s.age===18?.75:s.age>=36&&s.pos!=='GK'?.6:s.age>=33&&s.pos!=='GK'?.78:.93;return Math.min(cap*(clubLg(s,club)==='L0'?1.4:1),clamp(.6+d*.05+(mgr-50)*.004+pm,.02,.93))}
const roleAt=(s,club)=>{const x=shareAt(s,club,50);const d=s.ovr-clubStr(s,club);return s.age<=18?(x>.5?'First-team regular':x>.28?'Rotation':x>.12?'Bench and youth team':'Youth team'):d>4?'Star player':x>.6?'Regular starter':x>.38?'Fight for a place':x>.2?'Squad player':'Prospect'};
const planAt=(s,club)=>{const x=shareAt(s,club,50),st=clubStr(s,club);if(s.age<=18&&st>=75)return'Elite academy. Best coaching, few first-team minutes';if(s.age<=18)return x>.28?'Real first-team minutes, carefully managed':'Youth football now, first team when ready';return x>.82?'Build the team around you':x>.6?'First-team football from the start':x>.38?'Earn your shirt week by week':s.age<=21?'Develop you, then a loan':'Depth, and a chance if someone gets hurt'};

// everyone can reach 75; very few are born near 99
const newPot=b=>clamp(75+Math.abs(gauss())*6.2+Math.max(0,b)*.8,75,99);
// Potential moves with form: play well and the ceiling lifts, sit on the bench when young and it slips.
function movePot(s,d){if(d>0)d*=clamp((100-s.pot)/13,.15,1);const a=Math.round(s.pot);s.pot=clamp(Math.max(s.pot+d,s.ovr),75,99);return Math.round(s.pot)-a}
function growPot(s,apps,rat,sh,aw,tr){const a=s.age,f=a<24?1:a<28?.75:a<32?.45:0;if(!f)return;let d=0;
 if(apps>9){d=clamp((rat-7.02)*2.4,-1.1,1.7)*Math.min(1,apps/25)+aw*.4+tr*.15;if(rat>7&&s.pot-s.ovr<=3)d+=.9}else if(a>=19&&a<25&&s.inj<.4)d=-.8;
 const c=movePot(s,d*f);if(c>=2)news(s,`You are outgrowing what the scouts predicted. Potential is now ${Math.round(s.pot)}.`,true,'May')}
function newCareer(o){
 const s={v:1,name:o.name,nat:o.nat,pos:o.pos,look:o.look,boyName:o.boy,kit:o.kit||['#0f6e6e','#f6f5f1','D'],home:NATIONS[o.nat][1],age:16,year:2026,season:0,
 fit:85,mor:70,mgr:50,fan:40,fame:2,money:0,wage:0,years:0,tr:[],fl:{},own:[],echo:[],seen:{},log:[],hist:[],troph:[],aw:[],caps:0,ig:0,tG:0,tA:0,tM:0,cs:0,clubs:[],inj:0,share:.5,seasonsHere:0,legacy:0,peak:0};
 s.lg=CLUBS.map(c=>c.lg).concat('L0');s.st=CLUBS.map(c=>c.st).concat(43);s.boy=LEN;s.club=LEN;
 const bg={street:[3,-1,0,2],academy:[1,0,3,0],late:[-3,-2,-1,6],strong:[-1,4,0,0]}[o.bg]||[0,0,0,0];
 s.pot=newPot(bg[3]);
 const w=POS[s.pos].w;s.tec=47+(w[0]-.33)*14+bg[0]+rnd(-1,1);s.phy=47+(w[1]-.33)*14+bg[1]+rnd(-1,1);s.men=46+(w[2]-.33)*10+bg[2]+rnd(-1,1);sync(s);
 s.love=pick(['Sam','Alex','Charlie','Robin','Jess','Morgan','Noor','Toni']);ensureBody(s);setHome(s,o.home);s.par=o.parent||null;s.rival={n:pick(RIV),o:49,pot:rnd(86,93),aw:0};s.bg=o.bg;
 const lgs=Object.keys(LEAGUES).filter(k=>LEAGUES[k][1]===s.home);const top=inLg(s,lgs.find(k=>LEAGUES[k][2]===1));
 const all=lgs.flatMap(k=>inLg(s,k));const sh=a=>a.map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const elite=sh(top.filter(i=>s.st[i]>=(s.home==='England'?78:74)).length?top.filter(i=>s.st[i]>=(s.home==='England'?78:74)):top)[0];
 const low=[...all].sort((a,b)=>s.st[a]-s.st[b]);const small=sh(low.slice(0,Math.min(16,Math.ceil(low.length/4))))[0];
 const mids=all.filter(i=>i!==elite&&i!==small&&s.st[i]>s.st[small]+4&&s.st[i]<s.st[elite]-7);const mid=sh(mids.length?mids:all.filter(i=>i!==elite&&i!==small))[0];
 S=s;s.focus='tec';s.view={k:'home',first:1,ev:[],pick:{},offers:[elite,mid,small,s.boy].map(i=>mkOffer(s,i,i===s.boy?1:2))};return s}
const mkOffer=(s,i,y)=>({c:i,w:i===s.boy&&s.fl.x!==0&&s.lg[i]==='L0'?60:wageFor(s,i),y:y||(s.age>=32?ri(1,2):ri(2,5)),...(s.season&&i!==s.boy&&R()<.55?{bonus:+(wageFor(s,i)*rnd(4,14)).toPrecision(2)}:{}),role:roleAt(s,i),plan:i===s.boy&&s.season>0?'Come home':planAt(s,i)});

function join(s,o,how){
 if(s.season>0&&o.c!==s.club){
  if(has(s,'loyal')&&o.c!==s.boy){s.tr=s.tr.filter(t=>t!=='loyal');s.fan-=8;if(s.fl.badge){s.note='You kissed that badge. They burned your shirt outside the ground.';s.fan-=15;s.fl.badge=0;s.mor-=8}}
  s.log.push({a:s.age,t:how==='free'?`Joined ${clubName(s,o.c)} on a free`:`Signed for ${clubName(s,o.c)}`,c:s.fee?money(s.fee):'',big:1})}
 else if(!s.season)s.log.push({a:16,t:`First contract: ${clubName(s,o.c)}`,c:roleAt(s,o.c),big:1});
 if(o.c!==s.club||!s.season){s.mgr=50+(has(s,'pro')?5:0);s.fan=clamp(40+(s.fame-20)*.2-(has(s,'merc')?8:0),15,65);if(o.c===s.boy&&s.season){s.fan=95;s.mor+=15}s.seasonsHere=0;s.clubs.push({c:o.c,g:0,a:0,m:0,y:s.year})}
 s.club=o.c;s.wage=o.w;s.years=o.y;s.fee=0;takePerk(s,o)}

function eligible(s,e){return!e.e&&s.age>=e.a[0]&&s.age<=e.a[1]&&(!e.only||e.only.includes(s.pos))&&(!e.not||!e.not.includes(s.pos))&&(e.rep?(s.seen[e.id]||-9)<s.season-5:!s.seen[e.id])&&(!e.when||e.when(s))}
const abOf=(s,k)=>(s.ab||{})[k]||0;
const injRisk=s=>clamp((.13-(s.pos==='GK'?0:abOf(s,'H')*.004)+(70-s.fit)/220+Math.max(0,s.age-29)*.012+drag(s)*.02)*(has(s,'glass')?1.7:1)*(has(s,'iron')?.5:1)*(s.own.includes('lab')?.7:1)*(s.own.includes('physio')?.85:1)*(s.fl.fixed?.75:1),.03,.7);
function getEvent(s,v){if(v.id==='_yt')return ytEvent(s,v);
 if(v.id==='_inj'){const w=v.w||Math.round(v.sev*42),acl=w>30;return{id:'_inj',t:v.n||'You hear a pop',x:acl?'You knew before you hit the ground. It is the injury every player dreads: surgery, crutches, and most of a year alone in a gym.':`The scan is back: around ${w} week${w>1?'s':''} out. The manager wants to know if you can do it in less.`,o:[
  {t:'Do the full recovery',h:'Miss the games, heal properly',fx:{inj:v.sev,fit:10,mor:acl?-14:-4,...(acl?{phy:-3,men:2}:{})},r:'Boring, lonely, correct.'},
  {t:'Rush back early',h:'Half the time out. It may never heal',fx:{inj:v.sev*.65,...(acl?{phy:-6}:{}),mgr:10,fan:6,...(R()<.55?{later:['ankle',2]}:{})},r:'You are back weeks ahead of schedule. Something still clicks.'},{t:'Get a second opinion',h:'Another doctor, another timetable',stat:'M',odds:s=>statOdds(s,'M',.08),win:{r:'It is not as bad as they thought.',fx:{inj:v.sev*.55,fit:6}},lose:{r:'It is worse. You are glad you asked, eventually.',fx:{inj:Math.min(1,v.sev*1.25),fit:12,mor:-6}}},{t:'Pay for your own specialist',h:'Costs 6% of your savings. Quicker and safer',fx:{moneyPct:-.06,inj:v.sev*.72,fit:9},r:'He has worked with ballet dancers. He is not impressed by you.'},{t:'Use the time to work on everything else',h:'Gym, video, one good foot',fx:{inj:v.sev,men:3,phy:1,mor:2},r:'You come back stronger in ways nobody notices at first.'}]}}
 return EVM[v.id]}
const T=(s,x)=>typeof x==='function'?x(s):x;
function effVal(s,k,v){const at=k==='tec'||k==='phy'||k==='men';if(v>0&&(at||k==='pot'))v*=s.kid?.56:.84;if(v>0&&at&&s[k]>74)v*=clamp((99-s[k])/25,.15,1);
 if(k==='fan'&&v>0){if(has(s,'loyal'))v*=1.5;if(has(s,'merc'))v*=.5;if(has(s,'flair'))v*=1.25}if(k==='fame'&&v>0&&(has(s,'icon')||has(s,'flair')||has(s,'gener')))v*=1.3;if(k==='mgr'&&v<0&&has(s,'leader'))v*=.7;return v}
function applyFx(s,fx,why){
 const ch=[],b={};for(const k of['tec','phy','men','pot','fit','mor','mgr','fan','fame'])if(fx[k]){const v=effVal(s,k,fx[k]);
  b[k]=s[k];s[k]=clamp(s[k]+v,k==='mor'&&s.own.includes('psych')?40:k==='pot'?75:0,k==='pot'?99:k.length===3&&['tec','phy','men'].includes(k)?99:100);ch.push([k,Math.round(v)||Math.sign(v)])}
 if(fx.at)ch.push(...applyAt(s,fx.at,fx.soft));
 if(fx.money){s.money+=fx.money;ch.push(['money',fx.money])}
 if(fx.moneyPct){const d=Math.round(Math.max(s.money,0)*fx.moneyPct);s.money+=d;if(d)ch.push(['money',d])}
 if(fx.wk){const d=fx.wk*s.wage;s.money+=d;ch.push(['money',d])}
 if(fx.inj){s.inj=clamp(s.inj+fx.inj,0,1);ch.push(['inj',Math.round(fx.inj*42)])}
 if(fx.kid){s.kids=(s.kids||0)+1;(s.kidA=s.kidA||[]).push(s.age)}if(fx.g){s.bonusG+=fx.g;ch.push(['g',fx.g])}if(fx.as){s.bonusA=(s.bonusA||0)+fx.as;ch.push(['as',fx.as])}if(fx.xw&&s.age>=18){s.xw=clamp((s.xw||0)+fx.xw,-1.5,16);ch.push(['xw',fx.xw])}
 if(fx.tr&&!has(s,fx.tr)){s.tr.push(fx.tr);const op={pro:'party',party:'pro',iron:'glass',glass:'iron',selfless:'greedy',clutch:'haunted',haunted:'clutch',loyal:'merc',merc:'loyal'}[fx.tr];if(op)s.tr=s.tr.filter(t=>t!==op);ch.push(['trait',fx.tr])}
 if(fx.un&&has(s,fx.un)){s.tr=s.tr.filter(t=>t!==fx.un);ch.push(['lost',fx.un])}
 if(fx.un2)delete s.fl[fx.un2];if(fx.fl)s.fl[fx.fl]=s.season||.5;
 if(fx.later){s.echo.push({id:fx.later[0],y:s.season+fx.later[1],a:s.age,why:why||''});ch.push(['later',1])}
 s.pot=Math.max(s.pot,s.ovr);sync(s);if(fx.end)s.forced=fx.end;return ch}
function choose(s,i){
 const e=getEvent(s,s.view),o=e.o[i];let r=o,ok=null;const p=pOf(s,o);
 if(p!=null){ok=R()<p;r=ok?o.win:o.lose}
 const ch=applyFx(s,r.fx||{},o.t);if(o.also)o.also(s);if(r.go!=null){const f=s.fan;kJoin(s,'acad',r.go);s.fan=clamp(f,10,45);s.boot=1}
 const big=!!(s.view.why||r.fx?.tr||r.fx?.later||r.fx?.pot||r.fx?.fl);
 if(e.id==='_yt')s.seen._yt=.5;s.log.push({a:s.age,t:T(s,e.t),c:o.t,r:r.r,big:big||e.id==='_yt'?1:0,echo:s.view.why?1:0});
 s.view={k:'res',t:T(s,e.t),c:o.t,r:r.r,ch,ok,next:'ev'}}

// ---- season simulation
const winP=(a,b)=>1/(1+Math.exp(-(a-b)/6));
function simSeason(s){
 const L=leagueOf(s),share=s.share=clamp(shareAt(s,s.club)*(1-s.inj)*(has(s,'hothead')?.92:1)+(s.kick||0),0,.97),str=clubStr(s,s.club);
 const eff=str+(s.ovr-str)*.22*share+(has(s,'leader')?1.2:0)+(s.fl.boost===s.season?2.5:0)+(s.mor-50)/60;s.eff=eff;
 const tab=inLg(s,L.id).map(i=>[i,(i===s.club?eff:s.st[i])+gauss()*2.6]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 let pos=tab.indexOf(s.club)+1,n=tab.length;s.tab=tab;s.pos0=pos;s.n=n;
 const q=[];
 // cup
 s.cup=0;s.eur=null;let alive=1;const ntop=Math.max(...s.st.filter((_,i)=>lgInfo(s,s.lg[i]).c===L.c));
 for(let r=1;r<=5&&alive;r++){const opp=Math.max(ntop-20+r*4+rnd(-4,4),str-9);if(R()<winP(eff,opp))s.cup=r;else alive=0}
 if(alive)q.push({k:'cup',t:`${NATCUP[L.c]} final`,opp:pickOpp(s,ntop-5,L.c)});
 if(s.euro&&s.euroClub===s.club){const c=CUPS[L.conf],nm=c[s.euro==='A'?0:2],lv=c[s.euro==='A'?1:3];let a=1,rd=0;for(let r=1;r<=4&&a;r++){if(R()<winP(eff+1,lv-3.5+r*2.2+rnd(-2,2)))rd=r;else a=0}s.eur={n:nm,r:rd,A:s.euro==='A'};if(a)q.push({k:'eur',t:`${nm} final`,opp:pickOpp(s,lv+3,null,L.conf)})}
 else if(s.fl.x===9)s.eur=null;
 // league decider
 let d=null;if(L.tier===1){if(pos===1&&R()<.5||pos===2&&R()<.6||pos===3&&R()<.12)d={k:'title',t:'The title decider'};}
 else if(pos<=2&&R()<.5)d={k:'title',t:`Win it and you are ${L.n} champions`};
 else if(L.up&&pos>=(L.up>1?3:2)&&pos<=6&&R()<.45)d={k:'promo',t:'The play-off final'};
 if(!d&&L.down&&pos>=n-L.down-1&&pos<=n-L.down+2)d={k:'surv',t:'Lose and you are relegated'};
 if(d){d.opp=pick(tab.filter(i=>i!==s.club&&Math.abs(tab.indexOf(i)-pos+1)<7));q.unshift(d)}
 // you only play the biggest one yourself; the rest are settled on the season you have had
 const rank={eur:4,title:3,surv:3,promo:3,cup:1};q.sort((a,b)=>rank[b.k]-rank[a.k]);for(const m of q.slice(1))settle(s,m,R()<clamp(.45+(s.ovr-str)*.012,.25,.65));
 s.moms=q.slice(0,1);nextMoment(s)}
function pickOpp(s,lv,c,conf){const a=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&(c?lgInfo(s,s.lg[i]).c===c:lgInfo(s,s.lg[i]).conf===conf)).sort((a,b)=>Math.abs(s.st[a]-lv)-Math.abs(s.st[b]-lv));return pick(a.slice(0,5))}
const momSet=v=>(v.m.kid?KMOM:MOM)[v.g][v.i];
function momOdds(s,o,m){const lvl=m.kid?kexp(s.age)+3+(m.k==='trial'?2:m.k==='review'?(lgInfo(s,s.lg[s.club]).tier===1?2:-2):0):m.nat?82:clubStr(s,s.club)+3;let p=(m.kid?.56+(statVal(s,o[2])-lvl)/22+(s.mgr-50)/500:.47+(statVal(s,o[2])-lvl)/60)-o[3]+(has(s,'clutch')?.1:0)+(has(s,'gener')?.05:0)-(has(s,'haunted')?.08:0)+(s.own.includes('psych')?.05:0)+(s.mor-55)/400+(s.fit-60)/500;return m.kid?clamp(p,.12,.9):clamp(p,.12,.78)}
function playMoment(s,i){
 const v=s.view,o=momSet(v)[1][i],ok=R()<momOdds(s,o,v.m),gl=o[4],n=v.m.nat;
 const fx=v.m.kid?(ok?{mor:12,mgr:5}:{mor:-10}):ok?{fan:4+gl*3,fame:3+gl*3+(n?5:0),mor:12,mgr:6,...(PASSN.includes(o[0])?{as:1}:gl>0&&v.g!=='K'&&!(v.g==='D')?{g:1}:{}),...((s.wins=(s.wins||0)+1)===4?{tr:'clutch'}:{})}:{fan:-3-gl*2,fame:gl,mor:-14,mgr:-3,...((s.miss=(s.miss||0)+1)===4&&!has(s,'clutch')?{tr:'haunted'}:{})};
 const ch=applyFx(s,fx);const out=v.m.kid?kSettle(s,v.m,ok):settle(s,v.m,ok);
 s.log.push({a:s.age,t:v.m.t,c:o[0],r:out,big:1});
 s.view={k:'res',t:v.m.t,c:o[0],r:v.m.kid?out:(ok?pick(['It comes off. The noise is unlike anything you have heard.','Perfect. You are under a pile of teammates before you can breathe.','You did it. Your legs give way and you do not care.']):pick(['It does not come off. The other end erupts.','A groan, then silence. You stay down for a while.','Inches. You will see it every night this summer.']))+' '+out,ch,ok,next:v.m.kid?'kyear':n?'nat':'mom',big:ok&&v.m.k!=='surv'?v.m.k:''}}
function settle(s,m,ok){
 const c=clubName(s,s.club),L=leagueOf(s);
 if(m.k==='cup'){if(ok){win(s,NATCUP[L.c],L.tier>1?30:20);return`${c} win the ${NATCUP[L.c]}.`}return'You collect a runners-up medal.'}
 if(m.k==='eur'){if(ok){win(s,s.eur.n,s.eur.A?(L.conf==='EU'?60:25):25);s.eur.r=5;return`${c} are ${s.eur.n} winners.`}return'So close to the biggest night of your life.'}
 const mv=p=>{s.tab=s.tab.filter(i=>i!==s.club);s.tab.splice(p-1,0,s.club);s.pos0=p};
 if(m.k==='title'){mv(ok?1:Math.max(2,s.pos0));return ok?`${c} are champions of the ${L.n}.`:'You finish second-best.'}
 if(m.k==='promo'){s.promo=ok;return ok?`${c} are going up.`:'Another year in this division.'}
 if(m.k==='surv'){const line=s.n-L.down;mv(ok?Math.min(s.pos0,line):Math.max(s.pos0,line+1));return ok?`${c} stay up.`:`${c} are relegated.`}
 if(m.k==='nat'){if(ok){win(s,m.cup,m.cup==='World Cup'?90:50);return`${s.nat} win the ${m.cup}.`}return`${s.nat} lose the final.`}}
function win(s,n,l){s.troph.push({n,y:s.year+1,c:s.club});s.legacy+=l;s.done.push(n)}
function finish(s){
 const L=leagueOf(s),P=POS[s.pos],sh=s.share,avg=inLg(s,L.id).reduce((a,i,_,x)=>a+s.st[i]/x.length,0);
 let apps=Math.round(clamp(sh+rnd(-.05,.05),0,1)*(s.n-1)*2+sh*.8*(s.cup+1+(s.eur?8+s.eur.r:0)));if(s.inj<.85)apps=Math.max(apps,ri(3,6));
 const q=clamp(1+(s.ovr-avg)/18,.3,1.75)*(s.age<18?.8:1),tm=clamp(1+(s.eff-avg)/32,.75,1.35);
 let g=P.g*q*tm*(has(s,'greedy')?1.2:1)*(has(s,'selfless')?.88:1)*(s.fl.deep?.6:1)*(1+abOf(s,'S')*.014+abOf(s,'P')*.005),a=P.a*q*tm*(1+abOf(s,'A')*.014+abOf(s,'D')*.007)*(has(s,'selfless')?1.3:1)*(has(s,'greedy')?.75:1);
 g=Math.max(0,Math.round(apps*g*rnd(.78,1.22)+(has(s,'setp')&&s.pos!=='GK'?sh*rnd(1,4):0)))+(apps?s.bonusG:0);a=Math.max(0,Math.round(apps*a*rnd(.75,1.25)))+(apps?s.bonusA||0:0);
 const rat=apps?clamp(6.68+(s.ovr-avg)*.035+(s.mor-50)*.004+(s.fit-55)*.003-drag(s)*.03+gauss()*.15,5.9,8.4):0;
 const cs=s.pos==='GK'||s.pos==='DEF'?Math.round(apps*clamp(.27+(abOf(s,'F')+abOf(s,'H')+(s.pos==='GK'?abOf(s,'D')+abOf(s,'S'):0))*.005+(s.eff-avg)/45,.08,.62)):0;
 if(s.pos0===1)win(s,L.n,L.tier===1?(({England:40,Spain:38,Germany:32,Italy:34,France:26})[L.c]||18):8);
 let up=0;if(L.up&&(s.pos0<=(L.up>1?2:1)||s.promo))up=1;let down=L.down&&s.pos0>s.n-L.down;
 // awards
 const top5=['England','Spain','Germany','Italy','France'].includes(L.c)&&L.tier===1,aw=[];
 if(apps>22&&rat>7.25&&R()<(rat-7.15)*1.1)aw.push(`${L.n} Player of the Season`);
 if(['ST','WNG','MID'].includes(s.pos)&&g>=(L.id==='L0'?rnd(14,22):L.tier===1?rnd(20,27):rnd(20,27)))aw.push(`${L.n} Golden Boot`);
 if(s.pos!=='GK'&&a>=(L.id==='L0'?rnd(10,16):rnd(12,17)))aw.push(`${L.n} Playmaker Award`);
 if(s.pos==='GK'&&apps>28&&cs>=rnd(15,20))aw.push(`${L.n} Golden Glove`);
 if(s.age<=21&&apps>15&&rat>6.95&&L.tier===1&&!s.aw.some(x=>x.n.includes('Young'))&&R()<.6)aw.push(`${L.n} Young Player of the Season`);
 const wp=(s.ovr-82)*2.2+(rat-6.9)*14+(s.pos==='ST'||s.pos==='WNG'?Math.max(0,g-10)*.55:s.pos==='MID'?(g+a)*.4:cs*.45)+(s.done.includes('Champions League')?9:0)+(s.pos0===1?4:0)+(s.fame-50)*.05;
 // rival
 s.rival.o+=(s.rival.pot-s.rival.o)*(s.age<24?.15:s.age<29?.1:0)-(s.age>30?1.3:0);
 const rp=(s.rival.o-82)*2.2+rnd(8,22);let wprize='';
 if(top5&&apps>22&&wp>Math.max(rp+2,rnd(27,35))){aw.push('World Player of the Year');wprize='you'}else if(rp>26&&R()<.5){s.rival.aw++;wprize='rival'}
 for(const n of aw){s.aw.push({n,y:s.year+1});s.legacy+=n[0]==='W'&&n.startsWith('World')?70:n.includes('Young')?8:L.tier===1?15:5}
 // meters
 const b={ovr:s.pre.ovr,pay:0};
 s.mgr=clamp(s.mgr+(apps?(rat-6.8)*9:-4)+(50-s.mgr)*.12+(has(s,'selfless')?3:0),5,100);
 s.fan=clamp(s.fan+(apps?(rat-6.75)*12:-3)*(has(s,'loyal')?1.4:1)*(has(s,'merc')?.6:1)+s.done.length*5+(s.own.includes('found')?2:0)+(rat<6.9&&(has(s,'wonder')||has(s,'flop'))?-7:0),3,100);
 s.fame=clamp(s.fame+(L.tier===1?(top5?1:.6):.25)*Math.max(0,rat-6.4)*7*sh+aw.length*4+s.done.length*3+(has(s,'icon')?2:0)+((s.ovr-56+(has(s,'wonder')?14:0))*2.3*(L.tier===1?(top5?1:.8):.7)-s.fame)*.35,0,100);
 s.mor=clamp(s.mor+(sh>.55?6:sh<.3?-10:0)+s.done.length*5+(60-s.mor)*.25+(s.own.includes('house')?4:0)+(s.own.includes('mumh')?3:0)-(s.money<0?9:0),s.own.includes('psych')?40:5,100);
 s.fit=clamp(s.fit-10-sh*18+(s.age<24?22:s.age<30?18:13)+(s.own.includes('chef')?8:0)+(s.own.includes('nutri')?4:0)-(has(s,'party')?6:0)-(has(s,'tank')?2:0)+(has(s,'pro')?3:0)+(65-s.fit)*.12,8,100);
 // money
 const inc=income(s);let pay=inc.net+(has(s,'icon')?1.5e6*(s.fame/60):0)+s.fame*s.fame*25*(L.tier===1?1:.3);
 if(s.own.includes('prop'))pay+=3e6*.07;if(s.own.includes('rest')){const z=R();if(z<.12){s.own=s.own.filter(x=>x!=='rest');s.note='Your restaurant chain has gone bust.'}else pay+=z*6e5}
 pay=Math.round(pay);s.money+=pay;
 s.tG+=g;s.tA+=a;s.tM+=apps;s.cs+=cs;const cl=s.clubs[s.clubs.length-1];cl.g+=g;cl.a+=a;cl.m+=apps;
 // international
 const nst=NATIONS[s.nat][0];let caps=0,called=0;
 if(!s.fl.natquit&&s.ovr>=nst-4.5+(s.fl.natcold?4:0)-(s.fl.natwarm?3:0)&&apps>8){called=1;caps=ri(4,9);if(!s.caps)s.log.push({a:s.age,t:`First cap for ${s.nat}`,c:'',big:1});s.caps+=caps;s.ig+=Math.round(caps*P.g*rnd(.4,1.2));s.fame=clamp(s.fame+2,0,100)}
 s.called=called;
 growPot(s,apps,rat,sh,aw.length,s.done.length);if(apps)grow(s,Math.max(sh,apps/50));else{if(s.age>=30)grow(s,0);for(const k of['tec','phy','men'])s[k]=Math.min(s[k],s.pre[k]);sync(s)}const kg0=kgOf(s),ht0=htAt(s,s.age);bodyYear(s,sh);
 s.legacy+=(L.tier===1?(top5?1:.6):.25)*Math.max(0,(rat-6.3))*6*sh+caps*.5+(has(s,'mentor')?2:0)+(has(s,'honest')?1:0);
 s.last={job:inc.job,ht0,ht1:htAt(s,s.age+1),kg0,cards:Math.round(apps*({DEF:.17,MID:.16,GK:.04,ST:.09,WNG:.09}[s.pos])*(has(s,'hothead')?1.7:1)*rnd(.6,1.4)),reds:R()<(has(s,'hothead')?.5:.07)&&apps>8?1:0,row:tableRow(s),pre:s.pre,dn:L.down,upn:L.up,tier:L.tier,slots:L.slots||0,club:s.club,lg:L.n,pos:s.pos0,n:s.n,apps,g,a,cs,rat,aw,tr:[...s.done],up,down,cup:s.cup,cupN:NATCUP[L.c],eur:s.eur&&{n:s.eur.n,r:s.eur.r},o0:b.ovr,o1:s.ovr,pay,caps,wprize,share:sh,loan:!!s.loan,y:s.year,age:s.age};
 s.vp=Math.max(s.vp||0,valueOf(s));s.hist.push({y:s.year,age:s.age,c:s.club,l:L.id,m:apps,g,a,r:+rat.toFixed(1),o:Math.round(s.ovr),p:s.pos0,t:[...s.done],cs});
 // next year's Europe
 s.euro=null;const nc=up||down;if(L.tier===1&&!down){if(s.pos0<=L.slots||s.eur&&s.eur.r===5)s.euro='A';else if(L.conf==='EU'&&(s.pos0<=L.slots+3||s.done.includes(NATCUP[L.c])))s.euro='B'}s.euroClub=s.club;
 moveWorld(s,L,up,down);
 const yr=s.year+1,cup=yr%4===2?'World Cup':yr%4===0?NATIONS[s.nat][2]:null;
 s.view={k:'sum'};
 if(cup&&called){let a=1,rd=0;const ef=nst+(s.ovr-nst)*.18;for(let r=1;r<=4&&a;r++){if(R()<winP(ef,(cup==='World Cup'?72:cup==='Euros'?72:cup==='Copa América'?72:66)+r*3.4))rd=r;else a=0}s.natRun={cup,r:rd,fin:a}}else s.natRun=null}
// how much a season at a club should improve you: minutes matter most when you are young, then coaching
function growAmt(s,club,sh){const a=s.age,rt=a<19?.105:a<22?.135:a<25?.13:a<28?.085:a<30?.035:0,st=clubStr(s,club);let min=sh;if(a<=18&&st>=75)min=Math.max(min,.38);
 let m=(a<24?.3+.84*min:.38+.72*min)*(.84+clamp((st-45)/45,0,1)*.36)*(.85+s.mor/330)*(has(s,'pro')?1.12:1)*(has(s,'wonder')&&a<21?(s.mor>62?1.45:s.mor>45?1.15:.7)*(has(s,'party')?.7:1)*(s.fit>45?1:.8):1)*(has(s,'party')?.92:1)*(s.own.includes('coach')?1.12:1)*(s.fl.ag_pro&&a<24?1.08:1);
 if(s.focus==='rest')m*=.75;if(s.focus==='fame')m*=.7;if(s.focus==='fit')m*=.88;return Math.max(0,s.pot-s.ovr)*rt*m}
function grow(s,sh){const a=s.age;
 const w=POS[s.pos].w,f={tec:.8,phy:.8,men:.9};if(f[s.focus])f[s.focus]=1.7;
 const G=growAmt(s,s.club,sh)*rnd(.85,1.2),nz=f.tec*w[0]+f.phy*w[1]+f.men*w[2];
 for(const k in f)s[k]=clamp(s[k]+G*f[k]/nz,20,99);
 if(a>=30){let d=[.4,.8,1.2,1.8,2.5,3.2,4,4.9,5.8,6.7][Math.min(a-30,9)]+Math.max(0,a-39)*1.1;d*=(has(s,'pro')?.75:1)*(has(s,'tact')?.8:1)*(has(s,'iron')?.8:1)*(has(s,'party')?1.3:1)*(s.own.includes('lab')?.8:1)*(s.focus==='rest'?.8:1)*(s.pos==='GK'?.6:1);s.phy-=d*1.7;s.tec-=d*(a<37?.55:.75);s.men+=a<38?.4:a<41?-1:-3.2;if(f[s.focus]===1.7)s[s.focus]+=.8;for(const k in f)s[k]=clamp(s[k],20,99)}
 sync(s)}
// points that fit the finishing order: a believable spread for the length of the season
function tableRow(s){const n=s.n,g=(n-1)*2,p=[];let x=g*rnd(2.08,2.42);for(let i=0;i<n;i++){p.push(Math.round(x));x-=Math.max(.3,(i<3?rnd(.02,.16):i>n-4?rnd(.04,.17):rnd(.01,.105))*g*20/n)}
 const lo=clamp(s.pos0-3,0,n-5);return Array.from({length:Math.min(5,n)},(_,k)=>[lo+k+1,s.tab[lo+k],Math.max(p[lo+k],9+n-lo-k)])}
function moveWorld(s,L,up,down){
 // drift
 for(let i=0;i<=LEN;i++){const base=i===LEN?43:CLUBS[i].st;s.st[i]=clamp(s.st[i]+gauss()*.55+(base-s.st[i])*.08,38,92)}
 if(s.own.includes('own'))s.st[s.boy]=clamp(s.st[s.boy]+3.2,40,80);else if(s.own.includes('pitch')||s.fl.savedboy)s.st[s.boy]+=.8;
 const swap=(hi,lo,k)=>{const T=(lg)=>lg===L.id?s.tab:inLg(s,lg).map(i=>[i,s.st[i]+gauss()*2.6]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  let dn=T(hi).slice(-k),t=T(lo),u=t.slice(0,k);
  if(lo===L.id&&up&&!u.includes(s.club)){u[k-1]=s.club}if(lo===L.id&&!up&&u.includes(s.club)){u=u.map(i=>i===s.club?t[k]:i)}
  return()=>{u.forEach(i=>{s.lg[i]=hi;s.st[i]=Math.max(s.st[i],s.st[dn[0]]-1.5)});dn.forEach(i=>{s.lg[i]=lo;s.st[i]-=1.2})}};
 const ops=[];for(const hi in LEAGUES){const l=LEAGUES[hi];if(!l[5])continue;const lo=Object.keys(LEAGUES).find(k=>LEAGUES[k][1]===l[1]&&LEAGUES[k][2]===l[2]+1);if(lo)ops.push(swap(hi,lo,l[5]))}
 const bt=bottomTier(s.home);
 ops.push(()=>{const t=L.id==='L0'?s.tab:inLg(s,'L0').map(i=>[i,s.st[i]+gauss()*2]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);let u=t[0];if(L.id==='L0'&&up)u=s.club;
  const isP=u===s.boy;if(!isP&&u!==s.club)return;const floor=Math.min(...inLg(s,bt).map(i=>s.st[i]));if(!up&&L.id==='L0'&&u===s.club)return;s.lg[u]=bt;s.st[u]=Math.max(s.st[u],floor)});
 ops.forEach(f=>f())}

function playNat(s){const r=s.natRun;s.natRun=null;const nm=['the group stage','the round of 16','the quarter-finals','the semi-finals'][r.r]||'';
 if(!r.fin){const o=r.r>=2;s.log.push({a:s.age,t:`${r.cup}: out in ${nm}`,c:'',big:0});const ch=applyFx(s,{fame:3+r.r*2,mor:o?3:-5,fit:-6});s.view={k:'res',t:`${r.cup} ${s.year+1}`,c:'',r:`${s.nat} go out in ${nm}. ${o?'You come home better known than you left.':'A long flight home.'}`,ch,ok:o,next:'nat'};s.caps+=3+r.r;return}
 s.caps+=7;s.fit=clamp(s.fit-8,5,100);const g={GK:'K',DEF:'D',MID:'M',WNG:'A',ST:'A'}[s.pos];s.view={k:'mom',m:{k:'nat',nat:1,t:`${r.cup} final`,cup:r.cup},g,i:ri(0,MOM[g].length-1)}}

function summer(s){
 s.promo=0;s.injDone=0;s.age++;s.year++;s.seasonsHere++;s.years--;if(s.loan){const l=s.loan;s.loan=null;const good=s.last.rat>6.9&&s.last.apps>18;s.club=l.p;s.wage=l.w;s.mgr=clamp(l.m+(good?14:-3),10,90);s.fan=good?55:40;s.clubs.push({c:l.p,g:0,a:0,m:0,y:s.year});s.seasonsHere=l.h+1;s.note=good?`${clubName(s,l.p)} followed every game of your loan. The manager wants a look at you.`:null}
 if(s.forced==='banned'||s.age>=30&&s.ovr<USELESS)return retire(s,s.forced||'done');
 if(R()<(s.last.pos>s.last.n*.7?.45:.16)){const old=s.mgr;s.mgr=clamp(50+(has(s,'pro')?6:0)+rnd(-8,8),20,75);s.newMgr=1;s.note=(s.note?s.note+' ':'')+(old>60?'The manager who trusted you has been sacked. You start again from zero.':'A new manager arrives. Clean slate.')}
 const ft=fate(s);if(ft)s.note=(s.note?s.note+' ':'')+ft;proHome(s)}
function renewOffer(s){const want=s.ovr>=clubStr(s,s.club)-6||s.fan>78&&s.ovr>=clubStr(s,s.club)-11||s.age<=20&&!(s.fl.shown===s.season)&&s.pot>=clubStr(s,s.club)-5;if(!want||s.mgr<18)return null;const w=wageFor(s,s.club)*(s.fl.trust?1.12:1);return{c:s.club,w:Math.max(w,s.years>0?s.wage:0),y:s.age>=33?1:s.age>=31?2:ri(3,4),role:roleAt(s,s.club)}}
function makeLoans(s){const c=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&(lgInfo(s,s.lg[i]).c===leagueOf(s).c||R()<.15)).map(i=>[Math.abs(s.st[i]-s.ovr+1)+R()*4,i]).sort((a,b)=>a[0]-b[0]).slice(0,1).map(x=>x[1]);return c.map(i=>({c:i,role:roleAt(s,i)}))}
function makeOffers(s){
 const form=s.last?(s.last.rat||6)-6.8:0,val=s.ovr+(s.age<=22?Math.min(6,(s.pot-s.ovr)*.22):0)+s.fame/45+form*1.5+(s.fl.scout>=s.season-1?4:0)-(has(s,'shady')?5:0)-(s.age>32?(s.age-32):0);
 let n=ri(1,2)+(s.fl.ag_shark?1:0)+(s.fame>45?1:0)+(s.fl.tapped===s.season?1:0)+(s.years<=0?1:0);if(form>.4)n++;if(form<-.5)n--;if(s.last&&s.last.apps<5)n=Math.min(n,1);n=clamp(n,s.years<=0?2:0,4);if(has(s,'wonder')&&(s.age>=18||s.years<=0)){const d=deluxe(s,3);return d}if(s.fl.clause){n=Math.min(4,n+1)}
 const c=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&(s.age>=18||lgInfo(s,s.lg[i]).c===s.home)&&s.st[i]<=val+(s.fl.clause?4:1.5)&&s.st[i]>=s.ovr-9);
 const out=[];const add=f=>{const a=c.filter(i=>!out.includes(i)&&f(i));if(a.length)out.push(pick(a))};
 const home=leagueOf(s).c,young=s.age<=23,bench=young&&shareAt(s,s.club)<.45;if(bench)n=Math.max(n,2);
 const want=[...(bench?[i=>shareAt(s,i,50)>.55&&lgInfo(s,s.lg[i]).c===home,i=>shareAt(s,i,50)>.5]:[]),i=>s.st[i]>=val-3,i=>s.st[i]>=val-6&&lgInfo(s,s.lg[i]).c===home,i=>lgInfo(s,s.lg[i]).c!==home&&s.st[i]>=val-5,i=>s.st[i]<val-3];
 if(s.age>=27&&s.fame>30&&R()<.6)want.unshift(i=>['A1','U1'].includes(s.lg[i]));
 for(const f of want)if(out.length<n)add(f);
 const r=out.map(i=>youngPerk(s,mkOffer(s,i)));
 if(s.age>=30||s.years<=0&&!r.length||s.fl.savedboy&&s.age>28)if(!r.some(o=>o.c===s.boy)&&(s.club!==s.boy||s.years<=0))r.push({...mkOffer(s,s.boy,1),w:Math.max(200,Math.round(wageFor(s,s.boy)*.3))});
 if(r.length>3)r.splice(2,r.length-3);return r}
function summerAct(s,kind,i){const v=s.view;s.note='';
 if(v.first){join(s,v.offers[i]);return startSeason(s)}
 if(kind==='move'){const o=v.offers[i];s.fee=s.years>0?valueOf(s):0;join(s,o,s.fee?'':'free');s.newMgr=0;const nt=s.note;startSeason(s);s.note=nt;return}
 if(kind==='renew'){s.years=v.renew.y;s.wage=v.renew.w;s.fan=clamp(s.fan+5,0,100);s.log.push({a:s.age,t:`New deal at ${clubName(s,s.club)}`,c:money(s.wage)+' a week',big:0});return startSeason(s)}
 if(kind==='raise'){const p=raiseP(s);if(R()<p){s.wage=Math.round(Math.max(v.renew.w,s.wage)*1.45);s.years=v.renew.y;s.mgr-=3;s.note='They blinked. You are now one of the best-paid players at the club.'}else{s.mgr-=14;s.fan-=12;v.renew=null;s.fan=clamp(s.fan,0,100);s.mgr=clamp(s.mgr,0,100);s.note='They walked out of the room. The offer is gone and the fans have heard about it.';if(s.years<=0&&!v.offers.length)v.offers=makeOffers(s);return}return startSeason(s)}
 if(kind==='loan'){const l=v.loans[i];s.loan={p:s.club,w:s.wage,m:s.mgr,h:s.seasonsHere};s.club=l.c;s.mgr=55;s.fan=45;s.seasonsHere=0;s.clubs.push({c:l.c,g:0,a:0,m:0,y:s.year,loan:1});s.log.push({a:s.age,t:`Loaned to ${clubName(s,l.c)}`,c:l.role,big:1});return startSeason(s)}
 if(kind==='stay')return startSeason(s);
 if(kind==='retire')return retire(s,'choice')}
let raisePF=null;const raiseP=s=>raisePF&&!raiseP.b?(raiseP.b=1,(x=>(raiseP.b=0,x))(raisePF(s))):clamp(.3+(s.ovr-clubStr(s,s.club))*.05+(s.fan-50)/160+(s.fl.ag_shark?.12:0),.08,.88);

// ---- after football
function retire(s,why){s.why=why;const o=[];
 if(why!=='banned'){o.push({id:'mgr',t:'Become a manager',h:has(s,'tact')?'You have the badges for this':'You never took your badges. Hard road',p:clamp(.2+s.men/250+(has(s,'tact')?.28:0)+(has(s,'leader')?.12:0)-(has(s,'hothead')?.1:0),.1,.92)},
 {id:'tv',t:'Go into television',h:'Fame and a sharp tongue help',p:clamp(.2+s.fame/170+(s.fl.studied?.12:0)+(has(s,'flair')?.12:0),.1,.92)});
 if(s.own.includes('own'))o.push({id:'own',t:`Run ${s.boyName} yourself`,h:'You own the place',p:clamp(.5+(s.st[s.boy]-45)/60,.3,.95)});
 else o.push({id:'grass',t:`Coach the kids at ${s.boyName}`,h:'Back where it started',p:clamp(.55+(has(s,'mentor')?.3:0),.5,.95)});
 o.push({id:'biz',t:'Go into business',h:s.fl.studied||s.fl.biz?'Those studies are about to pay off':'You are good at football. This is different',p:clamp(.22+(s.fl.studied?.2:0)+(s.fl.biz?.25:0)+s.men/500,.1,.9)})}
 o.push({id:'quiet',t:'Disappear and enjoy life',h:'No more alarms',p:1});if(s.kids&&why!=='banned')o.unshift({id:'kids',t:'Coach your kids\' team',h:'Saturday mornings, cones and orange quarters',p:clamp(.6+(has(s,'mentor')?.2:0)+(s.fl.kidcoach?.15:0),.5,.95)});s.view={k:'retire',o}}
function pickLife(s,i){const o=s.view.o[i],ok=R()<o.p,b=s.boyName;
 const E={kids:ok?['Under-9s to under-16s, with the same twelve kids. You win one trophy, a plastic one, and it goes on the shelf above all the others.',45]:['You lose every match for two seasons. Nobody leaves the team. At the end your kid says it was the best bit of the week.',25],
 mgr:ok?['You start in the lower leagues and work up. Eight years later you lift a league title in a suit, and everyone says they always saw it in you.',60]:['Two jobs, two sackings, one famous touchline argument. You decide you preferred the grass to the technical area.',5],
 tv:ok?['Three microphones and a sofa. A generation who never saw you play now does impressions of you.',25]:['You say what everybody else says. The contract is not renewed.',0],
 own:ok?[`${b} climb the leagues with kids from your street in the team. There is a stand with your name on it, and you still make the tea.`,80]:[`It costs you more than you admit. But ${b} are still there every Sunday, and that was the point.`,35],
 grass:ok?[`Tuesday and Thursday nights, cones and bibs at ${b}. One of the under-12s signs professional forms ten years later. She thanks you first.`,45]:[`The kids at ${b} do not listen to a word you say. You turn up every week anyway.`,20],
 biz:ok?['It turns out you can read a room and a balance sheet. You are worth more at 50 than you ever were at 25.',20]:['The app was a bad idea. So was the gym. The vineyard was the worst of all.',0],
 quiet:['A house by the sea, a dog, and your phone in a drawer. Once a year someone recognises you in the bakery.',10]}[o.id];
 s.legacy+=E[1];if(s.own.includes('found'))s.legacy+=30;if(s.own.includes('pitch'))s.legacy+=25;if(s.fl.savedboy)s.legacy+=25;if(s.fl.gave)s.legacy+=20;
 s.legacy+=s.tG*.12+s.tA*.08+s.cs*.12+Math.max(0,s.peak-70)*2.5;const m=Math.max(0,...Object.values(s.clubs.reduce((a,c)=>(a[c.c]=(a[c.c]||0)+c.m,a),{})));if(m>300)s.legacy+=30;if(s.fl.inquiry||s.why==='banned')s.legacy*=.4;
 s.legacy=Math.round(s.legacy);s.epi={t:o.t,r:E[0],id:o.id};s.log.push({a:s.age,t:'Life after football',c:o.t,r:E[0],big:1});s.over=1;s.view={k:'end'}}
function verdict(s){const l=s.legacy,W=s.aw.filter(x=>x.n.startsWith('World')).length,one=new Set(s.clubs.filter(c=>c.m>10&&!c.loan).map(c=>c.c)).size===1&&s.season>9;
 if(s.why==='banned')return['The one who threw it away','The talent was never the question.'];
 if(l>900&&W>1)return['The greatest of all time','Children will argue about you with their grandchildren.'];if(one&&l>150&&l<700)return['One-club legend','You could have left. You never did.'];if(l>620)return['All-time great','There will be a statue. There may already be one.'];
 if(l>400)return['World-class','You were feared in every stadium in Europe.'];
 if(l>225)return['A proper star','People will ask for your autograph for the rest of your life.'];if(s.pot-s.peak>9)return['What might have been','Everybody who saw you at seventeen still talks about it.'];
 if(l>95)return['Respected professional','You made a very good living at the thing you loved.'];if(s.peak>65)return['Lower-league stalwart','Thousands of people know your name, and one pub never lets you pay.'];return['Cult hero','You were theirs, and they loved you for it.']}
const money=n=>{const a=Math.abs(n),z=n<0?'-':'';return z+'£'+(a>=1e6?(a/1e6).toFixed(a>=1e7?0:1).replace('.0','')+'m':a>=1e4?Math.round(a/1e3)+'k':a>=1e3?(a/1e3).toFixed(1).replace('.0','')+'k':Math.round(a))};
const followers=s=>Math.round(Math.pow(s.fame,4)*.55+s.fame*420+214);
