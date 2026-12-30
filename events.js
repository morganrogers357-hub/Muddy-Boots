// fx keys: tec phy men pot fit mor mgr fan fame money(£) wk(weeks wages) tr(add trait) un(remove) fl(flag) inj(share of season lost) later:[eventId,seasons]
const cn=s=>clubName(s,s.club);
const EV=[
// ---------- youth
{id:'spurt',a:[16,17],w:9,t:'The growth spurt',x:'You have shot up two inches since pre-season. The conditioning coach wants a decision on how your body is built from here.',o:[
 {t:'Bulk up in the gym',h:'Power now, harder to stay fresh',fx:{phy:4,tec:-1,tr:'tank'},r:'By spring, grown men are bouncing off you.'},
 {t:'Stay light and sharp',h:'Quicker feet, thinner armour',fx:{tec:3,phy:-1,pot:1},r:'You glide past people. You also get kicked a lot.'},
 {t:'Leave it to nature',h:'Slow and safe',fx:{fit:8,pot:1,mor:3},r:'No shortcuts. Your knees will thank you.'}]},
{id:'college',a:[16,18],w:8,when:s=>!s.fl.studied,t:'Finish your studies?',x:'Your college place clashes with extra sessions on Tuesdays and Thursdays. The coach shrugs. "Up to you, son."',o:[
 {t:'Drop out, all in on football',h:'Faster progress, no safety net',fx:{tec:2,phy:1,pot:1,fl:'nodegree',later:['paperwork',6]},r:'You are first in and last out.'},
 {t:'Do both and be exhausted',h:'Tough year, sharper mind',fx:{men:4,fit:-10,fl:'studied',later:['degree',8]},r:'You revise on the team bus while everyone else sleeps.'}]},
{id:'party17',a:[17,20],w:9,t:'The night before',x:s=>`It is a teammate's birthday. The whole youth group is out. You are in the squad for ${cn(s)} tomorrow.`,o:[
 {t:'Go, and stay late',h:'Bonds, fame, and a camera phone',fx:{mor:8,fame:3,mgr:-8,tr:'party',later:['photo',4]},r:'Great night. Someone filmed most of it.'},
 {t:'Show your face, leave at ten',h:'A bit of both',fx:{mor:3,men:1},r:'You are home before midnight. Nobody minded.'},
 {t:'Stay in and sleep',h:'The manager hears about these things',fx:{mgr:8,men:1,mor:-4,tr:'pro'},r:'You are the only one not yawning at breakfast. The gaffer clocks it.'}]},
{id:'agent',a:[17,18],w:99,t:'Pick your agent',x:'Three people want to run your career. This one decision shapes every contract you ever sign.',o:[
 {t:'A family member',h:'Loyal and calm, but not connected',fx:{mor:8,fl:'ag_fam'},r:'Sunday dinners now include contract clauses.'},
 {t:'The super-agent',h:'+25% wages, more offers, and a catch',fx:{fame:4,fan:-3,fl:'ag_shark',later:['cut',5]},r:'He is wearing sunglasses indoors. Your phone starts ringing.'},
 {t:'A retired pro',h:'Modest money, faster development',fx:{men:3,fl:'ag_pro'},r:'"We pick clubs for your football first. The money comes after."'}]},
{id:'oldpro',a:[16,20],w:7,t:'The old head',x:'A 35-year-old teammate offers to drag you through extra sessions every day. He is not a gentle man.',o:[
 {t:'Say yes and suffer',h:'Real gains, real fatigue',fx:{tec:3,men:3,fit:-12},r:'You hate him until March. Then you understand.'},
 {t:'Politely pass',h:'Keep your legs fresh',fx:{fit:5,mor:3,men:-1},r:'He nods. He does not ask again.'}]},
{id:'freekick',a:[16,26],w:6,not:['GK'],t:'Forty balls and an empty goal',x:'The groundsman says he can leave the floodlights on for you. Every night. All season.',o:[
 {t:'Take him up on it',h:'Become a specialist',fx:{tec:2,fit:-7,tr:'setp'},r:'By Christmas the wall has started praying.'},
 {t:'Go home to your family',h:'Balance matters',fx:{mor:8,fit:4},r:'Dinner is hot for once.'}]},
{id:'style',a:[19,21],w:99,t:'What kind of player are you?',x:'The analyst puts two clips side by side. In one you shoot. In the other you pass. "You need to pick an identity."',not:['GK','DEF'],o:[
 {t:'I shoot',h:'More goals, fewer assists, for life',fx:{tr:'greedy',fame:3,mgr:-3},r:'You start seeing the goal and nothing else.'},
 {t:'I make others better',h:'More assists, trusted by managers, for life',fx:{tr:'selfless',mgr:6,men:2},r:'Your strikers start buying you dinner.'},
 {t:'I entertain',h:'Fans and fame, for life',fx:{tr:'flair',fan:8,mgr:-4,tec:1},r:'You nutmeg someone twice in one move. It has nine million views.'}]},
{id:'styled',a:[19,21],w:99,only:['GK','DEF'],t:'What kind of player are you?',x:'The defensive coach pauses the video. "You can be the loud one or the clever one. Which is it?"',o:[
 {t:'The loud one',h:'Lead from the back',fx:{tr:'leader',men:3,mgr:4},r:'You organise everyone, including the ball boys.'},
 {t:'The clever one',h:'Read the game, last longer',fx:{tr:'tact',men:4},r:'You stop making tackles. You no longer need to.'},
 {t:'The one who plays out from the back',h:'Risky, thrilling',fx:{tr:'flair',tec:3,fan:5,mgr:-3},r:'The crowd holds its breath each time. Mostly it works.'}]},
{id:'boots',a:[17,24],w:6,t:'First boot deal',x:'Two offers. One brand wants neon boots, dance videos and a catchphrase. The other is small, dull and pays less.',o:[
 {t:'Neon and a catchphrase',h:'Cash and fame, eye-rolls inside',fx:{money:90e3,fame:9,mgr:-6,men:-1},r:'The catchphrase follows you for the rest of your life.'},
 {t:'The small brand',h:'Keep it about football',fx:{money:25e3,mgr:4,men:1,later:['brand',5]},r:'They fit well. That was all you wanted.'}]},
{id:'friendloan',a:[18,25],w:6,t:'A friend with an idea',x:'Your best mate from school wants money to start a business. He has no plan. He has slides.',o:[
 {t:'Back him',h:'Costs a chunk. Friendship on the line',fx:{moneyPct:-.3,mor:4,later:['mate',5]},r:'He hugs you for slightly too long.'},
 {t:'Say no, kindly',h:'Keep your money',fx:{mor:-4,men:1},r:'He says he understands. He does not call for a while.'}]},
// ---------- club life
{id:'penalty',a:[17,35],w:6,rep:1,not:['GK'],t:'Whose penalty is it?',x:'Two-all, last ten minutes. The usual taker has the ball under his arm. You have scored two today.',o:[
 {t:'Take it off him',h:'Hat-trick or humiliation',odds:s=>.35+s.tec/220,win:{r:'Top corner. Hat-trick. He claps, barely.',fx:{fan:8,fame:5,mor:8,mgr:-3,g:1}},lose:{r:'Over the bar. He does not say a word. He does not need to.',fx:{fan:-8,mgr:-9,mor:-10}}},
 {t:'Let him have it',h:'The dressing room notices',fx:{mgr:6,men:1,fan:1},r:'He scores and runs straight to you.'}]},
{id:'dive',a:[17,34],w:5,not:['GK','DEF'],t:'He never touched you',x:'You go down in the box and the referee points to the spot. There was no contact and you know it.',o:[
 {t:'Take the penalty',h:'Win the match, wear the label',fx:{fan:4,mor:3,fame:2,later:['label',2]},r:'You win 1–0. The replay is not kind.'},
 {t:'Tell the referee',h:'Your own fans may not forgive it',fx:{tr:'honest',fan:-6,mgr:-6,fame:7},r:'You draw. It is on every front page in the world by morning.'}]},
{id:'row',a:[18,34],w:7,t:'Dressing room at half-time',x:'The manager tears into a quiet teammate who is clearly struggling. The room goes silent.',o:[
 {t:'Speak up for him',h:'Risk the manager, win the room',fx:{mgr:-12,mor:8,men:2,later:['managerback',4],fl:'stoodup'},r:'"Anyone else got something to say?" Four others stand up.'},
 {t:'Keep your head down',h:'Stay in the team',fx:{mgr:5,mor:-6},r:'He is sold in January. You think about it more than you expected.'}]},
{id:'mgrrole',a:[18,33],w:6,t:'A new job on the pitch',x:'The manager wants you in an unfamiliar role for the good of the team. You will look worse. The team will look better.',o:[
 {t:'Do it without complaint',h:'Trust now, growth later',fx:{mgr:14,men:3,mor:-5,fame:-2},r:'Few notice how well you do it. He does.'},
 {t:'Refuse. You know your position',h:'Back yourself',odds:s=>.3+s.ovr/300,win:{r:'He backs down, and you play brilliantly.',fx:{mor:8,fan:4,mgr:-2}},lose:{r:'You watch the next six games from the bench.',fx:{mgr:-18,mor:-8,inj:.15}}}]},
{id:'kid',a:[24,37],w:8,t:'The kid with the wrong boots',x:'A shy 16-year-old has joined first-team training. He is brilliant and terrified. He also plays in your position.',o:[
 {t:'Take him under your wing',h:'Helps him. May cost you',fx:{tr:'mentor',men:2,mgr:5,later:['kidback',5]},r:'You buy him boots. He never forgets the size of the box.'},
 {t:'Let him find his own way',h:'It is a competition',fx:{phy:1,mor:-2},r:'Nobody helped you either. That is what you tell yourself.'},
 {t:'Show him who is boss',h:'Protect your place',fx:{mor:3,mgr:-4,later:['kidgrudge',5]},r:'He is limping by Friday.'}]},
{id:'badge',a:[18,32],w:7,when:s=>s.fan>45,t:'The badge',x:s=>`You have just scored the winner in front of the home end. ${cn(s)} are singing your name.`,o:[
 {t:'Kiss the badge',h:'They will hold you to it',fx:{fan:16,mor:6,tr:'loyal',fl:'badge'},r:'It becomes a mural by Tuesday.'},
 {t:'Point at your teammates',h:'Humble, no promises',fx:{fan:5,mgr:5},r:'The mural has all eleven of you on it.'}]},
{id:'tapped',a:[19,33],w:6,when:s=>!s.loan&&s.ovr>60,t:'A hotel car park',x:'A bigger club wants to meet. In secret. While you are under contract.',o:[
 {t:'Get in the car',h:'Better offers this summer, if nobody sees',odds:()=>.6,win:{r:'Nobody saw. Their director writes a number on a napkin.',fx:{fl:'tapped',mor:6}},lose:{r:'A photographer saw. So did everyone.',fx:{fan:-18,mgr:-14,fame:4,fl:'tapped'}}},
 {t:'Drive home',h:'Tell your club about it',fx:{mgr:10,fan:5,men:1},r:'Your chairman remembers it at contract time.',also:s=>{s.fl.trust=1}}]},
{id:'derbyweek',a:[18,34],w:6,rep:1,t:'Derby week',x:'A rival defender has called you overrated on live television.',o:[
 {t:'Answer him on social media',h:'Fire up the fans, and him',odds:s=>.3+s.ovr/250,win:{r:'You run the derby and post one emoji.',fx:{fan:14,fame:8,mor:8}},lose:{r:'They win 3–0. He posts your quote back to you.',fx:{fan:-10,mor:-10,fame:4}}},
 {t:'Say nothing, train harder',h:'Quiet professionals last',fx:{men:2,mgr:5},r:'You are man of the match. You still say nothing.'}]},
{id:'red',a:[17,34],w:5,rep:1,t:'He spat at you',x:'The referee missed it. Forty thousand people did not. He is smiling.',o:[
 {t:'Go for him',h:'The crowd will love it. The panel will not',fx:{fan:10,mgr:-10,inj:.12,tr:'hothead'},r:'Red card, five-match ban, and a song about you.'},
 {t:'Walk away',h:'Hardest thing in football',fx:{men:4,mgr:6},r:'You score ten minutes later, looking at him.'}]},
{id:'abuse',a:[18,36],w:5,t:'Something from the stands',x:'A teammate is being abused by a section of the crowd. He asks you what he should do.',o:[
 {t:'Lead the team off the pitch',h:'Bigger than three points',fx:{men:3,fame:8,tr:'leader',mgr:-3,mor:4},r:'All eleven follow you. The game is finished behind closed doors, and things change.'},
 {t:'Report it and play on',h:'Follow the process',fx:{mgr:4,mor:-4},r:'The club issues a statement. He thanks you. You are not sure he means it.'}]},
{id:'wages',a:[17,30],w:7,when:s=>clubStr(s,s.club)<66,t:'The money has not arrived',x:'Wages are three weeks late. The kit man has not been paid either. The players want to refuse to train.',o:[
 {t:'Lead the strike',h:'Stand up for the staff',fx:{tr:'leader',mgr:-6,mor:4,wk:4},r:'Everybody is paid by Friday. The kit man cries.'},
 {t:'Play on and lend the kit man money',h:'Do your bit quietly',fx:{fan:8,men:2,wk:-3,later:['kitman',6]},r:'He writes the amount down on his hand.'},
 {t:'Use it to force a move',h:'Look after yourself',fx:{fan:-12,mor:3,fl:'tapped',tr:'merc'},r:'Your agent is on the phone before you finish the sentence.'}]},
{id:'leak',a:[20,34],w:4,t:'There is a leak',x:'Someone is telling the press the line-up. You know who. He is your closest friend at the club.',o:[
 {t:'Tell the manager',h:'Protect the team, lose a friend',fx:{mgr:14,mor:-10},r:'He is gone by the weekend. He never replies again.'},
 {t:'Confront him yourself',h:'Handle it privately',odds:()=>.6,win:{r:'He is ashamed, and it stops.',fx:{men:3,mor:4}},lose:{r:'He tells the press that it was you.',fx:{mgr:-14,fan:-6,mor:-8}}}]},
{id:'captain',a:[22,34],w:12,when:s=>s.mgr>58&&s.share>.55&&!s.tr.includes('leader'),t:'The armband',x:s=>`The captain is leaving. The manager holds out the armband. ${cn(s)} would be your team.`,o:[
 {t:'Put it on',h:'Pressure, status, a better team',fx:{tr:'leader',mgr:8,fan:6,men:3,fit:-4},r:'It is heavier than it looks.'},
 {t:'Suggest somebody else',h:'Focus on your own game',fx:{tec:2,mor:2,mgr:-3},r:'You play with freedom. He looks a little disappointed.'}]},
{id:'language',a:[17,33],w:14,rep:1,when:s=>leagueOf(s).c!==s.home&&s.seasonsHere<2&&!['England','USA','Scotland'].includes(leagueOf(s).c),t:'Lost in translation',x:'You are three months in and still pointing at menus.',o:[
 {t:'Lessons every morning',h:'Hard work off the pitch',fx:{mgr:9,fan:9,men:2,fit:-4},r:'Your first interview without a translator is clumsy. They adore you for it.'},
 {t:'Stick with the English speakers',h:'Comfortable, isolated',fx:{mor:3,fan:-7,mgr:-6},r:'You learn four words. Two are swear words.'}]},
{id:'sitout',a:[20,33],w:6,when:s=>s.share<.35&&s.mgr<50,t:'Frozen out',x:'You have not started in two months. The manager walks past you in the corridor.',o:[
 {t:'Knock on his door',h:'Honest talk',odds:s=>.45+s.men/400,win:{r:'"Show me on Saturday, then." You do.',fx:{mgr:18,mor:8,men:1}},lose:{r:'"Speak to your agent." The door closes.',fx:{mgr:-5,mor:-8}}},
 {t:'Outwork everyone',h:'Slow burn',fx:{mgr:8,phy:2,tec:1,fit:-6},r:'By spring he cannot ignore you.'},
 {t:'Complain to the press',h:'Get attention, get out',fx:{mgr:-20,fame:6,fan:-4,fl:'tapped'},r:'Three clubs ring your agent by noon.'}]},
// ---------- body
{id:'needle',a:[20,34],w:6,t:'It is only an injection',x:'Your ankle is swollen the day before a huge match. The doctor can numb it. "It is your call."',o:[
 {t:'Take it and play',h:'Hero today. Your ankle keeps score',fx:{fan:10,mgr:10,mor:5,later:['ankle',3]},r:'You play all ninety. You cannot feel your foot until midnight.'},
 {t:'Sit it out',h:'Protect the long career',fx:{fan:-6,mgr:-5,fit:10},r:'You watch from the stand and get called soft online.'}]},
{id:'supp',a:[19,33],w:4,t:'The miracle powder',x:'A trainer outside the club has a supplement that "everybody is on". There is no label.',o:[
 {t:'Take it',h:'Feels great. Might not be legal',odds:()=>.45,win:{r:'You feel brilliant all season. You choose not to ask why.',fx:{phy:3,fit:12}},lose:{r:'You fail a test. It was contaminated, but you still serve the ban.',fx:{inj:.6,fan:-18,fame:-6,mor:-18,tr:'shady'}}},
 {t:'Show it to the club doctor',h:'Boring and correct',fx:{mgr:5,tr:'pro'},r:'He goes pale and puts it in the bin.'}]},
{id:'burnout',a:[21,33],w:7,when:s=>s.mor<50||s.fit<50,t:'Running on empty',x:'You sat in the car for forty minutes before training today. You did not want to go in.',o:[
 {t:'Tell the club you are struggling',h:'Take a break, come back whole',fx:{mor:24,fit:14,inj:.12,men:3},r:'They are kinder than you expected. Two teammates tell you they have been there too.'},
 {t:'Say nothing and push through',h:'Keep your place',fx:{mor:-10,fit:-10,mgr:4},r:'Nobody notices. That is the problem.'}]},
{id:'surgery',a:[27,34],w:6,when:s=>s.tr.includes('glass')||s.fit<55,t:'Clean it out properly',x:'The specialist says surgery now would cost you most of the season, but buy you years.',o:[
 {t:'Have the operation',h:'Lose this season, extend your career',fx:{inj:.7,un:'glass',fl:'fixed',fit:25,mor:-6},r:'Seven lonely months. Then you run without pain for the first time in years.'},
 {t:'Manage the pain',h:'Keep playing, for now',fx:{fit:-12,mgr:5,tr:'glass'},r:'There is a routine now. It takes ninety minutes before you can train.'}]},
{id:'diet',a:[28,34],w:8,t:'The body starts talking',x:'Recovery takes two days now, not one. The fitness staff offer a strict new life: sleep, food, no exceptions.',o:[
 {t:'Commit completely',h:'Add years to your career',fx:{tr:'iron',mor:-6,fit:15},r:'You go to bed at nine. You are the fittest you have been since twenty-three.'},
 {t:'You have earned some fun',h:'Enjoy it while it lasts',fx:{mor:12,fit:-10,tr:'party'},r:'Life is good. Pre-season is not.'}]},
// ---------- fame, money
{id:'doc',a:[21,33],w:6,when:s=>s.fame>35,t:'All access',x:'A streaming service wants cameras in your house for a year.',o:[
 {t:'Let them in',h:'Money and fame. They film everything',fx:{money:9e5,fame:12,mgr:-6,later:['docout',1]},r:'You forget the cameras are there. That is the idea.'},
 {t:'Keep the door shut',h:'Protect your peace',fx:{mor:6,men:1},r:'Your family thanks you.'}]},
{id:'tax',a:[23,34],w:5,when:s=>s.money>8e5,t:'A clever scheme',x:'An adviser can make most of your tax bill disappear. "Everyone in the league does it."',o:[
 {t:'Sign the papers',h:'+30% on your savings today',fx:{moneyPct:.3,later:['taxman',4]},r:'It is a lot of paper. You do not read it.'},
 {t:'Pay what you owe',h:'Sleep at night',fx:{men:1,mor:2},r:'He looks at you as if you had asked for a receipt at a car boot sale.'}]},
{id:'startup',a:[22,34],w:5,when:s=>s.money>4e5,t:'Ground floor',x:'A former teammate is building a sports-tech company. He wants a quarter of your savings.',o:[
 {t:'Invest',h:'You will find out in a few years',fx:{moneyPct:-.25,later:['ipo',4]},r:'You now own 6% of something you cannot explain.'},
 {t:'Stick to football',h:'Keep it simple',fx:{men:1},r:'He promises there are no hard feelings.'}]},
{id:'meet',a:[19,29],w:10,when:s=>!s.fl.partner,t:'Somebody who hates football',x:s=>`${s.love} has no idea who you are and thinks the offside rule is a joke people play on each other. You have been talking for three hours.`,o:[
 {t:'Ask for a second date',h:'A life outside the game',fx:{mor:14,men:1,fame:-1,fl:'partner'},r:'It rains, the restaurant is shut, and you eat chips on a wall. It is perfect.'},
 {t:'You have no time for this',h:'Football comes first',fx:{tec:2,mgr:4,mor:-6},r:'You train on Sunday morning instead. It is very quiet.'}]},
{id:'wedding',a:[22,34],w:12,when:s=>s.fl.partner&&!s.fl.married&&s.season-s.fl.partner>=2,t:'The big question',x:s=>`${s.love} knows when you are nervous. You have been nervous all week. There is a ring in your washbag.`,o:[
 {t:'Get married this summer',h:'A calmer, steadier you',fx:{mor:18,men:2,fan:2,money:-4e4,fl:'married'},r:'Your old Sunday league team form the guard of honour. Two of them fall over.'},
 {t:'Wait until you retire',h:'Risky thing to ask someone',odds:s=>.25+s.mor/200,win:{r:'"I can wait. I have seen your diary."',fx:{mor:6}},lose:{r:'The house is half empty when you get back from the away game.',fx:{mor:-22,men:2,un2:'partner'}}}]},
{id:'abroad',a:[22,34],w:7,rep:1,when:s=>s.fl.partner&&s.seasonsHere<2&&s.season>3,t:'A new city for two',x:s=>`${s.love} gave up a job to move here with you. You have been home for four evenings this month.`,o:[
 {t:'Be home by six, every day',h:'No extra sessions',fx:{mor:14,tec:-1,mgr:-3},r:'You learn to cook one thing. You cook it a lot.'},
 {t:'Promise it will calm down after the season',h:'It never does',fx:{tec:2,mgr:4,mor:-10},r:'You said that last year too.'}]},
{id:'baby',a:[23,36],w:12,rep:1,when:s=>s.fl.partner&&(s.kids||0)<3,t:'The phone rings at the hotel',x:'It is the night before a cup semi-final. The baby is coming three weeks early.',o:[
 {t:'Go. Now.',h:'Some things are not football',fx:{mor:20,mgr:-5,men:2,fan:3,kid:1},r:'You arrive with eight minutes to spare. You would swap every medal for it.'},
 {t:'Play the match first',h:'The team needs you',fx:{mgr:12,mor:-14,fan:5,kid:1},r:'You win. You meet your baby on a video call from the team bus.'}]},
{id:'troll',a:[17,33],w:5,rep:1,t:'Ten thousand comments',x:'You had a bad game. Your phone is a furnace.',o:[
 {t:'Delete the apps',h:'Quieter head, smaller profile',fx:{mor:10,men:2,fame:-4},r:'The world goes on. Remarkable.'},
 {t:'Read them all as fuel',h:'It works for some people',odds:s=>.3+s.men/220,win:{r:'You screenshot the worst and score a brace.',fx:{mor:6,men:2,fan:6}},lose:{r:'You are still reading at 4 a.m.',fx:{mor:-14,fit:-5}}}]},
{id:'cover',a:[22,31],w:7,when:s=>s.fame>55,t:'Cover star',x:'A global sponsor wants you as the face of everything. Forty shooting days a year.',o:[
 {t:'Become a brand',h:'Money every year. Less training',fx:{tr:'icon',money:2e6,fame:12,fit:-8,tec:-1},r:'Your face is on the side of a building in Tokyo.'},
 {t:'Two days, no more',h:'Football first',fx:{money:3e5,fame:4,mgr:5},r:'They are annoyed. Then they agree.'}]},
{id:'fixer',a:[18,33],w:4,t:'A stranger knows your name',x:'He offers a year of wages for one yellow card before half-time. He says nobody will ever know.',o:[
 {t:'Report him',h:'Uncomfortable and right',fx:{tr:'honest',men:3,mor:-3},r:'Two people are arrested. You testify by video.'},
 {t:'Say no and tell nobody',h:'Stay out of it',fx:{mor:-4,later:['fixer2',2]},r:'He smiles and leaves his card on the table.'},
 {t:'Take the money',h:'Do not do this',fx:{wk:52,mor:-10,later:['inquiry',3]},r:'It is the easiest money you ever made. You feel sick for a week.'}]},
// ---------- rival, country
{id:'rival1',a:[17,20],w:14,when:s=>!s.fl.kr,t:'Your number, his number',x:s=>`${s.rival.n} is your age, plays your position, and scouts keep putting your names in the same sentence. You are drawn together at a youth camp.`,o:[
 {t:'Make a friend',h:'Push each other on',fx:{men:2,tec:1,fl:'rfriend',mor:4,later:['rivalpal',7]},r:'You stay up talking until two. You will know him for life.'},
 {t:'Make an enemy',h:'Fire is fuel',fx:{phy:2,fame:4,fl:'rfoe',later:['rivalwar',6]},r:'You refuse his handshake. The internet picks sides.'}]},
{id:'natrest',a:[22,32],w:6,when:s=>s.caps>5&&!s.fl.natquit,t:'Club or country?',x:'You are exhausted. There are two friendlies on the other side of the world.',o:[
 {t:'Pull out',h:'Rest up. The country will remember',fx:{fit:16,mgr:8,fl:'natcold',mor:-2},r:'Your national coach finds out from the television.'},
 {t:'Get on the plane',h:'You never say no to the shirt',fx:{fit:-12,men:2,mor:4,fame:2},r:'You play three hours of football in four time zones. A kid holds a sign with your name.'}]},
{id:'boytrouble',a:[23,36],w:8,when:s=>s.money>3e5,t:s=>`${clubName(s,s.boy)} are in trouble`,x:s=>`The place where you started has weeks to live. The old coach rings. He does not ask for money. He just wanted you to know.`,o:[
 {t:'Pay the debt',h:'Costs 20% of your savings',fx:{moneyPct:-.2,mor:10,fan:5,fl:'savedboy'},r:'Sunday comes and there are forty kids on the pitch. You sit in your car and watch.'},
 {t:'Send a signed shirt',h:'Better than nothing',fx:{mor:-7},r:'It raises £900. They fold their under-12s.'}]},
{id:'badges',a:[29,37],w:11,t:'Coaching badges',x:'Two evenings a week in a cold classroom, with people who think you had it easy.',o:[
 {t:'Sign up',h:'Opens management. Sharpens your reading',fx:{tr:'tact',men:3,fit:-4,fl:'badges'},r:'You start seeing matches in shapes.'},
 {t:'Not yet',h:'You are still a player',fx:{phy:1,fit:4},r:'You will think about it again in two years. Probably.'}]},
{id:'deeper',a:[30,34],w:12,only:['WNG','ST','MID'],t:'Half a yard gone',x:'You still see the pass. Your legs arrive a moment later. The coach suggests a deeper role.',o:[
 {t:'Reinvent yourself',h:'Fewer goals, more years',fx:{men:6,tec:2,phy:-1,tr:'tact',fl:'deep'},r:'You control games at walking pace. People call it wisdom.'},
 {t:'Do it your way',h:'Same position, until the end',fx:{mor:5,fan:4},r:'"I will know when it is time." You hope that is true.'}]},
{id:'replace',a:[31,38],w:8,t:'They have bought your replacement',x:'He is 21, cost a fortune, and has your poster on his wall.',o:[
 {t:'Teach him everything',h:'Fade with grace',fx:{tr:'mentor',mgr:10,fan:8},r:'He scores his first and points at you on the bench.'},
 {t:'Fight him for the shirt',h:'One more war',odds:s=>.2+s.phy/200,win:{r:'You are still first choice in May.',fx:{mor:14,mgr:10,fan:10}},lose:{r:'Something in your thigh goes during a sprint you did not need to win.',fx:{inj:.4,mor:-10,fit:-10}}}]},
{id:'letter',a:[18,36],w:5,t:'A letter in crayon',x:'A child in hospital has written to you. She would like a goal, please.',o:[
 {t:'Visit, and promise one',h:'No cameras',odds:s=>s.pos==='GK'||s.pos==='DEF'?.4:.6,win:{r:'You score. You run to the camera and draw her drawing in the air.',fx:{mor:14,fan:10,fame:4,g:1}},lose:{r:'The goal never comes. She says the visit was better anyway.',fx:{mor:6,men:2,fan:3}}},
 {t:'Send a signed ball',h:'You are busy',fx:{fan:1},r:'The club posts a photo of the ball.'}]},
{id:'bully',a:[17,25],w:5,t:'The joker of the squad',x:'A senior player has made one of the kitchen staff his target. Everyone laughs along.',o:[
 {t:'Tell him to stop',h:'He is popular. You may not be',odds:s=>.45+s.men/300,win:{r:'Silence. Then the captain says "He is right."',fx:{men:3,mor:6,mgr:4,fl:'stoodup'}},lose:{r:'You eat lunch alone for two months. You would do it again.',fx:{men:4,mor:-10}}},
 {t:'Laugh along',h:'Fit in',fx:{mor:-3,men:-2},r:'You see her face. You stop finding it funny.'}]},
{id:'video',a:[18,30],w:5,t:'Homework',x:'The analyst has cut four hours of your mistakes. "Optional," he says.',o:[
 {t:'Watch all of it',h:'Painful, useful',fx:{men:4,mor:-4,mgr:4},r:'You find a habit that has cost you for years.'},
 {t:'Ask for the highlights',h:'Confidence matters too',fx:{mor:6,tec:1},r:'You are really quite good, it turns out.'}]},
{id:'bigfish',a:[20,30],w:5,t:'The manager is leaving',x:s=>`Your manager is taking a job elsewhere and wants to tell the board to build the team around you before he goes.`,o:[
 {t:'Ask to be the main man',h:'Bigger role, bigger target',fx:{mor:8,fame:5,mgr:-5,fan:4,tec:1},r:'The new man arrives to find your name already on the whiteboard.'},
 {t:'Ask for a clean slate',h:'Impress the new boss from zero',fx:{mgr:9,men:2},r:'"I like that," says the new manager, shaking your hand.'}]},
// ---------- echoes (only reached through later:)
{id:'paperwork',e:1,t:'What did that contract say?',x:'A clause you never understood has let your old boot sponsor use your face for free. For six years.',o:[
 {t:'Pay lawyers to end it',h:'Costs 15% of savings',fx:{moneyPct:-.15,men:3},r:'You read everything twice from now on.'},
 {t:'Go back and study law at night',h:'Tired, never fooled again',fx:{men:5,fit:-8,fl:'studied'},r:'Your lecturer asks for a selfie. Then gives you a C.'}]},
{id:'degree',e:1,t:'The boring certificate',x:'Because you finished college, a business school offers you a place alongside your playing career.',o:[
 {t:'Take it',h:'Sets up life after football',fx:{men:3,moneyPct:.15,fl:'biz'},r:'You find your sponsor has been underpaying you. Not any more.'},
 {t:'Not now',h:'Football first',fx:{fit:5},r:'They keep your place open.'}]},
{id:'photo',e:1,t:'The video from that night',x:'Somebody has sold the footage. You are a teenager, on a table, wearing a traffic cone. A national newspaper has it.',o:[
 {t:'Laugh about it in public',h:'Own the joke',odds:s=>.4+s.fan/250,win:{r:'You turn up to training in a traffic cone. The nation loves you.',fx:{fan:12,fame:10}},lose:{r:'Your sponsor does not find it funny.',fx:{fame:4,mgr:-10,moneyPct:-.1}}},
 {t:'Apologise and move on',h:'Grown-up, dull',fx:{mgr:4,fan:-3,un:'party'},r:'By Monday it is somebody else.'}]},
{id:'cut',e:1,t:'Where did the money go?',x:'An accountant has found that your super-agent has been taking a secret slice of every deal.',o:[
 {t:'Sack him',h:'Clean start, fewer calls',fx:{men:3,mor:6,moneyPct:-.1,un2:'ag_shark',fl:'ag_pro'},r:'He says you will be nothing without him. You sleep well.'},
 {t:'Renegotiate and keep him',h:'He is a crook, but he is your crook',fx:{moneyPct:.2,tr:'merc'},r:'He pays you back and gets you a better deal. You count your fingers.'}]},
{id:'brand',e:1,t:'The small brand got big',x:'The dull little boot company is suddenly everywhere. They remember who said yes.',o:[
 {t:'Take shares',h:'Long-term money',fx:{money:3e6,fame:6},r:'The boots are still dull. You are not bothered.'},
 {t:'Ask them to kit out schools',h:'Give it away',fx:{fan:14,mor:10,money:3e5,fl:'gave'},r:'Four hundred schools. Your name is on none of the boxes.'}]},
{id:'mate',e:1,t:'Your mate from school',x:'He is standing outside the training ground in a very good coat. Or a very bad one. You cannot tell yet.',o:[
 {t:'Go and find out',h:'Five years of interest',odds:()=>.5,win:{r:'The slides worked. He hands you a cheque and insists on paying for lunch.',fx:{moneyPct:1.2,money:4e5,mor:10}},lose:{r:'He lost it all. He is sorry. You buy the lunch.',fx:{mor:-4,men:2}}}]},
{id:'label',e:1,t:'The referee remembers',x:'You are chopped down in the box. A clear penalty. The referee looks at you, and at your reputation, and waves play on.',o:[
 {t:'Explode',h:'Let him know',fx:{tr:'hothead',mgr:-6,inj:.08,fan:3},r:'Booked, then sent off. The label sticks.'},
 {t:'Get up and carry on',h:'Earn it back',fx:{men:4,fan:3},r:'It takes a year. By the end of it you get the benefit of the doubt again.'}]},
{id:'managerback',e:1,t:'A familiar voice',x:'The manager you stood up to is now in charge of your national team. He calls you himself.',o:[
 {t:'Hear him out',h:'People change',fx:{fl:'natwarm',mor:8,men:2,fame:4},r:'"You were the only one with the nerve. I want that in my team."'},
 {t:'Hang up',h:'Principles',fx:{fl:'natcold',mor:-3},r:'You will be watching the next squad announcement on television.'}]},
{id:'kidback',e:1,t:'The kid grew up',x:'The boy you bought boots for is now one of the best players in Europe. He tells every interviewer who helped him.',o:[
 {t:'Ask him to join you',h:'Play together',fx:{mor:14,fan:10,fl:'boost',fame:5},r:'He turns down more money to do it. You have never played with anyone who knows you so well.'},
 {t:'Tell him to aim higher',h:'Do it for him',fx:{men:3,mor:8,fl:'gave'},r:'He wins everything. You get a medal in the post with a note.'}]},
{id:'kidgrudge',e:1,t:'He remembers the tackle',x:'The kid you tried to frighten is 21, six foot two, and lining up against you.',o:[
 {t:'Apologise before kick-off',h:'Too late, but true',fx:{men:3,mor:4},r:'He shakes your hand. Then he destroys you, fairly.'},
 {t:'Try it again',h:'See who breaks',odds:()=>.3,win:{r:'You win the battle. Nobody in your dressing room looks at you.',fx:{mor:-4,mgr:4}},lose:{r:'You hear it before you feel it.',fx:{inj:.45,fan:-6,mor:-12,tr:'glass'}}}]},
{id:'kitman',e:1,t:'The kit man repays you',x:'You had forgotten. He has not. His nephew is chief scout at one of the biggest clubs in the world.',o:[
 {t:'Take the introduction',h:'Bigger clubs this summer',fx:{fl:'scout',mor:8},r:'They have been watching you for a month.'},
 {t:'Ask for nothing, stay in touch',h:'Friendship is enough',fx:{fan:10,mor:12},r:'He is at every game you play from now on.'}]},
{id:'ankle',e:1,t:'The ankle',x:'It has never been right since the injection. This morning you could not get down the stairs.',o:[
 {t:'Operate now',h:'Half a season gone',fx:{inj:.5,fit:12,mor:-5},r:'The surgeon asks who told you to play on it. You say nobody.'},
 {t:'Strap it up',h:'Play on. It gets no better',fx:{phy:-4,tr:'glass',mgr:5},r:'You adapt. You have lost a yard, and it is not coming back.'}]},
{id:'docout',e:1,t:'The documentary is out',x:'Episode four has you saying what you really think of the manager.',o:[
 {t:'Stand by it',h:'Honest to a fault',fx:{mgr:-20,fame:10,fan:6},r:'It is the most-watched episode. You are not in the squad.'},
 {t:'Grovel',h:'Repair the damage',fx:{mgr:-6,fame:5,mor:-6},r:'You bring him coffee for a month.'}]},
{id:'taxman',e:1,t:'A brown envelope',x:'The scheme was not clever. It was illegal. They want it back, with interest.',o:[
 {t:'Pay in full',h:'Lose 45% of your savings',fx:{moneyPct:-.45,men:2,mor:-8},r:'It hurts. It is over.'},
 {t:'Fight it in court',h:'Win big or lose bigger',odds:()=>.35,win:{r:'Case dismissed on a technicality.',fx:{fame:5,mor:8}},lose:{r:'Guilty. A suspended sentence, and every headline.',fx:{moneyPct:-.65,fan:-14,mor:-16,tr:'shady'}}}]},
{id:'ipo',e:1,t:'The 6% you could not explain',x:'Your old teammate\'s company is being sold today. You are refreshing your phone in the physio room.',o:[
 {t:'Refresh it again',h:'Nothing to do now but look',odds:s=>s.fl.biz||s.fl.studied?.7:.5,win:{r:'You read the number three times. The physio asks if you are all right.',fx:{money:6e6,mor:14}},lose:{r:'It was sold for £1. You now own 6% of nothing.',fx:{mor:-6,men:2}}}]},
{id:'fixer2',e:1,t:'The card on the table',x:'He is back. This time he mentions your family.',o:[
 {t:'Go to the police',h:'You should have gone the first time',fx:{men:4,mor:-6,tr:'honest'},r:'They have been after him for years. You are the witness they needed.'},
 {t:'Move clubs and hope',h:'Run',fx:{mor:-12,fl:'tapped',mgr:-6},r:'New city, new number. You still check the car park.'}]},
{id:'inquiry',e:1,t:'The inquiry',x:'Investigators have your bank records on the table. They let the silence do the work.',o:[
 {t:'Confess everything',h:'Long ban. A chance to come back',fx:{inj:1,fan:-25,fame:-10,mor:-20,moneyPct:-.5,tr:'shady',men:4},r:'A year out of football. You train alone, in a park, in the rain.'},
 {t:'Deny it',h:'If they can prove it, you are finished',odds:()=>.3,win:{r:'Not enough evidence. Everyone knows anyway.',fx:{fan:-15,mor:-12,tr:'shady'}},lose:{r:'They can prove it.',fx:{end:'banned'}}}]},
{id:'rivalpal',e:1,t:s=>`${s.rival.n} on the phone`,x:s=>`You are still friends. He has had an idea: the two of you, same team, one summer. Clubs would do anything for it.`,o:[
 {t:'Do it',h:'Bigger clubs, bigger stage',fx:{fl:'scout',fame:10,mor:10,fan:-4},r:'Your agents fall off their chairs.'},
 {t:'You are better as opponents',h:'Keep pushing each other',fx:{tec:2,men:3},r:'"Fine," he says. "Then I am going to destroy you." You can hear him grinning.'}]},
{id:'rivalwar',e:1,t:s=>`${s.rival.n} has a book out`,x:'There is a whole chapter about you. The title is "The Coward".',o:[
 {t:'Answer on the pitch',h:'Next time you meet',odds:s=>.35+(s.ovr-s.rival.o)/50,win:{r:'You score the winner and hand him your shirt to sign.',fx:{fame:14,fan:14,mor:14,tr:'clutch'}},lose:{r:'He scores the winner. Second edition, extra chapter.',fx:{mor:-14,fame:4,tr:'haunted'}}},
 {t:'Call him and end it',h:'You were seventeen',fx:{men:4,mor:8,fan:-2},r:'He is quiet for a long time. "I never even liked that handshake."'}]},
];
const EVM=Object.fromEntries(EV.map(e=>[e.id,e]));
const FOCUS=[
 {k:'tec',t:'Sharpen your technique',h:'Skill grows most. Average fatigue'},
 {k:'phy',t:'Live in the gym',h:'Body grows most. Drains fitness'},
 {k:'men',t:'Study the game',h:'Mind grows most. Manager approves'},
 {k:'rest',t:'Rest and recover',h:'Fitness and morale up, slower growth'},
 {k:'fame',t:'Build your profile',h:'Fame, fans and cash, slower growth'}];
// big moments: [situation, [option, hint, attribute, difficulty, glory]]
const MOM={
A:[['The ball drops to you on the edge of the box. 89th minute. Everything slows down.',[['Hit it first time','Pure technique, spectacular','tec',.1,2],['Take a touch and pick your corner','Cool head','men',0,1],['Drive at the defender','Power through','phy',.03,1]]],
 ['Penalty. Last kick. Sixty thousand people have stopped breathing.',[['Chip it down the middle','Legend or laughing stock','men',.2,3],['Smash it into the roof of the net','No finesse','phy',.02,1],['Place it low to the corner','The way you practised it','tec',-.04,1]]],
 ['You are through on goal with a teammate free to your left.',[['Go alone','Your story','tec',.08,2],['Square it','The right pass','men',-.06,0],['Round the keeper','Needs legs','phy',.08,2]]]],
M:[['Free kick, 25 yards, level game, stoppage time.',[['Up and over the wall','The one from the training ground','tec',.12,2],['Whip it on to a head','Percentages','men',-.03,1],['Under the wall, hard','They might jump','phy',.05,2]]],
 ['You win it in midfield. Their whole team is up the pitch.',[['Carry it yourself, all the way','Seventy yards','phy',.1,2],['The defence-splitting pass','You are the only one who sees it','tec',.06,2],['Slow it down, keep the ball','Control the game','men',-.05,0]]]],
D:[['Their best player is running at you. There is no one behind you except the keeper.',[['Slide in','Win it or see red','phy',.08,2],['Stand him up','Make him decide','men',-.03,1],['Nick it off his toe','Perfect timing needed','tec',.04,1]]],
 ['Last-minute corner. The manager waves you forward.',[['Attack the ball','Nobody is stopping you','phy',.05,2],['Lose your marker','Clever run','men',.03,2],['Hang back for the rebound','Technique on the volley','tec',.1,3]]]],
K:[['Penalty against you. He has scored his last eleven.',[['Go early, go full stretch','Commit','phy',.05,2],['Read his hips and wait','Nerve','men',.02,2],['Do what the notes say','You studied him all week','tec',.04,1]]],
 ['One on one. He is bearing down and he is fast.',[['Rush out and spread yourself','Brave','phy',.03,1],['Hold your line','Make him think','men',.02,1],['Sweep it clear outside the box','Outrageous if it works','tec',.12,3]]]]};
