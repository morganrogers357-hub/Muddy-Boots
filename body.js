// Height and weight. Height follows a normal growth curve to an adult height set at birth. Under-18s only grow;
// from 18, s.xw is kilos over (or under) best playing weight, and it matters once it passes 3.
const HF=[.655,.69,.72,.75,.78,.81,.845,.885,.925,.958,.98,.992,1],BM=[15.4,15.5,15.7,16,16.5,17.1,17.8,18.6,19.5,20.3,21,21.6,22.1,22.5,22.8,23.1];
function ensureBody(s){if(!s)return;if(s.kid&&!s.ky)s.ky={tec:s.tec,phy:s.phy,men:s.men,pot:s.pot};if(s.ht)return;const m={GK:190,DEF:185,MID:179,WNG:176,ST:182}[s.pos];s.ht=Math.round(clamp(m+gauss()*5.5,164,203));s.late=s.bg==='late'?.018:(R()-.5)*.02;s.xw=0}
const htAt=(s,a)=>s.ht*(a>=18?1:Math.max(.6,HF[a-6]-(a>=10&&a<=16?s.late:0)));
const bestKg=(s,a=s.age)=>{const h=htAt(s,a)/100;return h*h*(BM[Math.min(a-6,15)]+(has(s,'tank')&&a>=18?.9:0)+(s.pos==='GK'||s.pos==='DEF'?.5*clamp((a-12)/8,0,1):0))};
const over=s=>s.age>=18?(s.xw||0):0,kgOf=s=>bestKg(s)+over(s);
const ftin=c=>{const i=Math.round(c/2.54);return`${Math.floor(i/12)}'${i%12}"`};
const drag=s=>Math.max(0,over(s)-3);
function bodyYear(s,sh){if(s.age<18)return;
 let d=.15+Math.max(0,s.age-28)*.09+s.inj*4.5+(sh<.3?.8:0)+(has(s,'party')?1.3:0)-(has(s,'pro')?.9:0)-(has(s,'iron')?.8:0)-(s.own.includes('chef')?1.1:0)-(s.own.includes('nutri')?.5:0);
 if(s.focus==='fit')d-=5.5;if(s.focus==='phy')d-=1.6;if(s.focus==='rest'||s.focus==='fame')d+=.9;s.xw=clamp((s.xw||0)+d+gauss()*.5,-1.5,12)}
const BEV=[
{id:'b_heavy',a:[18,99],w:45,rep:1,when:s=>over(s)>=4,t:'Half a yard slower',x:s=>`Your shirt is tight and your sprint times have dropped. The fitness coach puts the numbers in front of you: about ${Math.round(over(s))} kg over your best playing weight.`,o:[
 {t:'Work with the fitness staff until it is right',h:'Steady, supported, takes months',fx:{xw:-4,fit:12,mor:-3,mgr:6},r:'No shortcuts, no misery. By spring you are first to the ball again.'},
 {t:'"I have always carried it well"',h:'Your knees may disagree',fx:{mor:5,mgr:-8,fit:-6,xw:1},r:'He writes that down. You suspect it was not a compliment.'}]},
{id:'b_xmas',a:[18,99],w:6,rep:1,t:'Three weeks off',x:'It is the longest break of the year. You have earned it. The club has sent a running programme, in a very cheerful font.',o:[
 {t:'Do the runs before breakfast',h:'Come back sharp',fx:{fit:10,mgr:5,mor:-2,xw:-1},r:'You win the first bleep test. Everybody hates you a little.'},
 {t:'Switch off completely',h:'Come back happy',fx:{mor:14,fit:-5,xw:2},r:'It is a wonderful three weeks. The first session is not.'}]},
{id:'b_strength',a:[18,30],w:6,t:'Built differently',x:'The strength coach thinks you could carry more muscle. Defenders would bounce off. You would also need to move it around for ninety minutes.',o:[
 {t:'Put the muscle on',h:'Stronger, heavier',fx:{phy:4,xw:2,tec:-1},r:'You need new shirts by November.'},
 {t:'Stay lean and quick',h:'Keep what makes you you',fx:{tec:2,fit:5},r:'Nobody can kick what they cannot catch.'}]}];
EV.push(...BEV);for(const e of BEV)EVM[e.id]=e;
FOCUS.splice(3,0,{k:'fit',t:'Get match fit',h:'Running and conditioning. Fitness up, extra weight off'});
// ---------- shop alerts: say it once when something comes within reach
let canBuyF=null;const canBuy=s=>canBuyF?canBuyF(s):s.over||s.view.first||s.view.start?[]:Object.keys(shopOf(s)).filter(k=>shopShow(s,k)&&!s.own.includes(k)&&s.money>=shopOf(s)[k][1]);
const shopShow=(s,k)=>!(k==='debt'&&s.wealth!=='poor');
function shopTell(s){if(!s||s.over)return;s.told=s.told||[];const n=canBuy(s).filter(k=>!s.told.includes(k));s.told.push(...n);s.tell=[...(s.held?s.tell||[]:[]),...n];s.held=['sum','ksum','run'].includes(s.view.k);
 if(!s.kid&&!n.length&&s.view.k==='home'){const c=canBuy(s),want=['debt',over(s)>3||s.fit<50?'chef':0,s.last?.share<.4&&s.fit<60||s.age>29?'lab':0,s.mor<50?'house':0,s.age<27?'coach':0,'camp','psych','lab'].filter(k=>c.includes(k));s.tell=want.slice(0,1)}}
const PASSN=['Square it','Whip it on to a head','The defence-splitting pass','Bring it down and feed the winger','Look up first'];
