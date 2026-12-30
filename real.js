// True-to-life scenarios. ls(s) is last season's summary, if there is one.
const ls=s=>s.last||{},tierOf=s=>leagueOf(s).tier;
const INJ=[['Hamstring strain',5,30],['Ankle ligaments',8,20],['Groin strain',4,16],['Calf tear',5,12],['Broken metatarsal',10,8],['Knee ligament sprain',11,8],['Torn cartilage',16,4],['Ruptured cruciate ligament',38,3]];
const REAL=[
{id:'r_scholar',a:[16,16],w:22,t:'Boots, bibs and buckets',x:'You are a first-year now. That means pumping up balls, cleaning the senior dressing room and being shouted at by a captain twice your age.',o:[
 {t:'Do every job properly',h:'The staff watch this more than you think',fx:{mgr:9,men:2,mor:-3},r:'The kit man puts in a word with the first-team coach.'},
 {t:'Do the minimum and get to the gym',h:'You are here to play',fx:{phy:2,tec:1,mgr:-6},r:'You are stronger by October. You are also on toilets until Christmas.'}]},
{id:'r_debut',a:[16,19],w:26,when:s=>!s.fl.debut&&s.share>.1,t:'Get your tracksuit off',x:s=>`Seventy-eight minutes. ${cn(s)} are one down. The assistant is pointing at you. Your first-team debut is about to happen.`,o:[
 {t:'Keep it simple, find your feet',h:'Do nothing wrong',fx:{mgr:6,men:2,mor:7,fl:'debut'},r:'Nine touches, eight passes, one bruise. Your mum has filmed the wrong end.'},
 {t:'Try to change the game',h:'One chance to be noticed',odds:s=>.22+s.tec/260,win:{r:'You beat a man, win a corner, and they score from it. The crowd asks who you are.',fx:{fan:12,fame:4,mor:12,mgr:5,fl:'debut'}},lose:{r:'You lose it twice in dangerous places. "Learn from it," says the manager. He means it.',fx:{mor:-6,mgr:-4,men:2,fl:'debut'}}}]},
{id:'r_pro',a:[18,18],w:24,when:s=>s.years<=1,t:'The contract meeting',x:s=>`Eleven scholars, four contracts. ${cn(s)} call you in one at a time. They are undecided about you.`,o:[
 {t:'Ask for six more months to prove it',h:'Back your progress',odds:s=>clamp(.62+(s.ovr-clubStr(s,s.club))/35+(s.mgr-50)/150,.12,.92),win:{r:'They extend you. Seven of the others pack their bags.',fx:{mor:10,mgr:8,men:2}},lose:{r:'It is a polite no. You will have to look elsewhere in the summer.',fx:{mor:-14,men:3,fl:'shown'}}},
 {t:'Offer to go on trial elsewhere now',h:'Get ahead of it',fx:{fl:'tapped',mor:-4,mgr:-4,men:1},r:'Three clubs, three train tickets, three borrowed training tops.'}]},
{id:'r_chance',a:[17,24],w:13,when:s=>s.share<.55,t:'Somebody else\'s bad luck',x:'The first choice in your position has done his hamstring in the warm-up. You are starting in forty minutes.',o:[
 {t:'Play your normal game',h:'Do the basics well',odds:s=>.4+s.men/220,win:{r:'Solid. You keep the shirt for the next five games.',fx:{mgr:14,mor:9,fan:4}},lose:{r:'Nerves. You are taken off on the hour.',fx:{mgr:-5,mor:-7,men:1}}},
 {t:'Go all out to take his place',h:'Bigger swing either way',odds:s=>.2+s.ovr/230,win:{r:'You are the best player on the pitch. He is fit again by November and cannot get back in.',fx:{mgr:22,fan:10,mor:12,fame:3}},lose:{r:'You run around like a dog in a park. The manager signs a loan player on Monday.',fx:{mgr:-12,mor:-9}}}]},
{id:'r_drought',a:[18,35],w:9,rep:1,only:['ST','WNG'],t:'Eleven games without a goal',x:'You have hit the post four times. The commentator has started counting out loud.',o:[
 {t:'Stay after training and finish, finish, finish',h:'Work your way out',fx:{tec:1,fit:-7,mor:3,men:1},r:'It goes in off your backside in the end. They all count.'},
 {t:'Ask to be rested for a week',h:'Clear your head',fx:{mor:9,fit:8,mgr:-4,inj:.03},r:'You take the dog to the beach. You score on your return.'},
 {t:'Snatch at everything',h:'It has to end some time',odds:()=>.4,win:{r:'It ends with two in one afternoon.',fx:{mor:12,fan:5,g:2}},lose:{r:'Fourteen games now.',fx:{mor:-12,fan:-7}}}]},
{id:'r_error',a:[18,35],w:9,rep:1,only:['GK','DEF'],t:'Your mistake, their goal',x:'A short back-pass. A striker reads it. It is on a loop on every screen in the country by teatime.',o:[
 {t:'Front up to the cameras',h:'Own it in public',fx:{men:3,fan:5,mor:-4},r:'"That was my fault." It is the shortest interview of the season and the best.'},
 {t:'Demand the ball again next week',h:'Get straight back on the horse',odds:s=>.35+s.men/200,win:{r:'A clean sheet. Everyone moves on, including you.',fx:{mor:9,mgr:7}},lose:{r:'You hesitate again. You are on the bench for a month.',fx:{mgr:-12,mor:-9,inj:.08}}}]},
{id:'r_booed',a:[19,35],w:9,rep:1,when:s=>s.fan<40,t:'They cheer when your number goes up',x:'You are being substituted. For the first time in your life, your own fans are applauding because you are coming off.',o:[
 {t:'Clap them anyway',h:'Take it on the chin',fx:{men:3,fan:7,mor:-5},r:'A few clap back. It is a start.'},
 {t:'Straight down the tunnel',h:'You are only human',fx:{fan:-9,mgr:-7,mor:-3},r:'You are fined, and you have to say sorry to a room of people who are not sorry.'}]},
{id:'r_deadline',a:[20,33],w:9,when:s=>!s.loan&&s.ovr>58,t:'Deadline day, 9.40 p.m.',x:'A club two hundred miles away has agreed a fee. You have eighty minutes to do a medical and decide where your family will live.',o:[
 {t:'Get in the car',h:'It might not go through',odds:()=>.5,win:{r:'The paperwork lands with four minutes to go. They want to finalise in the summer window, and they are not alone.',fx:{fl:'scout',fame:4,mor:6}},lose:{r:'The fax is a minute late. You turn up at your old club in the morning, and nobody knows where to look.',fx:{mor:-12,fan:-10,mgr:-8}}},
 {t:'Turn it down',h:'Not like this',fx:{mgr:8,fan:5,men:1},r:'You turn your phone off and make toast.'}]},
{id:'r_medical',a:[22,33],w:5,when:s=>s.fit<60,t:'The scan before the signature',x:'You hear a doctor in the next room say "wear and tear for his age". Your knee has been aching for months. The club asks you directly if there is anything they should know.',o:[
 {t:'Tell the truth',h:'They will manage your workload',fx:{fit:14,mgr:4,share:0,men:1,inj:.05},r:'They build you a programme: two games, then one off. You feel human again.'},
 {t:'"No, nothing"',h:'Play every week, for now',fx:{mgr:5,fit:-8,later:['ankle',2]},r:'You nod, smile and take the stairs one at a time.'}]},
{id:'r_clause',a:[20,31],w:7,when:s=>s.years>1&&s.ovr>62,t:'The small print',x:'Your club offers a pay rise now if you remove your release clause.',o:[
 {t:'Take the money, drop the clause',h:'Richer, less free',fx:{wk:20,fan:7,mgr:5},r:'The chairman shakes your hand with both of his.',also:s=>{s.wage=Math.round(s.wage*1.2);s.years++}},
 {t:'Keep the clause',h:'Bigger clubs can still get you',fx:{fl:'scout',fan:-4},r:'"We respect that," says the chairman, not respecting it.'}]},
{id:'r_reldrop',a:[18,34],w:30,rep:1,when:s=>ls(s).down&&s.club===ls(s).club,t:'After the drop',x:s=>`Relegation has cost ${cn(s)} millions. Forty staff have lost their jobs. The players are asked to take a 25% cut.`,o:[
 {t:'Agree straight away',h:'Lose money, save jobs',fx:{fan:16,mgr:8,mor:3},r:'The woman who runs reception keeps hers. She tells everyone why.',also:s=>{s.wage=Math.round(s.wage*.75)}},
 {t:'Refuse. A contract is a contract',h:'Your career is short',fx:{fan:-14,mgr:-6},r:'You are within your rights. The song about you is not kind.'}]},
{id:'r_stepup',a:[18,34],w:26,rep:1,when:s=>ls(s).up&&s.club===ls(s).club,t:'A different level',x:'Promotion felt like the end of the story. Four games in, you are chasing shadows and it is only September.',o:[
 {t:'Ask the analysts for everything on every opponent',h:'Prepare harder than them',fx:{men:3,fit:-5,mgr:6},r:'You are still slower than them. You are no longer surprised by them.'},
 {t:'Trust what got you here',h:'Confidence',odds:s=>.45+(s.ovr-clubStr(s,s.club))/30,win:{r:'You belong. You have always belonged.',fx:{mor:12,fan:7,fame:3}},lose:{r:'What got you here is not enough. You drop to the bench in November.',fx:{mor:-10,mgr:-9}}}]},
{id:'r_admin',a:[18,34],w:7,when:s=>tierOf(s)>=3,t:'Administration',x:s=>`${cn(s)} have run out of money. Points deducted, bills unpaid, a bucket collection at the turnstiles.`,o:[
 {t:'Stay and play for nothing for a month',h:'Hard to forget, for them',fx:{wk:-4,fan:18,men:2,mor:-4,tr:'loyal'},r:'You survive on the final day. A man you have never met cries on your shoulder.'},
 {t:'Ask the administrator to sell you',h:'It also helps pay the staff',fx:{fl:'tapped',fan:-4},r:'Your fee covers wages until spring. It is complicated.'}]},
{id:'r_loanmgr',a:[17,24],w:22,when:s=>!!s.loan,t:'Three games into the loan',x:'The manager who asked for you has been sacked. The new one likes experience, and you are not it.',o:[
 {t:'Win him over in training',h:'Nobody owes you minutes',odds:s=>.42+s.men/300,win:{r:'You are his first name on the sheet by December.',fx:{mgr:18,mor:9,men:2}},lose:{r:'You carry the water in Barrow, in January, in the sleet.',fx:{mgr:-10,mor:-10,men:2}}},
 {t:'Ask your parent club to intervene',h:'Politics',fx:{mgr:-5,men:-1,mor:3},r:'A phone call is made. You play, and everybody knows why.'}]},
{id:'r_crowd',a:[17,34],w:7,rep:1,when:s=>s.fit>45,t:'Three games in seven days',x:'Saturday, Tuesday, Saturday. The sports scientist says your numbers are in the red. The manager says he needs you.',o:[
 {t:'Play all three',h:'Trust now, risk later',odds:s=>s.fit/115,win:{r:'You get through it, somehow. The manager calls you a warrior.',fx:{mgr:12,fit:-14}},lose:{r:'Minute 71 of the third game. You feel it go behind your knee.',fx:{inj:.12,fit:-10,mor:-6,mgr:4}}},
 {t:'Ask to sit out the middle one',h:'Listen to the numbers',fx:{fit:6,mgr:-3},r:'You are sharp on Saturday and it shows.'}]},
{id:'r_concuss',a:[17,36],w:6,t:'A clash of heads',x:'You are not sure what the score is. You tell the physio you are fine.',o:[
 {t:'"Actually, I am not fine"',h:'Miss a few games',fx:{inj:.06,men:1,mgr:2,mor:-2},r:'The doctor thanks you. He says most people do not say it.'},
 {t:'Insist on staying on',h:'Bad idea',fx:{fan:5,men:-3,fit:-14,inj:.12},r:'You do not remember the second half. The headaches last until spring.'}]},
{id:'r_var',a:[18,36],w:6,rep:1,when:s=>tierOf(s)===1&&!['GK','DEF'].includes(s.pos),t:'Checking for a possible offside',x:'You have scored a late winner. You have done the knee slide. Now fifty thousand people are looking at a screen. It is your armpit.',o:[
 {t:'Say what you think on television',h:'You will be fined',fx:{fan:9,fame:4,mgr:-3,wk:-2},r:'You use the word "armpit" six times. The fans put it on a flag.'},
 {t:'Get on with the next game',h:'Boring and useful',fx:{men:2,mgr:4},r:'You score another the next week. This one counts.'}]},
{id:'r_newsign',a:[19,31],w:9,t:'He plays in your position',x:s=>`${cn(s)} have broken their transfer record. The club shop has already sold out of his shirt. He plays exactly where you do.`,o:[
 {t:'Learn from him and fight for it',h:'You get better either way',fx:{tec:2,men:2,mgr:-6,mor:-4},r:'You split the games by the end. He asks for your number, not the other way round.'},
 {t:'Ask to play somewhere else in the team',h:'Get on the pitch',fx:{mgr:9,men:2,tec:-1},r:'It is not your best position. It is ninety minutes.'},
 {t:'Tell your agent to look around',h:'Move before you are moved',fx:{fl:'tapped',mgr:-9},r:'There is interest. There is always interest.'}]},
{id:'r_oldpost',a:[18,24],w:5,t:'Something you wrote at thirteen',x:'Someone has scrolled back through your whole account. It was a stupid thing to say, and it has your name on it.',o:[
 {t:'Apologise properly and meet the people it hurt',h:'Uncomfortable, worthwhile',fx:{men:4,fan:3,mor:-6},r:'You listen more than you talk. One of them comes to a game later that year.'},
 {t:'Delete it and release a statement',h:'Let the club write it',fx:{fan:-7,mgr:-4,fame:2},r:'Nobody believes a statement with "any offence caused" in it.'}]},
{id:'r_nutmgr',a:[17,33],w:7,rep:1,t:'A manager who runs you into the ground',x:'The new manager wants double sessions, no phones and weigh-ins at seven in the morning. The squad is split.',o:[
 {t:'Buy into it',h:'Fitter, tired, trusted',fx:{phy:2,mgr:12,fit:-8,mor:-6},r:'You have never run so far. You have never been so hard to beat.'},
 {t:'Lead the grumbling',h:'He may not last',odds:()=>.45,win:{r:'He is sacked by November. The next one says "Relax."',fx:{mor:10,mgr:8}},lose:{r:'He outlasts you. You train with the under-21s until spring.',fx:{mgr:-20,mor:-8,inj:.1}}}]},
{id:'r_u21',a:[18,21],w:10,when:s=>s.ovr>=NATIONS[s.nat][0]-17&&!s.caps,t:'The under-21s want you',x:s=>`${s.nat} have picked you for a summer youth tournament. Your club would rather you had a proper pre-season.`,o:[
 {t:'Go to the tournament',h:'Experience and scouts',fx:{men:3,fame:5,mor:7,fit:-10,mgr:-3,fl:'scout'},r:'You lose the semi-final on penalties and swap shirts with someone you will see again.'},
 {t:'Stay for pre-season',h:'Win your place at the club',fx:{mgr:11,fit:6,phy:1},r:'You are in the team on the opening day.'}]},
{id:'r_country',a:[20,30],w:12,when:s=>s.caps>0&&s.caps<12,t:'Third choice for your country',x:'You have trained for ten days, flown twice and played four minutes. Your club manager is not happy with how you came back.',o:[
 {t:'Keep turning up',h:'Patience is how places are won',fx:{men:3,fit:-6,fl:'natwarm'},r:'In March, two people pull out. You start.'},
 {t:'Tell the coach what you think',h:'He may respect it',odds:s=>.3+s.men/300,win:{r:'"Good. I wondered when you would." You start the next one.',fx:{mor:10,fl:'natwarm',fame:3}},lose:{r:'You are not in the next squad. Or the one after that.',fx:{mor:-9,fl:'natcold'}}}]},
{id:'r_rent',a:[18,21],w:8,when:s=>s.wage>1500,t:'First proper wage',x:'More money lands in your account than your parents make in months. A teammate knows a man who sells watches.',o:[
 {t:'Set up savings and pay your mum\'s bills',h:'Dull and lovely',fx:{mor:9,men:2,wk:6},r:'She says she does not need it. She rings back an hour later.'},
 {t:'Buy the watch',h:'You are nineteen',fx:{wk:-8,mor:6,fame:2,mgr:-3},r:'The captain asks you the time all season.'}]},
{id:'r_homesick',a:[17,23],w:10,when:s=>leagueOf(s).c!==s.home&&s.seasonsHere<2,t:'Sunday evenings',x:'The training is good. The flat is nice. Every Sunday evening you look up flights home and then close the tab.',o:[
 {t:'Bring family over for a while',h:'Settle properly',fx:{mor:16,wk:-4},r:'Your nan reorganises your kitchen. It feels like somewhere you live.'},
 {t:'Throw yourself into football',h:'Fill the silence',fx:{tec:2,phy:1,mor:-9},r:'You are the best trainer at the club and the loneliest.'}]},
{id:'r_press',a:[19,35],w:6,rep:1,t:'After a 5–0 defeat',x:'The media officer needs somebody to speak. The captain has already left. Everyone else is studying the floor.',o:[
 {t:'Do the interview',h:'Take the heat for the group',fx:{mgr:9,fan:8,men:2,mor:-3},r:'You say sorry to the people who travelled. They notice.'},
 {t:'Study the floor',h:'Not your job',fx:{mgr:-3},r:'The goalkeeper does it. He is twenty.'}]},
{id:'r_hosp',a:[26,36],w:7,t:'The dressing room is quiet',x:'A teammate has been told he will never play again. He is twenty-four. He is clearing out his locker.',o:[
 {t:'Organise the squad to help him',h:'Time and money',fx:{men:2,mor:5,wk:-5,mgr:6,tr:'leader'},r:'You pay for his coaching badges between you. He has a job by summer.'},
 {t:'Take it as a warning and look after yourself',h:'It could be you',fx:{fit:14,tr:'pro',mor:-5},r:'You start stretching for forty minutes a day. You think of him each time.'}]},
{id:'r_minutes',a:[30,38],w:12,when:s=>s.share>.25,t:'You are being managed now',x:'"Seventy minutes, then we will have a look." You used to finish every game.',o:[
 {t:'Accept it',h:'Fewer minutes, longer career',fx:{fit:18,mor:-4,mgr:6,inj:.06},r:'You make the seventy count.'},
 {t:'"I am finishing the game"',h:'Prove them wrong',odds:s=>s.fit/125,win:{r:'You run more than anyone. He does not raise it again until next year.',fx:{mgr:5,mor:10,fit:-12}},lose:{r:'You are still walking off when they score the winner past you.',fx:{mor:-9,mgr:-7,fit:-14}}}]},
{id:'r_pay',a:[31,37],w:9,when:s=>s.years<=1,t:'One year, take it or leave it',x:'The chief executive is thirty-four. He explains club policy on players over thirty. He has a graph.',o:[
 {t:'Take a pay cut to stay',h:'Loyalty works both ways, sometimes',fx:{fan:12,mgr:8,fl:'trust'},r:'You sign the shortest contract of your career in the longest-serving car park.',also:s=>{s.years=Math.max(s.years,1)+1;s.wage=Math.round(s.wage*.7)}},
 {t:'Let it run down',h:'Free agents choose',fx:{fl:'scout',mor:-3},r:'"We will revisit it in spring." You both know what that means.'}]},
{id:'r_neigh',a:[17,36],w:5,rep:1,t:'Community day',x:'It is your day off. The club needs a player at a food bank opening at nine. Nobody has replied to the message.',o:[
 {t:'Go, and stay all day',h:'Not a photo call',fx:{fan:9,mor:6,fit:-2,men:1},r:'You carry tins for five hours. An old man tells you about the 1974 team and you miss lunch.'},
 {t:'You need the rest',h:'Fair enough',fx:{fit:6},r:'You sleep until eleven.'}]},
{id:'r_leadslip',a:[20,34],w:7,rep:1,when:s=>ls(s).pos&&ls(s).pos<=5,t:'Five points clear in March',x:'It has gone tight. Players are hiding from the ball. In the last three games you have taken one point.',o:[
 {t:'Call a players-only meeting',h:'Say what everybody is thinking',odds:s=>.35+s.men/210,win:{r:'It gets loud, then honest, then funny. You win the next four.',fx:{mor:12,mgr:7,men:2,fl:'boost'}},lose:{r:'Two of them have not spoken since.',fx:{mor:-9,mgr:-4}}},
 {t:'Keep the routine the same',h:'Panic spreads',fx:{men:2,mor:2},r:'Same breakfast, same seat on the bus.'}]}];
const REALK=[
{id:'k_up',a:[9,14],w:9,t:'Playing a year up',x:'The coach wants you with the age group above. They are bigger, faster and not especially friendly.',o:[
 {t:'Move up',h:'You will struggle, and improve',fx:{tec:2,men:3,mor:-7,fan:-4,pot:1},r:'You are the worst player for three months. Then you are not.'},
 {t:'Stay with your friends',h:'Be the best one there',fx:{mor:8,fan:7,tec:1},r:'You play every minute and lift everyone around you.'}]},
{id:'k_futsal',a:[8,13],w:7,t:'Friday night futsal',x:'A small heavy ball, a sports hall, and no room to think. It clashes with nothing except being comfortable.',o:[
 {t:'Sign up for the winter',h:'Touch, touch, touch',fx:{tec:4,fit:-5},r:'Outdoor pitches look enormous when spring comes.'},
 {t:'Take the winter off',h:'Bodies grow while they rest',fx:{fit:12,mor:4,phy:1},r:'You come back in March desperate to play.'}]},
{id:'k_cost',a:[7,13],w:7,t:'Petrol money',x:'You hear your parents talking about fuel, match fees and the car. They stop when you walk in.',o:[
 {t:'Offer to miss the away tournament',h:'You are not meant to worry about this',fx:{men:3,mor:-5,fan:2},r:'The team has a whip-round. You go after all. Your dad cannot speak in the car.'},
 {t:'Say thank you, and mean it',h:'That is all they wanted',fx:{mor:6,men:2},r:'Your mum keeps every match programme. You find the box when you are thirty.'}]},
{id:'k_carpark',a:[9,14],w:8,p:'sun',t:'A man in the car park',x:'He says he is a scout. He has a card but no club badge, and he wants your parents to pay £200 for a trial.',o:[
 {t:'Let your coach check him out',h:'Ask a grown-up who knows',fx:{men:2,mgr:6},r:'He is not a scout. Your coach has a word with him.'},
 {t:'Beg your parents to pay',h:'What if it is real?',fx:{mor:-10,men:2},r:'It is a field with forty other kids and no scouts. You learn something, anyway.'}]},
{id:'k_ringer',a:[10,15],w:7,p:'sun',t:'Eight players, no goalkeeper',x:'It is frosty, it is ten in the morning, and three people have not turned up. The referee is somebody\'s uncle.',o:[
 {t:'Play with eight',h:'Never give a walkover',fx:{phy:3,fan:9,mor:4,fit:-8},r:'You lose 4–2 and celebrate both goals like the World Cup.'},
 {t:'Ring round until you have eleven',h:'Get organised',fx:{men:3,fan:6,mgr:5},r:'One arrives in pyjama bottoms. He is your best player.'}]},
{id:'k_bio',a:[12,15],w:8,p:'acad',t:'Late to grow',x:'The academy measures everyone. You are eighteen months behind the biggest boys. They offer to let you train with younger ones your size.',o:[
 {t:'Say yes',h:'Hard on the pride, good for you',fx:{tec:3,pot:2,mor:-5},r:'You see the game clearly for the first time in a year.'},
 {t:'Stay and compete',h:'Get used to being pushed',fx:{men:3,phy:1,fit:-6,mgr:4},r:'You learn to use your body before you have much of one.'}]},
{id:'k_poach',a:[11,14],w:7,p:'acad',t:'Another academy calls',x:'A rival academy has offered your family a better school and a shorter drive. You would leave every friend you have here.',o:[
 {t:'Stay loyal',h:'They believed in you first',fx:{mgr:12,fan:8},r:'Your coach finds out what you turned down. He does not forget.'},
 {t:'Use it to ask for more help',h:'Grown-ups do it',fx:{mgr:-5,men:2,tec:2},r:'You get an extra session a week and a raised eyebrow.'}]},
{id:'k_exam',a:[14,15],w:9,t:'Exam year',x:'Your mocks are the same week as the youth cup.',o:[
 {t:'Revise first, play second',h:'You may need them one day',fx:{men:4,fit:-5,mgr:-3,fl:'studied'},r:'You pass, more or less. You also come on and score.'},
 {t:'Play first, cram later',h:'Youth cup runs are rare',fx:{tec:2,mgr:6,fan:4},r:'You reach the quarter-final. You get a 3 in geography.'}]}];
EV.push(...REAL);KEV.push(...REALK);for(const e of[...REAL,...REALK])EVM[e.id]=e;
MOM.A.push(['A corner comes out to you, twenty yards away, on your weaker foot. Bodies everywhere.',[['Volley it through the crowd','Low percentage, no regrets','tec',.16,3],['Bring it down and feed the winger','Keep the pressure on','men',-.04,0],['Win the second ball and drive in','Somebody has to','phy',.06,1]]],
 ['Extra time. Your legs are gone and so are theirs. A long ball drops over the top.',[['Chase it','One more sprint','phy',.05,2],['Lob the keeper first time','He is off his line','tec',.13,3],['Hold it up and wait for help','Play the clock','men',-.04,0]]]);
MOM.M.push(['You are being outplayed in midfield. Something has to change and the manager is looking at you.',[['Man-mark their best player','A dirty job','phy',0,0],['Demand every ball','Take over the game','tec',.07,2],['Reorganise the press','Get everyone five yards higher','men',.01,1]]]);
MOM.D.push(['One goal up, eight minutes left, and they have put two centre-forwards on. Every ball is coming into your box.',[['Head everything','Old-fashioned defending','phy',0,1],['Step up and play them offside','Hold your nerve, and the line','men',.05,2],['Keep the ball for a full minute','Calm in the storm','tec',.06,1]]]);
MOM.K.push(['A free kick from the edge of the box. You cannot see the ball through the wall.',[['Trust your side of the goal','Do your own job','men',0,1],['Gamble on the far corner','You have seen him do it before','tec',.08,2],['React late, go strong','Reflexes','phy',.05,2]]]);
// ---------- the six numbers people argue about, worked out from Skill, Body and Mind so there is still only one thing to train
const ATTN={GK:['Diving','Handling','Kicking','Reflexes','Command','Positioning'],o:['Pace','Shooting','Passing','Dribbling','Defending','Physical']};
const ATTW={GK:[[.4,.6,0,1],[.7,.1,.2,0],[.9,.1,0,-6],[.5,.5,0,2],[.1,.4,.5,0],[.2,0,.8,1]],
DEF:[[0,1,0,-1],[.9,.1,0,-22],[.8,0,.2,-5],[.9,.1,0,-9],[.2,.3,.5,4],[0,.8,.2,3]],MID:[[0,1,0,-1],[.9,.1,0,-7],[.75,0,.25,3],[.9,.1,0,1],[.1,.3,.6,-6],[0,.8,.2,0]],
WNG:[[.1,.9,0,6],[.85,0,.15,-4],[.8,0,.2,-3],[1,0,0,2],[0,.3,.7,-30],[0,.8,.2,-10]],ST:[[.1,.9,0,2],[.9,0,.1,3],[.75,0,.25,-9],[1,0,0,-3],[0,.4,.6,-34],[0,.9,.1,1]]};
function attrs(s,o=s){const h=[...s.name].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);return ATTW[s.pos].map((w,i)=>{const j=((h>>>(i*4))%9)-4,age=s.age>30&&s.pos!=='GK'&&i===0?(s.age-30)*1.6:0,b=s.pos==='GK'?0:i===0?-drag(s)*1.5-(s.ht-180)*.12:i===3?-(s.ht-180)*.12:i===5?(s.ht-180)*.25:0;return[ATTN[s.pos==='GK'?'GK':'o'][i],Math.round(clamp(((o.ab||s.ab||{})['PSADFH'[i]]||0)+o.tec*w[0]+o.phy*w[1]+o.men*w[2]+w[3]*clamp((o.tec+o.phy+o.men)/174,.15,1)+j*clamp((o.tec+o.phy+o.men)/150,.3,1)-age+b,5,97))]})}
