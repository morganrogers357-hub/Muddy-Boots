// Reasons to move. Every club shows the games you should get and how much you should improve there.
const seasonGames=(s,c)=>(inLg(s,s.lg[c]).length-1)*2;
const youngShare=(s,o)=>{const x=shareAt(s,o.c,o.c===s.club?s.mgr:50),cap=s.age<=16?.55:s.age===17?.75:.93;return o.yp==='mins'||o.perk==='first'?Math.min(cap,x+.18):x};
function outlook(s,o){const sh=youngShare(s,o),g=Math.round(sh*seasonGames(s,o.c)),r=s.age<30?growAmt(s,o.c,sh):0,out=[];out.push([sh>.6?'up':sh>.3?'mid':'dn',g<7?'Only a few games':`About ${g} games`]);
 if(s.age<30)out.push([r>=2.5?'up':r>=1.2?'mid':'dn',r<.5?'Little growth':`+${r<1?1:Math.round(r)} overall`]);return out}
const YPK={mins:'Guaranteed starts this season',dev:'Their best coach, just for your',step:'Bigger clubs can buy you cheaply next summer',host:'A flat, a host family and a car to training',nat:'Your national coach watches them every week',app:'A bonus every time you play'};
const ypText=(s,o)=>o.yp==='dev'?`${YPK.dev} ${attrs(s)[SI[o.yk]][0]} (+${atVal(s,o.yk,3)})`:o.yp==='app'?`${money(o.ya)} every time you play`:YPK[o.yp];
function youngPerk(s,o){if(s.age>23||R()>.85)return o;const step=clubStr(s,o.c)>clubStr(s,s.club)+3,sh=shareAt(s,o.c,50),k=[];if(sh<.8)k.push('mins','mins');k.push('dev','dev','app');if(!step)k.push('step');if(lgInfo(s,s.lg[o.c]).c!==s.home)k.push('host');if(!s.caps&&s.ovr>NATIONS[s.nat][0]-14)k.push('nat');
 o.yp=pick(k);if(o.yp==='dev')o.yk=pick([...'PSADFH']);if(o.yp==='app')o.ya=+(o.w*rnd(.5,1.2)).toPrecision(2);return o}
const takePerk0=takePerk;
takePerk=function(s,o){takePerk0(s,o);s.app=0;if(!o.yp)return;if(o.yp==='mins')s.mins={c:o.c,y:s.season};if(o.yp==='dev')applyAt(s,{[o.yk]:3});if(o.yp==='step')s.fl.scout=s.season+1;if(o.yp==='host')s.mor=clamp(s.mor+14,0,100);if(o.yp==='nat')s.fl.natwarm=s.season;if(o.yp==='app')s.app=o.ya;
 s.log.push({a:s.age,t:`${clubName(s,o.c)} promised you`,c:ypText(s,o),big:0})};
// Your agent steps in when you are not playing
const agentName=s=>s.fl.ag_shark?'Your super-agent':s.fl.ag_pro?'Your agent, the old pro,':s.fl.ag_fam?'Your family agent':s.fl.ag_self?'You ring the manager yourself. He':s.age<17?'Your dad':'Your agent';
function agentCall(s){const sh=shareAt(s,s.club)*(1-s.inj);if(sh>=.42||s.inj>.4)return;const p=clamp((s.fl.ag_shark?.7:s.fl.ag_pro?.58:s.fl.ag_fam?.42:.45)+(s.ovr-clubStr(s,s.club)+8)*.02,.15,.85),you=!!s.fl.ag_self;
 if(R()<p){s.kick=.2;s.mgr=clamp(s.mgr-(s.fl.ag_shark?6:2),0,100);news(s,you?'You ring the manager and tell him you need games. It works: you play far more after Christmas.':`${agentName(s)} kicks off with the club about your games. It works: you play far more after Christmas.`,true,'January')}
 else{s.agentMad=1;s.fl.tapped=s.season;s.mgr=clamp(s.mgr-3,0,100);news(s,you?'You ask for more games. The manager will not budge.':`${agentName(s)} kicks off with the club about your games. The manager will not budge.`,false,'January')}}
const agentLine=s=>s.fl.ag_self?'You were not happy with your games, and other clubs know it.':`${agentName(s)} is not happy with how little you played, and has been ringing round for clubs that will use you.`;
// ---------- childhood: how much you play depends on how good you are for that team
const kLvl=(s,p,c)=>kexp(s.age)+(p==='sun'?-3:lgInfo(s,s.lg[c]).tier===1?3.5:lgInfo(s,s.lg[c]).tier===2?1.5:-.5);
const kShare=(s,p,c,prom)=>clamp(.68+(s.ovr-kLvl(s,p,c))/13+(s.mgr-50)/400+(prom?.25:0),.2,1);
const kCoach=(s,p,c)=>p==='sun'?.95:lgInfo(s,s.lg[c]).tier===1?1.13:lgInfo(s,s.lg[c]).tier===2?1.08:1.03;
const kGrow=(s,p,c,prom)=>(.605+.41*kShare(s,p,c,prom))*kCoach(s,p,c);
function kOutlook(s,p,c,prom){const sh=kShare(s,p,c,prom),g=Math.round(26*sh),r=kGrow(s,p,c,prom)*3.6;return[[sh>.75?'up':sh>.48?'mid':'dn',`About ${g} games`],[r>=3.4?'up':r>=2.9?'mid':'dn',`+${r.toFixed(1)} overall`]]}
Object.assign(YP,{play:{t:'a starting place every single week',m:[0,0],fx:{mor:5,fan:-7}},coach:{t:'their best coach for one hour a week',m:[0,0],fx:{fan:-7,mor:-1}},mate:{t:'a place for your best friend too',m:[0,0],fx:{mor:7}},tour:{t:'tournaments in Spain and Holland every summer',m:[0,0],fx:{mor:6,men:3,fan:-6}},kitx:{t:'boots, kit and lifts to training',m:[120,320],fx:{fit:8,mor:3,fan:-6}}});
const ypk=(s,o)=>o.pk==='coach'?`Their best coach for your ${attrs(s)[SI[o.yk]][0]} (+${atVal(s,o.yk,4)})`:YP[o.pk].t[0].toUpperCase()+YP[o.pk].t.slice(1);
function kidOffers(s){const sh=kShare(s,s.path,s.club),star=(s.sq||0)>=1.15||s.hype>40;if(s.age<8)return[];if(R()>(sh<.55?.95:star?.85:s.path==='sun'?((s.sq||0)>=.9?.6:.2):.55))return[];
 const all=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&lgInfo(s,s.lg[i]).c===s.home),T=i=>lgInfo(s,s.lg[i]).tier,out=[],my=s.path==='sun'?9:T(s.club);
 const add=(f,ks)=>{const a=all.filter(i=>!out.some(o=>o.c===i)&&f(i));if(!a.length)return;const c=pick(a),pk=pick(ks.filter(k=>k!=='env'||s.age>=11)),o={c,pk};const m=YP[pk].m,big=1+(s.hype||0)/40;o.m=m[1]?Math.round(rnd(...m)*big/10)*10:0;if(pk==='coach')o.yk=pick([...'PSADFH']);out.push(o)};
 if(sh<.6)add(i=>T(i)>my||T(i)>=3,['play','play','coach','mate']);
 if(star)add(i=>T(i)<=Math.max(1,Math.min(my,2)),['house','school','job','coach','tour','env']);else if(out.length<2&&R()<.6)add(i=>T(i)>=Math.min(my,3),['play','coach','kitx','tour','mate']);
 if(star&&R()<.6)add(i=>T(i)<=2,['house','coach','tour','env','kitx','play']);return out.slice(0,2)}
function kidMove(s,o){const f=s.fan,g=s.mgr;applyFx(s,{...YP[o.pk].fx,...(o.m?{money:o.m}:{}),...(o.yk?{at:{[o.yk]:4}}:{})},`Joined ${clubName(s,o.c)}`);kJoin(s,'acad',o.c);s.fan=clamp(f-(o.pk==='mate'?2:8),10,60);s.mgr=clamp(g,50,75);s.kprom=o.pk==='play'?s.age:0;s.boot=1;s.log.push({a:s.age,t:`Moved to the ${clubName(s,o.c)} academy`,c:ypk(s,o),big:1});news(s,`You join the ${clubName(s,o.c)} academy.`,true)}
