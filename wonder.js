// Hype builds in youth football. Very few reach wonderkid. The clubs then offer everything, and expect everything.
Object.assign(TRAITS,{wonder:['Wonderkid','Grows much faster and every giant wants you. Everyone is watching'],gener:['Generational talent','The hype was real. Fame grows, big moments come easier'],flop:['Fallen wonderkid','Fans lose patience quickly. There is still time to answer them']});
const PERKS={first:'First-team squad from day one, in writing',fam:'A house nearby and a fresh start for your whole family',coach:'Your own specialist coach, paid for by the club',clause:'A release clause that you control',star:'A star shirt number and your face on the stadium',plan:'A ten-year development plan with your name on every page'};
const HYPE=[[80,'You are on the national news. They are using the word wonderkid.'],[58,'A clip of you has two million views. There are scouts at every game.'],[40,'The local paper has printed your photo. Strangers know your name.'],[24,'Parents from other teams have started asking how old you really are.']];
const wk=s=>has(s,'wonder');
function kHype(s,lead,sq){if(sq>=1.5)s.stars=(s.stars||0)+1;s.hype=clamp((s.hype||0)*.86+clamp((lead-2.6)*2.4,-7,16)+clamp((sq-1.45)*9,-2,6)+(s.kwin?5:0)+(s.path==='acad'?1:0),0,100);s.kwin=0;
 if(s.age>=11&&s.stars>=4&&sq>=1.4)s.hype=Math.max(s.hype,82);if(s.age>=11&&s.hype>=80&&!wk(s)){goWonder(s);return true}return false}
function goWonder(s){s.tr.push('wonder');s.pot=Math.max(s.pot,rnd(82,99));s.fame=Math.max(s.fame,s.kid?30:45);s.legacy+=5;s.log.push({a:s.age,t:'The world finds out about you',c:'Wonderkid',big:1})}
function deluxe(s,n){ // the clubs that can offer everything
 const home=leagueOf(s).c===s.home||s.age<18?(s.age<18?s.home:null):null;
 const a=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&(!home||lgInfo(s,s.lg[i]).c===home)).sort((x,y)=>s.st[y]-s.st[x]).slice(0,home?7:12);
 const ks=Object.keys(PERKS).sort(()=>R()-.5),out=[];while(out.length<n&&a.length)out.push(a.splice(ri(0,a.length-1),1)[0]);
 return out.map((i,k)=>({...mkOffer(s,i,3),bonus:+((s.age<=16?rnd(2e5,9e5):s.age<=18?rnd(1.5e6,6e6):rnd(4e6,12e6))).toPrecision(2),perk:ks[k%ks.length]}))}
function takePerk(s,o){if(o.bonus)s.money+=o.bonus;const p=o.perk;if(!p)return;if(p==='first'){s.mgr+=16;s.fl.pfirst=s.age}if(p==='fam'){s.mor=clamp(s.mor+16,0,100);s.men+=1}if(p==='coach'&&!s.own.includes('coach'))s.own.push('coach');if(p==='clause')s.fl.clause=1;if(p==='star'){s.fame=clamp(s.fame+14,0,100);s.fan=clamp(s.fan+12,0,100)}if(p==='plan')s.pot=clamp(s.pot+2,75,99);
 s.log.push({a:s.age,t:'They promised you',c:PERKS[p],r:o.bonus?`Signing bonus: ${money(o.bonus)}`:'',big:1})}
function fate(s){ // called each summer
 if(!wk(s)){if(s.age<=19&&!has(s,'flop')&&s.last.apps>18&&tierOf({...s,club:s.last.club})<=2&&s.last.rat>7&&s.ovr>=70){goWonder(s);return'You have broken through as a teenager and the whole of football has noticed. You are a wonderkid now.'}return''}
 if(s.age<22)return'';s.tr=s.tr.filter(t=>t!=='wonder');
 if(s.ovr>=83){s.tr.push('gener');s.legacy+=20;s.log.push({a:s.age,t:'The hype was real',c:'Generational talent',big:1});return'They said it when you were a child, and they were right. You are a generational talent.'}
 if(s.ovr<79){s.tr.push('flop');s.mor=clamp(s.mor-12,5,100);s.log.push({a:s.age,t:'Whatever happened to…?',c:'Fallen wonderkid',big:1});return'There is an article today called "Whatever happened to…?" It is about you. You are 22.'}
 return'You are not a wonderkid any more. You are a very good footballer, which is quieter and suits you.'}
const WEV=[
{id:'w_brands',a:[16,18],w:99,when:wk,t:'The bidding war',x:'Three sportswear giants are in three different rooms of the same hotel. Your agent walks between them with a number on a piece of paper. It keeps getting bigger.',o:[
 {t:'Take the biggest number',h:'£4m, and forty days a year of filming',fx:{money:4e6,fame:16,tec:-1,fit:-6,mgr:-5},r:'You have a logo before you have a driving licence.'},
 {t:'Take less, keep your calendar',h:'£1.5m, and football stays first',fx:{money:1.5e6,fame:7,men:2,mgr:5},r:'They call it the strangest negotiation they have ever had.'},
 {t:'Say no until you are twenty',h:'Nobody does this',fx:{men:4,mgr:10,pot:1,mor:2,later:['w_wait',4]},r:'Your agent has to sit down.'}]},
{id:'w_call',a:[16,18],w:40,when:s=>wk(s)&&!s.caps,t:'The senior squad',x:s=>`${s.nat} have named their squad. Between two players old enough to be your father, there is your name.`,o:[
 {t:'Go, and soak it all up',h:'One of the youngest ever',fx:{fame:10,mor:12,men:2,fit:-4},r:'You get the last nine minutes. You do not wash the shirt.',also:s=>{s.caps++;s.log.push({a:s.age,t:`First cap for ${s.nat}`,c:'As a teenager',big:1})}},
 {t:'Ask to stay with the under-21s for now',h:'Slow it down',fx:{pot:1,mgr:8,mor:-2,fl:'natwarm'},r:'The coach tells the press you are the most mature kid he has ever met.'}]},
{id:'w_next',a:[17,20],w:20,when:wk,t:'"The next…"',x:'Every headline compares you to a legend. This week the legend himself was asked about you. He said you have not done anything yet.',o:[
 {t:'"He is right"',h:'Take the air out of it',fx:{men:4,mgr:6,fan:4},r:'He sends you a signed shirt. The note says "Good answer."'},
 {t:'"Watch me on Saturday"',h:'Say it, then do it',odds:s=>.25+s.ovr/230,win:{r:'You score a goal they will show for thirty years.',fx:{fame:18,fan:16,mor:12,tr:'clutch'}},lose:{r:'You are taken off after fifty minutes. The camera follows you all the way to your seat.',fx:{mor:-15,fan:-8,fame:4}}}]},
{id:'w_mania',a:[16,20],w:16,when:wk,t:'You cannot buy milk',x:'There are forty people outside your family\'s house and two of them are in the hedge. You wanted to go to the shop.',o:[
 {t:'Move somewhere with gates',h:'Safe, and a bit lonely',fx:{money:-3e5,mor:-4,fit:6},r:'It is very quiet behind a wall.'},
 {t:'Stay, and sign everything',h:'Hold on to normal',fx:{fan:14,mor:6,fit:-7},r:'The neighbours start selling tea.'}]},
{id:'w_entour',a:[17,21],w:18,when:wk,t:'Nine people on the payroll',x:'A driver. A barber. A cousin whose job is "vibes". You are paying for all of them, and none of them ever tells you no.',o:[
 {t:'Cut it down to the ones who say no',h:'Awkward week, better life',fx:{men:4,mor:-6,tr:'pro'},r:'Your cousin takes it badly. Your best friend from Sunday league stays.'},
 {t:'They are your people',h:'Fun, expensive',fx:{moneyPct:-.3,mor:10,fit:-8,tr:'party'},r:'There is a jet ski now. You do not live near water.'}]},
{id:'w_slump',a:[18,21],w:20,when:s=>wk(s)&&(ls(s).rat||7)<7.05,t:'Is he overrated?',x:'It is the question on every phone-in. You have two goals since October and you are still a teenager, more or less.',o:[
 {t:'Ask for a loan or a rest from the spotlight',h:'Growing up takes time',fx:{mor:14,men:3,fame:-8,mgr:4},r:'Nobody films you for a month. You enjoy a training session for the first time since summer.'},
 {t:'Double your training',h:'You can outwork this',fx:{tec:3,fit:-15,mor:-6},r:'You get better and more tired at the same time.'}]},
{id:'w_giant',a:[17,17],w:60,when:wk,t:'The president has flown in',x:'He is sitting on your mum\'s sofa. One of the biggest clubs in the world wants you the day you turn 18. He has brought a shirt with your name on it, a doctor for your nan, and a blank contract.',o:[
 {t:'"Fill in the number"',h:'The giants abroad will all be there next summer',fx:{fl:'giant',fame:10,mor:8,mgr:-6,fan:-10},r:'He drinks your mum\'s tea and pretends to like it.'},
 {t:'"Not yet. I want to play first"',h:'Your club will not forget it',fx:{fan:18,mgr:14,men:3},r:'He leaves the shirt anyway. "For when you change your mind."'}]},
{id:'w_golden',a:[18,21],w:14,when:s=>wk(s)&&s.ovr>=75,t:'Best young player in the world',x:'You are on a stage in a suit that does not fit. They read out your name.',o:[
 {t:'Thank your first coach by name',h:'Remember where it started',fx:{fan:10,mor:12,men:2,fame:8},r:s=>'He is watching in a clubhouse with forty kids. The roof nearly comes off.',also:s=>{s.aw.push({n:'World Young Player of the Year',y:s.year+1});s.legacy+=12}},
 {t:'"This is only the start"',h:'Set the bar',fx:{fame:16,mor:8,mgr:-3},r:'It is a very good clip. It will be played back to you either way.',also:s=>{s.aw.push({n:'World Young Player of the Year',y:s.year+1});s.legacy+=12}}]},
{id:'w_flop',a:[22,27],w:60,when:s=>has(s,'flop'),t:'A small club with a big idea',x:'A manager you have never met says: "I do not care what they said when you were fourteen. Come and enjoy football here."',o:[
 {t:'Start again from the bottom',h:'Forget who you were meant to be',fx:{mor:24,men:4,tec:2,mgr:14,un:'flop',pot:2,fame:-10},r:'Nobody asks for a selfie on your first day. You play like a kid again.'},
 {t:'Hold out for something bigger',h:'You still believe it',odds:()=>.3,win:{r:'One great month, and the phone starts ringing again.',fx:{un:'flop',fame:10,fl:'scout',mor:10}},lose:{r:'It does not ring.',fx:{mor:-12,mgr:-6}}}]},
{id:'w_wait',e:1,t:'The four-year wait',x:'You said no to every brand as a teenager. Now they are back, and you are the only player they have ever had to chase.',o:[
 {t:'Name your terms',h:'You own the logo this time',fx:{money:9e6,fame:14,tr:'icon'},r:'You get a share of every boot sold. Your agent takes back everything he said.'},
 {t:'Give the whole fee to grassroots pitches',h:'You do not need it',fx:{fan:20,mor:14,fl:'gave',fame:6},r:'Sixty-one new pitches. One of them is where you started.'}]},
{id:'w_probe',e:1,t:'About that job',x:'Investigators want to know why your dad was paid £90,000 a year as a "regional scout" when he has never scouted anybody.',o:[
 {t:'Tell them everything',h:'Short ban, clean slate',fx:{inj:.25,men:3,fan:-5,mor:-6},r:'Three months out. The club is fined. Your dad cannot look at you, and then he can.'},
 {t:'Say you were a child and knew nothing',h:'It is mostly true',odds:()=>.5,win:{r:'They believe you. You were fourteen.',fx:{mor:4}},lose:{r:'They find the messages.',fx:{inj:.45,fan:-14,tr:'shady',mor:-12}}}]}];
const WK=[
{id:'h_clip',a:[9,14],w:14,when:s=>s.hype>=40,t:'Two million views',x:'Somebody\'s dad filmed your goal on Saturday. By Monday it has been watched in Brazil.',o:[
 {t:'Do an interview',h:'More people will know you',fx:{mor:5,fan:5,mgr:-4},r:'You say "um" fourteen times. They love it.',also:s=>{s.hype+=6}},
 {t:'Keep playing and stay off the internet',h:'Let it pass',fx:{men:3,tec:1,mgr:6},r:'Your coach takes everybody\'s phone at training from now on.'}]},
{id:'h_agent',a:[12,15],w:14,when:s=>s.hype>=45,t:'Men in good coats',x:'There are four agents at an under-14s match. One of them knows your birthday.',o:[
 {t:'Family says no agents until you are older',h:'Fewer voices',fx:{men:2,mor:8,mgr:5},r:'Your mum gives them a look. Three leave.'},
 {t:'Let one of them "help out"',h:'Doors open',fx:{fan:-4,mgr:-4,mor:-3},r:'New boots arrive. Then a tablet. Then expectations.',also:s=>{s.hype+=8}}]},
{id:'h_all',a:[11,15],w:99,when:wk,t:'They are offering everything',x:'A flat. A car for your mum. A private school. A job for your dad that does not seem to involve any work. You are too young to sign anything, and they are all on the driveway.',o:[
 {t:'Take the job for your dad',h:'Life-changing for the family. Against the rules',fx:{mor:14,fl:'dadjob',later:['w_probe',3]},r:'Your parents stop arguing about money. Nobody asks what a "regional scout" does.'},
 {t:'Take only the school place',h:'By the book',fx:{men:4,mgr:6,fl:'studied',later:['degree',8]},r:'You are the only pupil with a security guard at sports day.'},
 {t:'Send them all home',h:'You are a kid',fx:{mor:12,fan:12,pot:1},r:'You go to the park. A man in a good coat holds one of the jumpers.'}]}];
EV.push(...WEV);KEV.push(...WK);for(const e of[...WEV,...WK])EVM[e.id]=e;
