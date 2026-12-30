// No retirement age. You play until you are too far gone even for Sunday league standard.
const USELESS=43;
const eldest=s=>s.kidA?.length?s.age-s.kidA[0]:0;
const VET=[
{id:'v_sir',a:[36,99],w:9,t:'"Sir"',x:'A teammate half your age has just called you "sir". He was not joking.',o:[
 {t:'Take him for a coffee',h:'Pass something on',fx:{tr:'mentor',mor:6,men:1},r:'He asks what it was like before everybody had phones.'},
 {t:'Nutmeg him in training',h:'While you still can',odds:s=>s.tec/130,win:{r:'The whole squad loses its mind. You need ice for a week.',fx:{mor:14,fan:3,fit:-4}},lose:{r:'He takes it off you and says "Sorry, sir."',fx:{mor:-7}}}]},
{id:'v_school',a:[36,99],w:30,rep:1,when:s=>eldest(s)>=16&&eldest(s)<20,t:'Two names on the team sheet',x:s=>`Your eldest is ${eldest(s)} and in the squad. If you both get on, it will be parent and child on the same pitch.`,o:[
 {t:'Ask the manager to make it happen',h:'Once in a lifetime',fx:{mor:24,fame:12,fan:14},r:'Eleven minutes together. You pass to them every single time.',also:s=>{s.legacy+=12;s.log.push({a:s.age,t:'Played in the same team as your own child',c:'',big:1})}},
 {t:'Give up your place on the bench',h:'It is their turn',fx:{mor:14,men:3,mgr:8},r:'You watch from the stand with your hands over your eyes.'}]},
{id:'v_kidsteam',a:[33,99],w:13,rep:1,when:s=>s.kids>0,t:'Under-9s need a coach',x:'Your kid\'s team has nobody to run it on Saturday mornings. Twelve small faces are looking at you.',o:[
 {t:'Do it, before your own match',h:'Tiring, and the best part of the week',fx:{mor:14,men:2,fit:-7,fl:'kidcoach',tr:'mentor'},r:'You lose 7–0. They ask whether you have ever played football.'},
 {t:'You cannot. You have a game',h:'You are still a player',fx:{fit:4,mor:-5},r:'Somebody\'s dad does it. He is very loud.'}]},
{id:'v_stairs',a:[37,99],w:9,rep:1,t:'The stairs',x:'It takes you eleven minutes to get from the bed to the kettle on a Sunday now.',o:[
 {t:'Yoga, sleep, no more than one session a day',h:'Hold on a bit longer',fx:{fit:18,mor:-2},r:'You can touch your knees. Next year, your toes.'},
 {t:'Play through it like you always have',h:'It is only pain',fx:{mor:5,mgr:4,fit:-12,phy:-1},r:'You play. You go down the stairs on your backside.'}]},
{id:'v_record',a:[40,99],w:12,rep:1,t:'Oldest player in the league',x:'A television crew has come to film your breakfast. The opposing striker was born the year you made your debut.',o:[
 {t:'Enjoy the attention',h:'Not many people get here',fx:{fame:8,fan:9,mor:9},r:'It is porridge. They film it from four angles.',also:s=>{s.legacy+=4}},
 {t:'"Ask me after the match"',h:'You are here to play',odds:s=>s.men/160,win:{r:'You are the best player on the pitch. You sit in the bath for two hours.',fx:{fan:14,mor:12}},lose:{r:'You are substituted at half-time. They are very kind about it.',fx:{mor:-9}}}]},
{id:'v_word',a:[37,99],w:10,rep:1,when:s=>s.share<.35,t:'A quiet word',x:'The manager is younger than you. He shuts the door gently. "You know I have huge respect for you."',o:[
 {t:'"Then keep me. I will do anything"',h:'Bench, coaching, driving the bus',fx:{mgr:14,mor:-3,fl:'badges',men:1},r:'You are now a player, a coach and the holder of the minibus keys.'},
 {t:'"I will tell you when it is over"',h:'Pride',fx:{mor:7,mgr:-9},r:'He nods. He has heard about this from other managers.'}]}];
EV.push(...VET);for(const e of VET)EVM[e.id]=e;
