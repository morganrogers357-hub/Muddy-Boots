// Practical decisions that build the player. at:{P,S,A,D,F,H} raises one visible stat by that amount for good.
// P pace, S shooting, A passing, D dribbling, F defending, H physical. Goalkeepers: P diving, S handling, A kicking, D reflexes, F command, H positioning.
const UK={P:'phy',H:'phy',S:'tec',A:'tec',D:'tec',F:'men'};
const atVal=(s,k,v)=>{if(v<0)return v;const b=(s.ab||{})[k]||0,c=attrs(s)[SI[k]][1];return Math.max(c>=96?0:1,Math.round(v*clamp(1-b/18,.35,1)*clamp((104-c)/24,.25,1)))};
function applyAt(s,at,w0=.35){const ch=[];s.ab=s.ab||{};for(const k in at){const v=atVal(s,k,at[k]);if(!v)continue;const i=SI[k],a=attrs(s)[i][1],u=UK[k];s[u]=clamp(s[u]+v*w0,5,99);const w=attrs(s)[i][1];s.ab[k]=(s.ab[k]||0)+v-(w-a);ch.push(['at',k,v])}sync(s);return ch}
const D3=(id,a,t,x,o,ex={})=>({id,a,w:1,t,x,core:3,o:o.map(([t,fx,r,h=''])=>({t,h,fx,r})),not:['GK'],...ex});
const GKO={not:null,only:['GK']},ANY={not:null};
const KDEV=[
D3('d_bday',[6,9],'What do you want for your birthday?','Your parents are asking. There is a budget, and it is one present.',[
 ['A goal for the garden',{at:{S:3}},'The fence has forty dents by August.'],['Cones and a good ball',{at:{D:3}},'You dribble round the dog. The dog learns to defend.'],['Proper running shoes',{at:{P:3}},'Nobody can catch you at playtime any more.']]),
D3('d_club',[7,12],'One after-school club','Your parents will pay for one club this year. The letter is on the fridge.',[
 ['Athletics',{at:{P:4},fit:4},'A real coach fixes the way you run.'],['Judo',{at:{H:4}},'You learn to fall over, and to make other people fall over.'],['Chess',{men:5},'You start seeing three passes ahead.']]),
D3('d_weights',[13,15],'Your parents offer to buy you weights','You keep getting pushed off the ball. They have measured the garage.',[
 ['Light weights and lessons on how to use them',{at:{H:5,P:-1}},'By spring you are the one doing the pushing.'],['Resistance bands and a skipping rope',{at:{P:2,H:2}},'Quick feet, strong legs, one broken lampshade.'],['Ask for a finishing coach instead',{at:{S:4}},'You hit the corner so often it stops being exciting.']]),
D3('d_strong',[8,12],'Getting stronger','You are a bit light in the tackle. Your parents will help with one thing.',[
 ['A pull-up bar on your bedroom door',{at:{H:4}},'You can do nine. Your dad can do none.'],['Swimming lessons',{at:{H:2},fit:12},'You never seem to get tired in the second half.'],['A trampoline',{at:{P:2},mor:9},'You win every header, and lose every shoe.']]),
D3('d_foot',[8,14],'The weak foot','Your coach says your weaker foot is only for standing on. He gives you a choice of homework.',[
 ['Shooting with it, fifty a day',{at:{S:4},mor:-3},'Goalkeepers have no idea which way to go now.'],['Passing with it, against the wall',{at:{A:4},mor:-3},'You can switch play with either foot.'],['Leave it. Make the good foot great',{at:{D:3},mor:3},'One foot, and it is a magic wand.']]),
D3('d_boots',[7,15],'New boots','Your old ones have a hole in them. The shop has three pairs in your size.',[
 ['The light ones',{at:{P:3}},'They weigh nothing. You feel like you do not either.'],['The ones with grip on top',{at:{D:2,A:2}},'The ball sticks to you.'],['The heavy leather ones',{at:{S:3,H:1}},'You hit it like a grown-up.']]),
D3('d_coach',[8,15],'A coach for one hour a week','Your parents have saved up for private sessions. What do you want to work on?',[
 ['Shooting',{at:{S:4},money:-60},'He makes you hit the same corner two hundred times.'],['Passing and vision',{at:{A:4},money:-60},'You start looking before the ball arrives.'],['Tackling and positioning',{at:{F:5},money:-60},'You steal the ball without touching anyone.']]),
D3('d_hols',[7,14],'Six weeks of summer','No school. How do you spend it?',[
 ['Football camp',{at:{D:2,A:2},money:-90},'Six hours a day. You sleep in your shin pads.'],['The park, every day, with the big kids',{at:{H:2,D:2},fit:-5},'You get kicked. You get better.'],['A proper rest with the family',{fit:16,mor:14,pot:1},'You come back brown, taller and desperate to play.']]),
D3('d_tv',[6,12],'Who do you copy?','You are allowed to stay up for one big match a week. You always watch the same sort of player.',[
 ['The fastest one',{at:{P:3}},'You practise the start he does, off the kerb.'],['The one who passes',{at:{A:3},men:1},'You try it at school. Nobody is ready for the ball.'],['The one who never loses a tackle',{at:{F:4}},'You slide on the kitchen floor until you are told to stop.']]),
D3('d_bed',[9,15],'Bedtime','Your parents let you choose your own bedtime this year. It is a test.',[
 ['Nine o\'clock, every night',{fit:14,pot:1,fan:-3},'You wake up before the alarm. You grow like a weed.'],['Ten, after half an hour of keepy-uppies',{at:{D:3}},'Your record is 611. The ceiling has a mark on it.'],['Eleven, watching old matches',{men:4,fit:-6},'You know every final since 1970.']]),
D3('d_pe',[11,15],'A place in the school team','Three teachers want you. You only have one lunchtime free.',[
 ['Sprint team',{at:{P:4}},'You run the last leg. Nobody else wants to.'],['Rugby',{at:{H:4},fit:-4},'Nothing on a football pitch scares you now.'],['Basketball',{at:{H:2,P:2}},'You jump higher than kids a head taller.']]),
D3('d_rel',[9,15],'Help from the family','Everybody wants to help. You have time for one of them.',[
 ['Your uncle, who played centre-half',{at:{F:4,H:1}},'He teaches you things that are nearly legal.'],['Your cousin, who does tricks online',{at:{D:4}},'You learn one move properly. It is all you need.'],['Your nan, who takes you running at six',{at:{P:2},fit:12},'She is seventy-one, and she does not wait.']]),
D3('d_kg1',[6,15],'Goalkeeper presents','You have asked for something to help you in goal. There is a budget.',[
 ['A mattress to dive on',{at:{P:4}},'You dive on it from the shed. You are told off, twice.'],['Gloves that fit',{at:{S:4}},'It sticks now. It really sticks.'],['A rebound net',{at:{D:4}},'It fires the ball back faster than your dad can.']],GKO),
D3('d_kg2',[8,15],'A keeper coach, one hour a week','Your parents have saved up. What do you work on?',[
 ['Crosses and shouting',{at:{F:4},money:-60},'You can be heard from the car park.'],['Angles',{at:{H:4},money:-60},'You barely dive any more. The ball just hits you.'],['Reactions',{at:{D:4},money:-60},'He throws tennis balls at you from behind a curtain.']],GKO),
D3('d_kg3',[8,15],'Your parents offer to help you train at home','One thing for the garden, or the garage.',[
 ['A box to jump on',{at:{P:3},fit:4},'You reach the bar for the first time and hang there for the photo.'],['Fifty goal kicks a day in the park',{at:{A:5}},'You can reach the other box by spring.'],['A wall and a bag of tennis balls',{at:{D:3,S:1}},'Your hands get there before you have thought about it.']],GKO),
D3('d_kg4',[7,15],'Another sport for the winter','It will help you in goal, your coach says. You pick.',[
 ['Handball',{at:{S:2,D:2}},'You are hit in the face weekly. You stop blinking.'],['Volleyball',{at:{P:3,F:1}},'You time every jump now.'],['Chess',{men:5},'You know where he is going to put it.']],GKO)];
const PDEV=[
D3('d_pre',[16,29],'What do you work on this summer?','Pre-season is six weeks away. You have time to fix one thing properly.',[
 ['Finishing, a hundred shots a day',{at:{S:3}},'You stop thinking about it. It just goes in.'],['Sprint mechanics',{at:{P:3}},'You win every race over ten yards.'],['Strength in the gym',{at:{H:4}},'Defenders bounce off and look surprised.']]),
D3('d_mgr',[17,33],'The manager wants one thing from you','"Fix this and you start for me." He lets you choose which.',[
 ['Track back and tackle',{at:{F:4},mgr:9},'He shows your tackle to the whole squad.'],['Find the killer pass',{at:{A:3},mgr:6},'The strikers start making runs for you.'],['Beat your man more often',{at:{D:3},mgr:4,fan:4},'Full-backs begin asking to swap sides.']]),
D3('d_spec',[18,32],'Hire a specialist','You can bring in one private coach for the year. They are not cheap.',[
 ['A sprint coach',{at:{P:4},wk:-5},'He used to coach Olympians. You used to run with your fists clenched.'],['A finishing coach',{at:{S:4},wk:-5},'He scored two hundred goals and explains every one of them.'],['A strength and injury coach',{at:{H:3},fit:16,wk:-5},'You have not missed a session since.']]),
D3('d_boot2',[17,34],'New boots for the season','Your sponsor has made three versions for you. You can wear one.',[
 ['Built for speed',{at:{P:2},fame:2},'Half a yard, every time.'],['Built for control',{at:{D:2,A:1}},'Your first touch is suddenly somebody else\'s.'],['Built for power',{at:{S:3}},'The goalkeeper\'s gloves smell of burning.']]),
D3('d_camp',[18,31],'Where do you train this summer?','You have four free weeks and three invitations.',[
 ['Altitude camp in the mountains',{fit:20,at:{H:2},mor:-4},'You could run all day. In October, you do.'],['Beach football in Brazil',{at:{D:3},mor:8},'You come back with new tricks and sand in everything.'],['Training with a retired playmaker',{at:{A:3},men:2},'He is sixty and never loses the ball.']]),
D3('d_vid',[18,35],'Study time','The analysts will give you one afternoon a week. What do you study?',[
 ['Goalkeepers you will face',{at:{S:3}},'You know which way he goes before he does.'],['When and where to press',{at:{F:4},mgr:4},'You win the ball five yards higher up.'],['The whole game, from above',{men:4},'It slows down for you.']]),
D3('d_weak2',[17,28],'The weaker foot, again','You have hidden it this long. An hour a day would sort it out.',[
 ['Shoot with it',{at:{S:3},mor:-2},'Two of your next five goals come off it.'],['Cross and pass with it',{at:{A:3},mor:-2},'You can go either way now.'],['Hide it better',{at:{D:3}},'You have four new ways of getting back on to your good side.']]),
D3('d_gym',[18,30],'Your body, your plan','The fitness staff will build a programme around one goal.',[
 ['More power',{at:{H:4,P:-1},xw:1},'You hold off two at once.'],['More speed',{at:{P:3},xw:-1},'You are lighter, sharper and first to everything.'],['Fewer injuries',{fit:22,tr:'iron'},'Boring exercises, twice a day. You stop breaking.']]),
D3('d_part',[18,33],'Stay behind after training','One teammate will work with you every day this season. Who do you ask?',[
 ['The captain, a centre-half',{at:{F:3,H:2}},'He kicks you for a year. You say thank you.'],['The free-kick taker',{at:{S:2},tr:'setp'},'You take them now.'],['The quickest player at the club',{at:{P:3}},'You lose every race until March. Then you win one.']]),
D3('d_old1',[30,99],'Staying in the team','You cannot do everything you used to. Where do you put the work in?',[
 ['Protect your pace',{at:{P:4},fit:-5},'You hold on to it for another year.'],['Pass your way through games',{at:{A:4}},'The ball does the running.'],['Read it better than anyone',{men:4,at:{F:2}},'You are always already there.']]),
D3('d_old2',[31,99],'The recovery plan','The physio has three ideas. Your knees have opinions.',[
 ['Yoga and swimming',{fit:22},'You touch your toes. There is applause.'],['Train three days a week, not five',{fit:16,mor:7,mgr:-4},'You are fresh on Saturdays. You had forgotten what that felt like.'],['Keep lifting',{at:{H:4},fit:-4},'You are still the strongest there. You make a noise getting up.']]),
D3('d_old3',[32,99],'A new trick','Everybody knows your moves by now. You have one summer to add something.',[
 ['Shooting from distance',{at:{S:4}},'If you cannot get there, hit it from here.'],['The early cross',{at:{A:4}},'No need to beat him if you never have to.'],['Using your body',{at:{H:3,F:1}},'He is faster. He is also behind you.']]),
D3('d_pg1',[16,99],'What do you work on in goal?','The goalkeeping coach has the summer free, and so do you.',[
 ['Shot-stopping',{at:{D:3,P:1}},'You make one save a month that nobody can explain.'],['Coming for crosses',{at:{F:4}},'Your box. Everybody knows it.'],['Kicking',{at:{A:4}},'You make an assist. You celebrate far too much.']],GKO),
D3('d_pg2',[17,99],'Hire a specialist','One private coach for the year.',[
 ['A reflex coach',{at:{D:4},wk:-5},'He uses strobe lights and a tennis machine.'],['A handling coach',{at:{S:4},wk:-5},'Nothing bounces off you any more.'],['A former number one',{at:{H:4},wk:-5},'"Stand here," he says. He is right.']],GKO),
D3('d_pg3',[17,99],'Your body, your plan','The fitness staff will build a programme around one goal.',[
 ['Spring in your legs',{at:{P:4}},'You touch things you used to watch.'],['Fewer injuries',{fit:22,tr:'iron'},'Your shoulders stop clicking.'],['A calm head',{men:4,at:{F:1}},'Penalties feel like a chat.']],GKO),
D3('d_pg4',[18,99],'Study time','One afternoon a week with the analysts.',[
 ['Every penalty taker in the league',{men:3,at:{P:2}},'You save three. You knew about all three.'],['Your own positioning',{at:{H:4}},'You move one step to the left. It changes everything.'],['Starting attacks quickly',{at:{A:3},mgr:5},'You are the first pass now.']],GKO)];
for(const e of[...KDEV,...PDEV])EVM[e.id]=e;
function drawDev(s){s.dev=s.dev||{};const L=(s.kid?KDEV:PDEV).filter(e=>s.age>=e.a[0]&&s.age<=e.a[1]&&(!e.only||e.only.includes(s.pos))&&(!e.not||!e.not.includes(s.pos)));if(!L.length)return[];
 const last=e=>s.dev[e.id]??-99,min=Math.min(...L.map(last)),fresh=L.filter(e=>last(e)<0),e=pick(fresh.length?fresh:L.filter(e=>last(e)<=min+1));s.dev[e.id]=s.age;return[{k:'ev',id:e.id}]}
// exact gains, shown on every option
const NMS=s=>({tec:'Skill',phy:'Body',men:'Mind',pot:'Potential',fit:'Fitness',mor:s.kid?'Fun':'Morale',mgr:s.kid?'Coach':'Manager',fan:s.kid?'Mates':'Fans',fame:'Fame'});
function gains(s,f){const N=NMS(s),A=attrs(s),r=[];for(const k in f.at||{}){const v=atVal(s,k,f.at[k]);if(v)r.push([v,A[SI[k]][0],200+Math.abs(v)])}
 for(const k in N)if(f[k]&&!(s.kid&&k==='fame')){const e=effVal(s,k,f[k]),v=Math.round(e)||Math.sign(e);r.push([v,N[k],(k==='pot'||k.length===3&&['tec','phy','men'].includes(k)?100:0)+Math.abs(v)])}return r.sort((a,b)=>b[2]-a[2])}
const gtxt=g=>`${g[0]>0?'+':'−'}${Math.abs(g[0])} ${g[1]}`;
function tags(s,o){const out=[],p=pOf(s,o),W=o.win?.fx||o.fx||{},X=o.lose?.fx||{},g=gains(s,W),up=g.filter(x=>x[0]>0),dn=g.filter(x=>x[0]<0);
 const m=(W.money||0)+(W.moneyPct||0)*Math.max(0,s.money)+(W.wk||0)*s.wage,cash=Math.abs(m)>=5?[m>0?'up':'dn',`${m>0?'+':'−'}${money(Math.abs(+m.toPrecision(2)))}`]:null;
 if(p!=null){out.push([p>=.6?'up':p>=.4?'mid':'dn',`${Math.round(p*100)}% chance${o.stat?`, ${statName(s,o.stat)} ${Math.round(statVal(s,o.stat))}`:''}`]);const w=[...(W.tr?[TRAITS[W.tr][0]]:[]),...(cash?[cash[1]]:[]),...up.map(gtxt)].slice(0,2);if(w.length)out.push(['up','Win: '+w.join(', ')]);const l=gains(s,X).filter(x=>x[0]<0).slice(0,1).map(gtxt);if(X.inj)l.unshift('injury');if(l.length)out.push(['dn','Lose: '+l.slice(0,1).join('')]);return out}
 if(W.tr)out.push([['hothead','glass','shady','party','merc','haunted'].includes(W.tr)?'dn':'up',TRAITS[W.tr][0]]);up.slice(0,W.tr?1:2).forEach(x=>out.push(['up',gtxt(x)]));if(cash)out.push(cash);dn.slice(0,1).forEach(x=>out.push(['dn',gtxt(x)]));
 if(W.inj)out.push(['dn',(w=>`Out ${w} week${w>1?'s':''}`)(Math.max(1,Math.round(W.inj*42)))]);if(W.later)out.push(['mid','May come back']);return out.slice(0,4)}
