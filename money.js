// Home life and money. In childhood s.money is what the household has spare; after 16 it is yours.
const HOME={poor:['Money is tight',70,150],mid:['Getting by',450,430],rich:['Well off',4200,2600]};
Object.assign(SHOP,{
nutri:['A proper kitchen and meal deliveries',3500,'Fitness recovers better, weight stays steadier'],kboot:['Custom-made boots',900,'A small, permanent lift to Skill'],physio:['Private physio',9000,'Fewer injuries from now on'],
debt:['Clear your family\'s debts',28e3,'They sleep at night. So do you'],mumh:['A house for your mum',38e4,'Big, lasting morale boost. The reason you started']});
const KSHOP={k1:['Boots that fit',55,'Skill goes up'],k2:['Rebound net for the garden',75,'Skill and Mind go up'],k3:['Bus pass',120,'No more four-mile walks. Fitness up'],k4:['Second-hand bike',95,'Body and Fun go up'],k5:['Physio for that ankle',45,'Fitness up'],k6:['A week at summer football camp',240,'Skill, Mind and Potential go up'],k7:['Flowers for your mum',12,'Fun goes up. She cries, in a good way']};
const KFX={k1:{tec:2,mor:3},k2:{tec:2,men:1},k3:{fit:16},k4:{phy:2,mor:6},k5:{fit:18},k6:{tec:2,men:2,pot:1},k7:{mor:9}};
const shopOf=s=>s.kid?KSHOP:SHOP;
function setHome(s,h){s.wealth=h||(R()<.4?'poor':R()<.67?'mid':'rich');const x=HOME[s.wealth];s.money=x[1];if(s.wealth==='poor')s.men+=1.5}
function kidMoney(s){const x=HOME[s.wealth||'mid'],d=Math.round((x[2]-(s.path==='acad'?175:95))*rnd(.8,1.2));s.money+=d;s.kd=d;if(s.money<0){s.mor=clamp(s.mor-6,5,100);s.fit=clamp(s.fit-6,10,100)}}
// what a season really leaves you with: tax and agent, then the cost of living
function income(s){let w=s.wage*52*(.56-(s.fl.ag_shark?.04:0));const job=s.wage<420&&s.age>=18?15500:0;let c=s.age<18?1500:12500;
 if(s.wealth==='poor'&&!s.own.includes('mumh'))c+=s.own.includes('debt')?2500:Math.min(9000,s.wage*52*.25);c+=(s.kids||0)*7000;c+=w*.36;if(has(s,'party'))c+=w*.12;if(s.own.includes('car'))c+=9000;return{net:Math.round(w+job-c),job}}
const starQ=(s,g,a,gp)=>{const n={ST:.62,WNG:.4,MID:.2,DEF:.09,GK:9}[s.pos]*(s.path==='acad'?1:1.45);return g/gp/n+(a/gp)*.4};
// ---------- youth transfers
const YP={
house:{t:'a house for your family',h:'New town, new school, no friends. The rent is paid',m:[600,1500],fx:{mor:-9,fan:-14,mgr:8,tec:1}},
school:{t:'a place at a private school',h:'Brilliant education, strange new world',m:[0,150],fx:{men:4,fan:-9,mor:-3,mgr:5,fl:'studied'}},
job:{t:'a job for your dad',h:'Steady money at home. He would never see you play',m:[900,2200],fx:{mor:-3,fan:-8,mgr:4}},
env:{t:'an envelope for "expenses"',h:'More cash than your family sees in months. Not strictly allowed',m:[2500,6000],fx:{mor:5,fan:-8,mgr:3,later:['w_probe',4]}},
older:{t:'a place two age groups up',h:'Huge step. Sink or swim',m:[0,200],fx:{tec:3,men:3,mor:-7,fan:-8,pot:2}},
kit:{t:'free boots, kit and a driver to training',h:'No more petrol money worries',m:[250,600],fx:{fit:12,mor:4,fan:-7,mgr:4}}};
function youthMove(s){const cur=s.path==='acad'?clubStr(s,s.club):50,pool=s.lg.map((l,i)=>i).filter(i=>i!==s.club&&s.lg[i]!=='L0'&&lgInfo(s,s.lg[i]).c===s.home&&s.st[i]>=Math.max(62,cur-6)).sort((a,b)=>s.st[b]-s.st[a]);if(pool.length<2)return false;
 const near=pool.slice(0,(s.hype||0)>45?8:18),a=near.splice(ri(0,near.length-1),1)[0],b=near.splice(ri(0,near.length-1),1)[0],k=Object.keys(YP).filter(x=>(x!=='env'||s.age>=11)&&(x!=='older'||s.age>=10)).sort(()=>R()-.5),big=1+(s.hype||0)/40,m=x=>Math.round(rnd(...YP[x].m)*big/10)*10;
 s.yt=(s.yt||0)+1;s.ytA=s.age;s.view={k:'ev',id:'_yt',a,b,pa:k[0],pb:k[1],ma:m(k[0]),mb:m(k[1]),ms:Math.round(rnd(80,260)*big/10)*10,z:ri(0,3)};return true}
function ytEvent(s,v){const A=clubName(s,v.a),B=clubName(s,v.b),here=s.path==='acad'?`${clubName(s,s.club)}`:s.boyName,o=(c,p,m)=>({t:`Join ${clubName(s,c)}`,h:`${YP[p].t[0].toUpperCase()+YP[p].t.slice(1)}${m?`, worth ${money(m)}`:''}. ${YP[p].h}`,fx:{...YP[p].fx,...(m?{money:m}:{})},r:`You pull on the ${clubName(s,c)} shirt for the first time. Everybody already knows your name, and nobody knows you.`,also:s=>{const f=s.fan,g=s.mgr;kJoin(s,'acad',c);s.fan=clamp(f,10,45);s.mgr=clamp(g,45,75);s.boot=1}});
 return{id:'_yt',t:['Two clubs, one kitchen table','They have come for you','A better offer','Sunday night, two phone calls'][v.z],x:`${A} want you, and they are offering ${YP[v.pa].t}. ${B} have heard, and they are offering ${YP[v.pb].t}. ${s.wealth==='poor'?'Your mum has the electricity bill in her hand and is trying to hide it.':s.wealth==='rich'?'Your parents say it is your choice, and mean it.':'Your parents have gone very quiet.'}`,
 o:[o(v.a,v.pa,v.ma),o(v.b,v.pb,v.mb),{t:`Stay at ${here}`,h:s.path==='acad'?`They match what they can: ${money(v.ms)} towards travel, and your friends are here`:'Your mates, your pitch, your nan on the touchline',fx:{mor:9,fan:12,mgr:14,...(s.path==='acad'?{money:v.ms}:{})},r:s.path==='acad'?'Your coach hears what you turned down. He will not be letting you go any time soon.':'On Sunday you win 6–1. Both scouts are there anyway.'},{t:'Play one offer against the other',h:'You are a child. Your mum is not',stat:'M',odds:s=>statOdds(s,'M',.08),win:{r:'Your mum is magnificent. The offer from your new club doubles.',fx:{money:(v.ma+v.mb)*2||900,mgr:3,men:2,fan:-8},go:v.a},lose:{r:'Both clubs go quiet. You stay where you are.',fx:{mor:-6,men:2}}},{t:'Ask for a week training with each',h:'Let your football set the price',stat:'D',odds:s=>statOdds(s,'D',.06),win:{r:`${B} have never seen anything like it. They offer everything they have.`,fx:{money:v.mb+500,tec:2,mor:6,mgr:8},go:v.b},lose:{r:'You are tired and ordinary in both. The offers cool.',fx:{mor:-7,fit:-8}}}]}}
const MK=[
{id:'m_broke',a:[7,15],w:90,when:s=>s.money<0,t:'There is nothing left this month',x:s=>s.path==='acad'?'The petrol light has been on since Tuesday. Training is thirty miles away. Your mum says it will be fine, in the voice she uses when it will not.':'Match fees are due and your boots are held together with tape.',o:[
 {t:'Your dad takes a second job',h:'Money comes in. He misses every game',fx:{money:650,mor:-9,men:2},r:'He is asleep on the sofa in his work boots when you get in.'},
 {t:'Tell your coach the truth',h:'Hard to say out loud',fx:{money:300,mgr:7,men:2,mor:3},r:'"Why did you not say?" There is a hardship fund. There is also now a lift.'},
 {t:'Sell your games console',h:'It is only a thing',fx:{money:140,men:3,mor:-3,fan:-3},r:'Your mum finds out a week later and has to go and stand in the garden.'}]},
{id:'m_paper',a:[12,15],w:10,when:s=>s.wealth!=='rich',t:'Paper round',x:'Six in the morning, six days a week, £22. It is dark, there are hills, and there is one dog.',o:[
 {t:'Take it',h:'Your own money, tired legs',fx:{money:520,phy:2,fit:-9,men:1},r:'You put half in a tin for your mum and pretend it is a mystery.'},
 {t:'Sleep. You have training',h:'You are a growing kid',fx:{fit:9,tec:1},r:'Your mum says you made the right decision before you can even explain it.'}]},
{id:'m_heat',a:[7,13],w:11,when:s=>s.wealth==='poor',t:'Coats on indoors',x:'It is January. The heating is off "because it is not that cold". You can see your breath in the hall.',o:[
 {t:'Do your keepy-uppies until you are warm',h:'Make a game of it',fx:{tec:3,mor:3},r:'Your record is 214. Your mum counted every one.'},
 {t:'"One day I will buy you a house with radiators in every room"',h:'She will remember you said it',fx:{men:3,mor:5,fl:'promise'},r:'She laughs. She writes it on the calendar.'}]},
{id:'m_trip',a:[9,14],w:8,when:s=>s.wealth!=='rich',t:'The tournament in Spain',x:'Five days, twenty scouts, £280 a head. The letter has been in your bag for a fortnight because you do not want to hand it over.',o:[
 {t:'Hand it over',h:'Costs £280. Scouts will be there',fx:{money:-280,tec:2,mor:9},r:'You are player of the tournament. You bring home a fridge magnet for your mum.',also:s=>{s.hype=(s.hype||0)+7}},
 {t:'Say it clashes with something',h:'Protect them',fx:{men:3,mor:-7},r:'Your friend sends you a video from the beach pitch. You watch it four times.'}]},
{id:'m_rich',a:[8,14],w:9,when:s=>s.wealth==='rich',t:'"He only gets picked because of his dad"',x:'You heard it from the changing room. Your family does sponsor the kit.',o:[
 {t:'Ask your parents to stop sponsoring the team',h:'Stand on your own feet',fx:{men:3,fan:9,mor:2},r:'You are still first on the team sheet. Nobody says it again.'},
 {t:'Let your football answer',h:'Leave it',fx:{tec:2,fan:-5},r:'You score four. Someone still says it.'}]}];
const MP=[
{id:'p_rent',a:[16,20],w:26,when:s=>s.wealth==='poor'&&!s.own.includes('debt'),t:'Your mum rings at eleven at night',x:'She never rings that late. The rent is three months behind. She is not asking for money. She keeps saying she is not asking for money.',o:[
 {t:'Send her everything you have',h:'Down to your last few pounds',fx:{moneyPct:-.9,mor:12,men:2},r:'She sends back £40 "for your tea". You keep it in your phone case.'},
 {t:'Send what you can',h:'A third of it, and guilt',fx:{moneyPct:-.3,mor:-4},r:'It buys them two months. You lie awake doing sums.'},
 {t:'Ask your club for an advance',h:'£8k now. They will remember it at contract time',fx:{money:8000,mgr:-4,men:1,mor:4,later:['p_owe',2]},r:'The chief executive slides a form across the desk. It has clearly been photocopied many times.'}]},
{id:'p_debt',a:[17,99],w:55,rep:1,when:s=>s.money<0,t:'The card has been declined',x:'You are at a petrol station in your club tracksuit. There is a queue behind you, and one of them wants a photo.',o:[
 {t:'Get a money adviser and live on a budget',h:'Boring for a year',fx:{money:9000,mor:-5,men:4},r:'She cancels eleven subscriptions. You did not know you had nine of them.'},
 {t:'Do paid appearances every weekend',h:'Quick cash, tired legs',fx:{money:26e3,fit:-14,mgr:-7,fame:3},r:'You open two supermarkets and a carpet warehouse.'},
 {t:'Ask your agent for any move with a signing fee',h:'Go where the money is',fx:{fl:'tapped',mgr:-5,fan:-4},r:'He says there are always clubs. He does not say good clubs.'}]},
{id:'p_owe',e:1,t:'About that advance',x:'The club that lent you money has not forgotten. The chief executive has your form in a plastic folder.',o:[
 {t:'Pay it back in full',h:'£10k, with thanks',fx:{money:-10000,mgr:10,men:1},r:'He tears it up in front of you. You keep half.'},
 {t:'Offer to extend for less money instead',h:'Security for them, less for you',fx:{mgr:8,fan:5},r:'You sign. Your agent puts the phone down very gently.',also:s=>{s.years+=2;s.wage=Math.round(s.wage*.85)}}]},
{id:'p_bonus',a:[19,34],w:7,t:'Safe money or bet on yourself',x:'The club offers to swap a fifth of your wages for big appearance and win bonuses.',o:[
 {t:'Bet on yourself',h:'Pays well if you play',odds:s=>clamp(s.share,.1,.9),win:{r:'You play almost every week. The accountant looks unwell.',fx:{wk:16,mor:6}},lose:{r:'You barely play. The bonuses do not come.',fx:{wk:-9,mor:-6}}},
 {t:'Keep the guaranteed wage',h:'You know what it is like without it',fx:{men:1,mor:2},r:'It lands on the last Friday of the month. You still check, every time.'}]},
{id:'p_family',a:[20,34],w:7,when:s=>s.money>15e4,t:'Everyone is your cousin',x:'You have had nineteen messages this week from people who say they always believed in you. Four of them have attached bank details.',o:[
 {t:'Set up one fund and let your mum decide',h:'8% of your savings',fx:{moneyPct:-.08,mor:7,men:2},r:'Your mum turns out to be terrifying. The messages drop to two a week.'},
 {t:'Say yes to all of them',h:'A quarter of your savings',fx:{moneyPct:-.25,mor:5,fan:3},r:'You are very popular. You get invited to six christenings.'},
 {t:'Change your number',h:'Quiet',fx:{mor:-6},r:'It is peaceful. Your real cousin cannot get hold of you either.'}]}];
KEV.push(...MK);EV.push(...MP);for(const e of[...MK,...MP])EVM[e.id]=e;
