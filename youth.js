// Childhood, age 6 to 15. Path: 'acad' (academy) or 'sun' (Sunday league). Meters reuse mor (Fun), mgr (Coach), fan (Mates).
const KEV=[
{id:'k_first',a:[6,6],w:99,t:'Your first proper match',x:'Your shirt comes down to your knees. The ball is nearly as big as you are. A whistle blows and everybody runs.',o:[
 {t:'Chase the ball everywhere',h:'Pure energy',fx:{phy:2,mor:8,mgr:-2},r:'You run for forty minutes and touch it four times. Best day of your life.'},
 {t:'Dribble past everyone',h:'Pure cheek',fx:{tec:2,mor:6,fan:-3},r:'You beat five players and fall over the ball. The parents clap anyway.'},
 {t:'Stand still and work it out',h:'Unusual, for a six-year-old',fx:{men:3,mgr:6},r:'The ball rolls straight to you. The coach writes something down.'}]},
{id:'k_wall',a:[6,9],w:9,t:'The garage door',x:'Bang. Bang. Bang. Your neighbour has asked your mum whether it could stop at some point.',o:[
 {t:'Left foot only, every night',h:'Slow, dull, priceless',fx:{tec:3,pot:2,mor:-2},r:'By spring you do not have a weak foot any more.'},
 {t:'Go to the park with your mates',h:'Football should be fun',fx:{mor:8,fan:8,phy:1},r:'Jumpers for goalposts, next goal wins, home when it is dark.'}]},
{id:'k_sports',a:[7,11],w:7,t:'Another sport',x:'Your school wants you for athletics too. You are quick. Really quick.',o:[
 {t:'Do both',h:'Better athlete, less ball time',fx:{phy:4,pot:1,tec:-1,fit:-5},r:'You win the 100 metres in football boots.'},
 {t:'Just football',h:'One thing, properly',fx:{tec:2,mgr:4},r:'You tell them you are busy for the next thirty years.'}]},
{id:'k_dad',a:[7,12],w:7,t:'Shouting from the touchline',x:'Your dad has a lot of advice. He gives it all, at full volume, during the match.',o:[
 {t:'Ask him to stop',h:'A hard thing to say',fx:{men:3,mor:7},r:'He goes quiet, then nods. He brings oranges instead. It is much better.'},
 {t:'Try to do everything he says',h:'He means well',fx:{tec:1,mor:-9,men:1},r:'You play every match with two managers.'}]},
{id:'k_small',a:[8,12],w:7,t:'Smallest on the pitch',x:'Everyone else seems to have grown over the summer. You get knocked off the ball every time.',o:[
 {t:'Learn to move it before they arrive',h:'Brains over muscle',fx:{tec:3,men:2,mor:-3},r:'They cannot tackle what has already gone.'},
 {t:'Get stuck in anyway',h:'Bruises and respect',fx:{phy:3,fan:6,fit:-6},r:'You come home covered in mud and extremely proud.'}]},
{id:'k_bench',a:[8,14],w:6,t:'On the bench again',x:'You have been a substitute for three weeks. Your friend plays every minute.',o:[
 {t:'Ask the coach what to work on',h:'Grown-up for your age',fx:{mgr:10,men:2},r:'He is surprised. He gives you one thing to fix. You fix it.'},
 {t:'Sulk all the way home',h:'Honest, at least',fx:{mor:-7,mgr:-4},r:'Chips help a bit.'},
 {t:'Cheer the loudest',h:'Good for the team',fx:{fan:10,mor:3,mgr:3},r:'Your mate scores and runs straight to you.'}]},
{id:'k_goalhog',a:[7,12],w:7,not:['GK'],t:'Nine-nil',x:'You have scored six. A quiet kid on your team has never scored in his life. You are through on goal together.',o:[
 {t:'Pass it to him',h:'He will remember',fx:{fan:14,mgr:6,men:1,later:['quietkid',9]},r:'It goes in off his shin. He does not stop smiling for a week.'},
 {t:'Score a seventh',h:'You are a goalscorer',fx:{tec:1,mor:4,fan:-6},r:'Seven! It feels a bit less good than the sixth.'}]},
{id:'k_ref',a:[8,14],w:5,t:'It hit your hand',x:'The goal is given. Nobody saw. The other goalkeeper looks at you.',o:[
 {t:'Own up',h:'No goal. Clean conscience',fx:{men:2,mgr:4,fan:-3,fl:'khonest'},r:'The referee shakes your hand after the match, in front of everyone.'},
 {t:'Celebrate',h:'A win is a win',fx:{mor:3,men:-1},r:'You win 2–1. You do not tell your nan the whole story.'}]},
{id:'k_rival',a:[10,12],w:14,t:s=>`The kid called ${s.rival.n}`,x:s=>`He plays for the best team in the area and he is better than you today. Everyone can see it. His name is ${s.rival.n}.`,o:[
 {t:'Ask how he does that turn',h:'Swallow your pride',fx:{tec:3,mor:3,fl:'kr',later:['rivalpal',10]},r:'He shows you, slowly, twice. Then you show him yours.'},
 {t:'Swear you will beat him',h:'Write his name on your wall',fx:{men:3,phy:1,mor:-3,fl:'kr',later:['rivalwar',9]},r:'The piece of paper stays there for six years.'}]},
{id:'k_school',a:[11,14],w:8,t:'Homework or training',x:'Your teacher and your coach both think they come first.',o:[
 {t:'Keep up with both',h:'Tired but clever',fx:{men:3,fit:-10,fl:'studied',later:['degree',8]},r:'You do fractions in the back of the car.'},
 {t:'Football first',h:'You know what you want',fx:{tec:2,mgr:4},r:'Your report says "a pleasure to have in class, when present".'}]},
{id:'k_games',a:[11,15],w:7,t:'One more match',x:'It is midnight. Your mates are all online. You have a real match at nine.',o:[
 {t:'Log off',h:'They will moan',fx:{fit:7,mgr:5,fan:-5},r:'You are the only one awake at kick-off. You run the game.'},
 {t:'One more',h:'It is never one more',fx:{fan:9,mor:6,fit:-10,mgr:-5},r:'You win online and lose in real life.'}]},
{id:'k_grow',a:[12,14],w:9,t:'Growing pains',x:'Your knees hurt every morning. The physio says it is normal and to take it easy. There is a big tournament this weekend.',o:[
 {t:'Rest for a month',h:'Miss the tournament',fx:{pot:2,fit:16,mor:-7},r:'Watching is horrible. Your knees say thank you, years later.'},
 {t:'Play the tournament',h:'Everyone will be watching',fx:{fan:6,mgr:7,mor:4,pot:-2,fit:-14,later:['ankle',5]},r:'You are named in the team of the tournament. You go down the stairs backwards for a week.'}]},
{id:'k_boots',a:[9,13],w:6,t:'The expensive boots',x:'You want the ones off the television. Your mum goes quiet when she sees the price.',o:[
 {t:'"These old ones are fine"',h:'You notice things',fx:{men:3,mor:-2,fl:'mum'},r:'She notices too. She never forgets it.'},
 {t:'Do car washes until you can buy them',h:'Earn it',fx:{men:2,phy:1,fit:-4,mor:5},r:'Forty-one cars. You sleep with them on.'},
 {t:'Beg',h:'It might work',fx:{mor:5,tec:1},r:'You get them. You find out later that she worked extra shifts.'}]},
{id:'k_posn',a:[10,13],w:6,t:'Try somewhere new',x:'The coach wants everyone to play in every position this season. You will look terrible in some of them.',o:[
 {t:'Give it a real go',h:'Worse now, better later',fx:{men:3,pot:2,mor:-4},r:'You learn what the pass looks like from the other end.'},
 {t:'Stay where you are best',h:'Specialise early',fx:{tec:3,mgr:-3},r:'You are very, very good at one thing.'}]},
{id:'k_street',a:[9,14],w:7,p:'sun',t:'The cage',x:'The older boys play five-a-side in the cage by the flats. No referee. Winner stays on.',o:[
 {t:'Ask to play',h:'You will get battered and you will learn',fx:{tec:4,phy:1,fit:-7,pot:1},r:'They call you "the kid" for two years. Then they start picking you first.'},
 {t:'Watch through the fence',h:'Next year, maybe',fx:{men:2,fit:3},r:'You learn three tricks by watching and practise them alone.'}]},
{id:'k_mud',a:[7,13],w:8,p:'sun',t:'No manager, no nets',x:s=>`${s.boyName} have lost their coach. If nobody helps, the team folds before Sunday.`,o:[
 {t:'Get your family to take it on',h:'Keep the team alive',fx:{fan:14,mor:8,fl:'savedboy',men:1},r:'Your uncle has never coached anything. He is brilliant at it.'},
 {t:'Look for a bigger team',h:'Think about your future',fx:{tec:2,fan:-10,mgr:4},r:'Better pitches, better players. You do not know anyone\'s name.'}]},
{id:'k_dads',a:[13,15],w:9,p:'sun',t:'Playing with the men',x:'The adults are a player short. You are a teenager. The left-back facing you has a beard and a van.',o:[
 {t:'Play',h:'Grow up in ninety minutes',fx:{phy:4,men:2,fit:-8,fan:5},r:'He kicks you twice. The third time you are not there any more.'},
 {t:'Offer to run the line',h:'Stay in one piece',fx:{men:2,fit:3},r:'You give your own team offside. You get no lift home.'}]},
{id:'k_drill',a:[8,14],w:8,p:'acad',t:'Tuesday, Thursday, Saturday, Sunday',x:'The academy is every evening now. Your best friend\'s birthday party is on Saturday.',o:[
 {t:'Go to training',h:'They keep a register',fx:{tec:3,mgr:8,mor:-8,fan:-4},r:'You are the best passer in the group. You see the photos later.'},
 {t:'Go to the party',h:'You are only a kid once',fx:{mor:12,fan:10,mgr:-9},r:'Laser tag. No regrets until Tuesday.'}]},
{id:'k_analysis',a:[11,15],w:8,p:'acad',t:'You, in numbers',x:'The academy gives every player a tablet with their stats and their ranking. You are fourteenth out of eighteen.',o:[
 {t:'Study what the top three do',h:'Use it',fx:{men:4,mgr:5,mor:-4},r:'You are sixth by Easter.'},
 {t:'Never open it again',h:'You play better without it',fx:{mor:7,tec:2},r:'You are sixth by Easter. You do not know that.'}]},
{id:'k_move',a:[13,15],w:8,p:'acad',t:'Living away from home',x:'The club offers you a room with a host family next to the training ground. It is two hours from your own bed.',o:[
 {t:'Move in',h:'Better coaching, homesick',fx:{tec:3,men:3,mor:-13,mgr:6,pot:1},r:'The food is odd and the pitches are perfect. You ring home every night.'},
 {t:'Stay at home and travel',h:'Four hours in the car',fx:{mor:7,fit:-9},r:'Your dad drives 40,000 miles for you. He says he likes the radio.'}]},
{id:'k_release',a:[9,15],w:7,p:'acad',t:'They let your friend go',x:'He is crying in the changing room. Nobody knows what to say.',o:[
 {t:'Sit with him',h:'Miss the start of training',fx:{men:3,fan:12,mgr:-3,later:['quietkid',8]},r:'You do not say anything clever. You just stay.'},
 {t:'Go out and train',h:'It could be you next',fx:{tec:2,mor:-7,mgr:3},r:'You train like someone is chasing you.'}]},
{id:'k_quit',a:[9,15],w:60,when:s=>s.mor<30,t:'You do not want to go today',x:'Your bag is by the door. You are sitting on the stairs. It has not been fun for a long time.',o:[
 {t:'Take three months off',h:'Fall in love with it again',fx:{mor:34,tec:-2,mgr:-8,fit:14},r:'One evening you pick up a ball without thinking. There it is.'},
 {t:'Pick up the bag',h:'Keep going',fx:{men:3,mor:-6,mgr:4},r:'You go. You always go.'}]}];
const KMOM={
kcup:[['It is raining sideways. The pitch is mostly mud. The ball drops to you with a minute left.',[['Hit it as hard as you can','Close your eyes and hope','phy',.02,1],['Dribble round the last one','You have practised this','tec',.08,2],['Look up first','Someone might be free','men',-.05,0]]],
 ['It has gone to penalties. Your team-mates have all looked at their boots. You are next.',[['Same corner as in the garden','Trust it','tec',0,1],['Blast it','Right down the middle','phy',.04,1],['Look at the keeper and wait','Ice cold','men',.08,2]]]],
trial:[['Forty kids. One place. Numbered bibs. A man with a clipboard has not looked up yet.',[['Do something nobody else would try','He will look up for that','tec',.08,2],['Win every tackle, every run','Outwork them all','phy',.02,1],['Make everybody around you better','Good scouts notice','men',0,1]]]],
review:[['You sit outside the office with your mum. Through the glass you can see them talking about you. There is one last game first.',[['Play your natural game','Show them who you are','tec',0,1],['Run until you drop','They cannot fault effort','phy',0,1],['Do exactly what they asked','Tick every box','men',-.02,0]]]]};
EV.push(
{id:'quietkid',e:1,t:'Someone from way back',x:'A man waits for you after the match. It takes you a second. He is the kid you were kind to, all those years ago. He is a sports surgeon now.',o:[
 {t:'Ask him to look at your knee',h:'Friends in useful places',fx:{fit:22,mor:8,un:'glass',fl:'fixed'},r:'He finds something three club doctors missed. He will not take any money.'},
 {t:'Just go for dinner',h:'Catch up properly',fx:{mor:18,men:2},r:'You talk about the goal that went in off his shin for two hours.'}]},
{id:'released',e:1,t:'The club that let you go',x:s=>`${s.relBy||'The academy that released you'} are in town. The man who told you "not this time" is sitting in the directors' box.`,o:[
 {t:'Play the game of your life',h:'You have waited years',odds:s=>.35+s.ovr/280,win:{r:'You win it, and you look up at the box once. Only once.',fx:{mor:18,fan:10,fame:8,tr:'clutch'}},lose:{r:'You try too hard. He does not even look up.',fx:{mor:-10,men:1}}},
 {t:'Shake his hand and thank him',h:'It made you',fx:{men:4,mor:8,tr:'pro'},r:'"We got that one wrong," he says. It is all you needed.'}]});
for(const e of [...KEV,...EV])EVM[e.id]=e;
const kexp=a=>13+(a-6)*3.5;
function newKid(o){
 const s=newCareer(o);s.kid=1;s.age=6;s.year=2026;s.pot=newPot(0);s.kG=0;s.kM=0;s.path='';
 const bg={street:[2,0,0,0],academy:[0,0,2,0],late:[-1,-1,-1,5],strong:[0,2,0,0]}[o.bg]||[0,0,0,0];s.pot=clamp(s.pot+bg[3]*.8,75,99);
 s.tec=13+bg[0]+rnd(-1,1);s.phy=13+bg[1]+rnd(-1,1);s.men=12+bg[2]+rnd(-1,1);s.peak=0;sync(s);s.fit=85;s.mor=80;s.mgr=50;s.fan=50;s.fame=0;setHome(s,o.home);s.log=[];
 const[el,mid,small]=s.view.offers.map(x=>x.c);s.ac=[el,mid,small];
 s.view={k:'home',start:1,kid:1,pick:{},o:[
  {p:'acad',c:el,t:`${clubName(s,el)} academy`,h:'The best coaching in the country. Four sessions a week, and they let most kids go',tag:'Elite academy'},
  {p:'acad',c:R()<.5?mid:small,t:'',h:'Good coaching, a friendlier place, less pressure',tag:'Local academy'},
  {p:'sun',c:s.boy,t:s.boyName,h:'Mud, mates and half-time oranges. Nobody can release you. Nobody is watching either',tag:'Sunday league'}]};
 s.view.o[1].t=`${clubName(s,s.view.o[1].c)} academy`;s.view.ev=fix(s,drawKid(s,1));return s}
function kJoin(s,p,c){s.path=p;s.club=c;s.mgr=50;if(p==='acad'){s.fan=45;s.fl.wasac=1}else{s.fan=65;s.mor=clamp(s.mor+8,0,100)}}
function kMile(s){
 const good=(s.sq||0)>=1.12||s.boot;let k=null;
 if(s.path==='acad'&&good){s.boot=0;if(R()<.55)k='kcup';else return kYear(s)}else if(s.path==='acad'&&[8,11,13,15].includes(s.age))k='review';else if(s.path==='sun'&&[9,11,13,15].includes(s.age))k='trial';else if([10,12,14].includes(s.age))k='kcup';
 if(!k)return kYear(s);
 const m={k,kid:1,t:{review:'Kept on, or let go',trial:s.age>=15?'Last chance trial':'A scout has rung your house',kcup:'The county cup final'}[k]};
 if(k==='trial')m.c=s.ac[s.age>=13?ri(1,2):ri(0,2)];if(k==='trial')m.t=`Trial at ${clubName(s,m.c)}`;
 s.view={k:'mom',m,g:k,i:ri(0,KMOM[k].length-1)}}
function kSettle(s,m,ok){
 if(m.k==='kcup'){if(ok){s.fan=clamp(s.fan+8,0,100);s.kcups=(s.kcups||0)+1;s.kwin=1;s.legacy+=2;return'You win the county cup. The trophy is plastic and it is the most beautiful thing you have ever seen.'}return'You lose the county cup final. Somebody\'s dad buys everyone an ice cream.'}
 if(m.k==='trial'){if(ok){if(s.age<15)kJoin(s,'acad',m.c);else s.fl.trial=m.c+1;s.pot=clamp(s.pot+1,75,99);return s.age<15?`They want you. You are a ${clubName(s,m.c)} academy player.`:`${clubName(s,m.c)} want to sign you when you turn 16.`}return'"We will be in touch." They are not in touch.'}
 const good=ok||(s.sq||0)>=.95||s.mgr>70;if(!ok&&good)return`It was a bad day at the wrong time, but your season speaks for you. ${clubName(s,s.club)} are keeping you on.`;if(good)return`${clubName(s,s.club)} are keeping you on.`;
 s.relBy=clubName(s,s.club);s.echo.push({id:'released',y:ri(4,8),a:s.age,why:`${s.relBy} released you`});kJoin(s,'sun',s.boy);s.mor=clamp(s.mor-14,5,100);s.men+=3;return`"Not this time, son." ${s.relBy} let you go. ${s.boyName} have a shirt waiting for you.`}
function kYear(s){
 s.ky=s.ky||{tec:13,phy:13,men:12};const pre=s.ky,ac=s.path==='acad',o0=s.ovr,ksh=kShare(s,s.path,s.club,s.kprom===s.age),gp=Math.max(4,Math.round(26*ksh+ri(-2,2))),P=POS[s.pos],q=clamp(1+(s.ovr-kexp(s.age)-(ac?2:0))/9,.4,2.6);
 const g=s.pos==='GK'?0:Math.round(gp*P.g*1.9*q*rnd(.8,1.2)*(ac?.75:1.2));const a=Math.round(gp*P.a*1.7*q*rnd(.75,1.25));s.kG+=g;s.kA=(s.kA||0)+a;s.kM+=gp;
 const m=(.85+s.mor/400)*kGrow(s,s.path,s.club,s.kprom===s.age),w=POS[s.pos].w,b=ac?[3.4,2.8,3]:[2.9,3.3,2.7];
 s.tec+=b[0]*m*(w[0]+.65);s.phy+=b[1]*m*(w[1]+.65);s.men+=b[2]*m*(w[2]+.65);
 s.fit=clamp(s.fit+(75-s.fit)*.4,10,100);s.mor=clamp(s.mor+(70-s.mor)*.25+(ac?-3:3),5,100);s.mgr=clamp(s.mgr+(55-s.mgr)*.15,5,100);
 s.kh=(s.kh||[]);s.kh.push({age:s.age,c:s.club,m:gp,g,p:s.path});sync(s);s.pot=Math.max(s.pot,s.ovr);s.ky={tec:s.tec,phy:s.phy,men:s.men,ab:{...s.ab},pot:s.pot};
 const sq=s.pos==='GK'||s.pos==='DEF'?q*.92:starQ(s,g,a,gp);s.sq=s.sq==null?sq:s.sq*.45+sq*.55;kidMoney(s);if(movePot(s,clamp((sq-1.02)*2.1,-.7,1.7))>=2)news(s,`The coaches have changed their minds about how good you could be. Potential is now ${Math.round(s.pot)}.`,true,'May');s.ky.pot=s.pot;const won=kHype(s,o0-kexp(s.age),sq),age=s.age;s.age++;s.year++;s.view={k:'ksum',age,gp,g,as:a,o0,o1:s.ovr,ac,c:s.club,won,pre,sq,kd:s.kd,hy:HYPE.find(h=>s.hype>=h[0])?.[1]||''}}
function kFinish(s){
 s.kid=0;const d=clamp(s.ovr,wk(s)?56:42,wk(s)?61:54)-s.ovr;s.tec+=d;s.phy+=d;s.men+=d;sync(s);s.pot=clamp(s.pot,75,99);s.peak=s.ovr;
 const[el,mid,small]=s.ac,c=new Set();if(s.path==='acad')c.add(s.club);if(s.fl.trial)c.add(s.fl.trial-1);
 if(s.ovr>=51||s.hype>=45)c.add(el);if(s.ovr>=47)c.add(mid);c.add(small);c.add(s.boy);
 s.money=Math.round(Math.max(0,s.money)*.3)+250;s.own=s.own.filter(k=>!KSHOP[k]);s.told=[];s.fame=wk(s)?48:clamp((s.ovr-46)*1.2+(s.hype||0)*.12,0,22);s.fit=85;s.home0=s.path;s.club=s.boy;
 if(s.fl.khonest)s.legacy+=3;s.view={k:'home',first:1,wonder:wk(s)?1:0,offers:wk(s)?[...deluxe(s,3),mkOffer(s,s.boy,1)]:(c.size>4?[...c].filter((_,i)=>i!==2):[...c]).map(i=>mkOffer(s,i,i===s.boy?1:2))}}
