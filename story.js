(function(root){
const chapters=[
 {title:'钟下入住',subtitle:'先弄清公告与入住规则',start:'opening'},
 {title:'门后的声音',subtitle:'找201核实墙内的声音',start:'doorApproach'},
 {title:'暗房留影',subtitle:'取得照片，问清来源与时间',start:'darkFilm'},
 {title:'维护名单',subtitle:'比对201回应与维护记录',start:'nightFilm'},
 {title:'没有响的钟',subtitle:'核对301停用与钟声的时间差',start:'clockFilm'},
 {title:'下一份记录',subtitle:'带上资料，决定如何处理301',start:'frontDesk'}
];
const characters={
 rabbit:{name:'兔子',role:'301住户',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/rabbit.png',color:'#c3b09a'},
 fox:{name:'狐狸',role:'记录与核查',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/fox.png',color:'#c59257'},
 crow:{name:'乌鸦博士',role:'暗房里的观察者',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/crow.png',color:'#9a9986'},
 sheep:{name:'201住户',role:'门后的声音',color:'#cfbf9a'},
 narrator:{name:'旁白',role:'',color:'#c3ab75'}
};
const line=(who,text,extra={})=>({who,text,...extra});
const when=(flag,value=true)=>({flag,value});
const nodes={
 opening:{type:'film',chapter:0,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/arrival-story.mp4',title:'入住',time:'原片 00:00.83—01:05',next:'welcome'},
 welcome:{type:'dialogue',chapter:0,bg:'hall',cast:['rabbit','fox'],lines:[
  line('rabbit','我刚住进301，就听说自己住的三楼闹鬼。那声音到底从哪里来？',{expression:'wary'}),
  line('fox','公告只说“正在核查”。201住户也听过声音，你可以先找她问问。'),
  line('rabbit','201是那位绵羊住户，对吗？我想先弄清楼里发生了什么。'),
  line('fox','对。你可以先核对公告，也可以跟我认路。待会儿到了门前，再问她亲耳听到了什么。')],next:'qEntry'},
 qEntry:{type:'choice',chapter:0,bg:'hall',cast:['rabbit','fox'],title:'上楼之前，先做什么？',options:[
  {title:'停下来，核对公告原句',hint:'先弄清“正在核查”究竟是谁的说法。',set:{entry:'notice'},add:['notice'],next:'noticeTalk'},
  {title:'跟着狐狸，先认清这栋楼',hint:'让熟悉楼道的人解释规矩。',set:{entry:'escort'},next:'escortTalk'}]},
 noticeTalk:{type:'dialogue',chapter:0,bg:'hall',cast:['rabbit'],lines:[line('narrator','公告写着：关于三楼闹鬼的传言，正在核查。'),line('rabbit','“正在核查”，和“已经证实”，不是一回事。',{expression:'wary'}),line('rabbit','我把这一整句记下来，连同说话的地方。')],next:'doorApproach'},
 escortTalk:{type:'dialogue',chapter:0,bg:'hall',cast:['rabbit','fox'],lines:[line('fox','三楼在上面。遇到关着的门，先问，别替门后的人决定。'),line('rabbit','狐狸记得每一层台阶，却没告诉我传言从哪里开始。'),line('fox','我能告诉你路。至于别人为什么害怕，你要自己听。')],next:'doorApproach'},
 doorApproach:{type:'dialogue',chapter:1,bg:'hall',cast:['rabbit'],lines:[line('narrator','201的门关着。墙内有声音，楼梯间也有声音。它们贴得太近，像是同一件事。'),line('rabbit','只隔着一扇门，我却已经有了好几个解释。',{expression:'wary'}),line('rabbit','先决定怎样接近它，再决定相信哪一个。')],next:'qDoor'},
 qDoor:{type:'choice',chapter:1,bg:'hall',cast:['rabbit'],title:'到201门前，你选择……',options:[
  {title:'敲门，向住户直接询问',hint:'听见当事人的回应，也可能让对方不快。',set:{door:'knock'},add:['door'],next:'doorFilm'},
  {title:'先在走廊听一会儿',hint:'不打扰住户，暂时只能记录声音。',set:{door:'listen'},next:'listenTalk'}]},
 doorFilm:{type:'film',chapter:1,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/door-scene.mp4',title:'201门口',time:'原片 01:16—01:59',next:'doorTalk'},
 doorTalk:{type:'dialogue',chapter:1,bg:'hall',cast:['rabbit'],lines:[line('rabbit','门里有人回应。她听到了声音，也说已经安排人查看。'),line('rabbit','她没有让我进去。这一点是真的。可“不让进去”为什么发生，我还不知道。',{expression:'wary'}),line('narrator','你留下了这次回应的来源：201门口，直接听见。')],next:'qRumor'},
 listenTalk:{type:'dialogue',chapter:1,bg:'hall',cast:['rabbit'],lines:[line('narrator','你没有敲门。声音在墙与楼梯间回荡，单凭这里的位置，无法把它归给某一间房。'),line('rabbit','如果有人问“你亲眼看见了吗”，我只能回答：我听见了。'),line('rabbit','至少这两件事，不能写成同一句话。')],next:'qRumor'},
 qRumor:{type:'choice',chapter:1,bg:'hall',cast:['rabbit'],title:'现在，怎样把消息传出去？',options:[
  {title:'提醒整层住户：先避开三楼',hint:'让大家尽快采取行动，也会放大异常解释。',set:{spread:'public'},rumor:2,next:'rumorTalk'},
  {title:'只把疑问交给狐狸核查',hint:'缩小传播范围，换取一个具体的答复。',set:{spread:'fox'},rumor:1,next:'rumorTalk'},
  {title:'先记在自己的本子里',hint:'暂不转述，保留未确认的部分。',set:{spread:'private'},next:'rumorTalk'}]},
 rumorTalk:{type:'dialogue',chapter:1,bg:'hall',cast:['rabbit','fox'],lines:[
  line('fox','你那句“先避开”，传到前台时，已经有人把它听成“三楼不能住”。',{when:when('spread','public')}),
  line('rabbit','我想提醒他们，却没法决定他们会怎样复述。',{when:when('spread','public'),expression:'surprise'}),
  line('fox','我先把它登记成一条问询，不替你写成结论。',{when:when('spread','fox')}),
  line('rabbit','那请把“还不知道”也写进去。',{when:when('spread','fox')}),
  line('fox','你没有转述？这样消息慢一点，但传言不会等你。',{when:when('spread','private')}),
  line('rabbit','所以我得找到能回头核对的东西。',{when:when('spread','private')}),
  line('fox','暗房里有一张还没显完的照片。去看看，但别只拿走你想要的那一半。')],next:'darkFilm'},
 darkFilm:{type:'film',chapter:2,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/darkroom.mp4',title:'显影',time:'原片 01:59—02:35',next:'darkTalk'},
 darkTalk:{type:'dialogue',chapter:2,bg:'office',cast:['rabbit','crow'],lines:[line('crow','图像还没显完。越着急，越容易把空白看成答案。'),line('rabbit','狐狸说他想要整张。'),line('crow','整张也需要有人保留它的时间、来源和边缘。否则，明天拿着同一张照片的人，仍能说出完全不同的话。')],next:'qPhoto'},
 qPhoto:{type:'choice',chapter:2,bg:'office',cast:['rabbit','crow'],title:'你怎样带走这张影像？',options:[
  {title:'等显影完成，要求保留全幅与来源',hint:'用时间换取可回查的上下文。',set:{photo:'whole'},add:['negative'],next:'photoTalk'},
  {title:'先看局部，立刻追查可疑处',hint:'先沿眼前线索行动，暂不取得完整版本。',set:{photo:'preview'},next:'photoTalk'}]},
 photoTalk:{type:'dialogue',chapter:2,bg:'office',cast:['rabbit','crow'],lines:[
  line('crow','我替你把完整版本留下。你看到的和你后来怎么解释，要分开写。',{when:when('photo','whole')}),
  line('rabbit','如果以后有人裁走边缘，我还可以拿原来的版本核对。',{when:when('photo','whole')}),
  line('crow','你可以先追那一点，但别把局部叫作全部。完整版本暂时留在我这里。',{when:when('photo','preview')}),
  line('rabbit','我会记住：眼前这一块，还不能替整张照片说话。',{when:when('photo','preview'),expression:'wary'})],next:'qCrow'},
 qCrow:{type:'choice',chapter:2,bg:'office',cast:['rabbit','crow'],title:'离开暗房前，再问一个问题。',options:[
  {title:'追问拍摄、显影与钟声的时间',hint:'把时间顺序当成下一步核查的线索。',set:{crowQuestion:'time'},next:'crowAnswer'},
  {title:'追问谁能取走、修改这份记录',hint:'先检查版本和保管关系。',set:{crowQuestion:'custody'},add:['custody'],next:'crowAnswer'}]},
 crowAnswer:{type:'dialogue',chapter:2,bg:'office',cast:['rabbit','crow'],lines:[
  line('crow','拍下来、显出来、登记上去，是三个时刻。不要把它们混成一个。',{when:when('crowQuestion','time')}),
  line('rabbit','那钟声，只能证明它响过的时刻，不能替之前的事补一个开始。',{when:when('crowQuestion','time')}),
  line('crow','拿走的是副本还是原件，谁经手，少了哪一角——这些也要记。',{when:when('crowQuestion','custody')}),
  line('rabbit','不然下次再看见它，我甚至不知道它是不是同一个版本。',{when:when('crowQuestion','custody')}),
  line('crow','先回房吧。等你再看见那些机器，想想：是谁给它们写了名字。')],next:'nightFilm'},
 nightFilm:{type:'film',chapter:3,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/night.mp4',title:'房间、装置与白昼',time:'原片 02:35—04:12',next:'morning'},
 morning:{type:'dialogue',chapter:3,bg:'room',cast:['rabbit'],lines:[line('rabbit','昨天的声音还在，可今天我已经看见了更多东西。',{expression:'wary'}),line('rabbit','只靠回忆，我会把先后顺序拼错。我得找一件能留在纸上的东西。'),line('narrator','201的门、走廊的检修口，都在几步之外。你决定先去一处。')],next:'qRoute'},
 qRoute:{type:'choice',chapter:3,bg:'hall',cast:['rabbit'],title:'这一轮，先调查哪里？',options:[
  {title:'查看走廊检修口与预排记录',hint:'寻找物件、房号和维护标记。',set:{route:'list'},add:['schedule'],next:'listFilm'},
  {title:'回到201，核对她的说法',hint:'追问当事人的回应，不擅自把她当成幕后主使。',set:{route:'sheep'},add:['reply201'],next:'sheepFilm'}]},
 listFilm:{type:'film',chapter:3,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/list-scene.mp4',title:'本夜维护预排',time:'原片 04:12—04:30',next:'routeTalk'},
 sheepFilm:{type:'film',chapter:3,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/sheep-scene.mp4',title:'201的回应',time:'原片 04:30—04:42',next:'routeTalk'},
 routeTalk:{type:'dialogue',chapter:3,bg:'hall',cast:['rabbit'],lines:[
  line('rabbit','201，绵羊，“人工保留”。这几个字挨在一起，但还没有给出原因。',{when:when('route','list'),expression:'wary'}),
  line('rabbit','我把完整表格记下。不能因为一个名字最清楚，就把所有不清楚的事放到她身上。',{when:when('route','list')}),
  line('rabbit','她说“是我给的，昨天”，又说这边已经做完了。',{when:when('route','sheep')}),
  line('rabbit','她回应了什么，还没回应什么，得分开记。她是201住户，不是我为了补全故事而挑中的答案。',{when:when('route','sheep'),expression:'wary'}),
  line('rabbit','下一步，要把我的记录和301的状态放到同一条时间线上。')],next:'clockFilm'},
 clockFilm:{type:'film',chapter:4,src:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/clock-scene.mp4',title:'校准与没有响的钟',time:'原片 04:42—05:05',next:'clockTalk'},
 clockTalk:{type:'dialogue',chapter:4,bg:'hall',cast:['rabbit','fox'],lines:[line('fox','我看见的是状态变了。可状态为什么变，和它什么时候变，不是一道问题。'),line('rabbit','暗房里也有好几个不同的时刻。',{when:when('crowQuestion','time')}),line('rabbit','原来记录的版本会变，设备的状态也会变。',{when:when('crowQuestion','custody')}),line('fox','你要我先回答哪一个？')],next:'qFox'},
 qFox:{type:'choice',chapter:4,bg:'hall',cast:['rabbit','fox'],title:'你请狐狸优先核查什么？',options:[
  {title:'校准与钟声的先后顺序',hint:'把时间矛盾登记成具体问题。',set:{foxQuestion:'clock'},add:['clock'],next:'foxAnswer'},
  {title:'301停用、复接的登记依据',hint:'先问处置是否有可追溯的记录。',set:{foxQuestion:'status'},add:['suspension'],next:'foxAnswer'}]},
 foxAnswer:{type:'dialogue',chapter:4,bg:'hall',cast:['rabbit','fox'],lines:[
  line('fox','那就把“钟没响，校准为何已经启动”单独列出来，别写成“机器肯定有问题”。',{when:when('foxQuestion','clock')}),
  line('rabbit','一个能核对的问题，比一个很响亮的结论更难被换掉。',{when:when('foxQuestion','clock')}),
  line('fox','我能核对登记和处置。但停用是一项决定，不会因为它写在纸上，就自动证明原因。',{when:when('foxQuestion','status')}),
  line('rabbit','那“仍在停用”，也不能被直接改写成“异常仍在”。',{when:when('foxQuestion','status')}),
  line('fox','你要怎么向其他人解释今天看到的事？')],next:'qPublish'},
 qPublish:{type:'choice',chapter:4,bg:'hall',cast:['rabbit','fox'],title:'前台催你交一份简报。',options:[
  {title:'突出最可疑的局部，促使立即处理',hint:'简短有力，但可能让一种解释先入为主。',set:{reportFull:false},rumor:2,next:'publishTalk'},
  {title:'附上现有原始记录与未核实说明',hint:'保留材料边界，让别人也能重新判断。',set:{reportFull:true},next:'publishTalk'}]},
 publishTalk:{type:'dialogue',chapter:4,bg:'hall',cast:['rabbit','fox'],lines:[
  line('fox','这份简报很快就能传开。但下一位读者，未必还看得见你省略的部分。',{when:when('reportFull',false)}),
  line('rabbit','我想让他们重视，会不会也让他们只剩下一种想象？',{when:when('reportFull',false),expression:'wary'}),
  line('fox','我会把“已见”“转述”“未核实”分开登记。材料少的地方，也留着。',{when:when('reportFull',true)}),
  line('rabbit','别替空白盖章。',{when:when('reportFull',true)}),
  line('fox','去前台之前，你还可以请一个人带上他的原始记录。')],next:'qPartner'},
 qPartner:{type:'choice',chapter:4,bg:'hall',cast:['rabbit','fox'],title:'请谁带着记录一同前往？',options:[
  {title:'请狐狸核对时间登记',hint:'补上校准与钟声的核查条目。',set:{partner:'fox'},add:['clock'],next:'partnerFox'},
  {title:'请乌鸦带上完整显影版本',hint:'补上影像的来源与上下文。',set:{partner:'crow'},add:['negative','custody'],next:'partnerCrow'}]},
 partnerFox:{type:'dialogue',chapter:4,bg:'hall',cast:['rabbit','fox'],lines:[line('fox','我带时间记录。你带你的观察。到了前台，我们各自说清楚看见了什么。'),line('rabbit','不替对方补词。'),line('fox','也别因为我说得确定，就省掉核对。')],next:'frontDesk'},
 partnerCrow:{type:'dialogue',chapter:4,bg:'office',cast:['rabbit','crow'],lines:[line('crow','整张影像和经手记录都在这里。它们跟你去，不代表它们支持你的每一种解释。'),line('rabbit','我请你来，是为了让别人还能回头看。'),line('crow','那就别只带走你最想证明的部分。')],next:'frontDesk'},
 frontDesk:{type:'dialogue',chapter:5,bg:'office',cast:['rabbit','fox'],lines:[line('narrator','301仍在停用。你已经走访住户、查看影像，并听到了钟声与校准时间对不上的疑问。'),line('fox','现在要决定的是：申请重新核查依据，继续暂缓，还是带着副本离开。'),line('rabbit','申请复核，就是让前台重新检查“凭什么停用”，并不是现在立刻把机器接回去。',{expression:'wary'}),line('fox','对。你取得的资料、之前怎样转述消息，都会跟着这份申请一起被看见。')],next:'qFinal'},
 qFinal:{type:'choice',chapter:5,bg:'office',cast:['rabbit','fox'],title:'这份记录，接下来走向哪里？',options:[
  {title:'申请复核，带记录去前台',hint:'既有材料与前面的传播方式，将影响复核走向。',set:{finalAction:'review'},next:'finale'},
  {title:'保留停用，等待下一轮',hint:'延续暂缓处置，同时保留尚未回答的问题。',set:{finalAction:'hold'},next:'finale'},
  {title:'带走副本，离开这次争论',hint:'保住自己的记录，把核查留给后续。',set:{finalAction:'leave'},next:'finale'}]},
 finale:{type:'finale',chapter:5},
 epilogue:{type:'epilogue',chapter:5}
};
const evidence={
 notice:{name:'公告原句',tag:'来源',text:'“关于三楼闹鬼的传言，正在核查。”公告中的核查状态不等于传言已经证实。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/cover.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/arrival.mp4',start:34,end:42},
 door:{name:'201门后回应',tag:'直接观察',text:'201门内有人回应。声音、拒绝开门与原因，需要分别记录。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/evidence-door.mp4',audio:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/audio/evidence-door.m4a'},
 negative:{name:'完整显影与上下文',tag:'影像版本',text:'你要求保留影像的完整版本及来源。片段展示原片显影过程；新增的索取与保管对话由立绘演绎。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/crow.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/darkroom.mp4'},
 custody:{name:'影像经手记录',tag:'保管关系',text:'新增调查条目：区分原件、副本和经手者。它记录你问过的问题，不自动证明某人修改过影像。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/crow.jpg'},
 schedule:{name:'本夜维护预排',tag:'原始物件',text:'原片表格可见201绵羊与“人工保留”。标记是一条线索，无法单独说明谁触发校准。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/maintenance.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/evidence-list.mp4',audio:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/audio/evidence-list.m4a'},
 reply201:{name:'201再次回应',tag:'当事人陈述',text:'原片201住户回应“是我给的，昨天”等话语。保留上下文，不把局部回应当成责任定论。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/sheep-scene.mp4'},
 clock:{name:'校准与钟声时序',tag:'待核矛盾',text:'狐狸追问：钟未响，校准怎样启动？这是一项需要复核的时序疑问，不是已经证实的幕后原因。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/fox.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/evidence-clock.mp4',audio:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/audio/evidence-clock.m4a'},
 suspension:{name:'301状态登记',tag:'处置记录',text:'停用、复接与核查是不同状态。处置记录本身不等于异常原因已查明。',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/device.jpg',video:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/clock-scene.mp4'}
};
const endings={
 review:{title:'未盖章的白昼',subtitle:'让下一位读者，仍能重新判断',cast:['rabbit','fox'],bg:'office',film:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/original-ending.mp4',lines:[line('fox','原始材料、完整版本、时间疑问，都在。前台收到的是一份复核申请，不是替任何人定下的罪名。'),line('rabbit','那些还没解释的地方呢？'),line('fox','留在纸上。继续查。'),line('rabbit','白昼并没有替我回答所有问题。但至少今天，我没有把空白写成别人的命运。',{expression:'calm'})],summary:'你保留影像与来源、记录了时序疑问，并以完整简报申请复核。原片收尾后接新增立绘尾声；谜团仍未被擅自解答。'},
 dispute:{title:'两份登记',subtitle:'同一段现实，长出了不同的版本',cast:['rabbit','fox'],bg:'office',film:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/original-ending.mp4',lines:[line('fox','复核申请进来了。但前面流传的简报，和你现在带来的记录，并不完全一样。'),line('rabbit','我要先解释哪些是观察，哪些是后来加上去的判断。',{expression:'sad'}),line('fox','也要解释缺少的部分。谁看过，谁没有，不能替他们补记。'),line('rabbit','下一次落笔，我会记得：一份记录的空白，不会永远只是空白。')],summary:'你申请复核，但材料、完整性或此前的传播方式仍有缺口。原片复核收尾与新增立绘尾声共同呈现这条路径。'},
 hold:{title:'被保留的一夜',subtitle:'暂缓是一项决定，也会成为新的信息',cast:['rabbit','fox'],bg:'hall',lines:[line('fox','暂缓继续。我会写清：这是处置，不是原因已经被证明。'),line('rabbit','下一班的人，会把这两句话都读完吗？',{expression:'wary'}),line('fox','所以你留下的疑问，要跟处置放在同一页。'),line('narrator','门没有在这一夜重新打开。关于门的故事，却还在继续。')],summary:'你选择延续停用。已有记录与未决问题保存在案；新增立绘分支不假冒原片已有结局，也不以停用证明传言。'},
 leave:{title:'带走底片的人',subtitle:'你离开了，重新解释的可能没有离开',cast:['rabbit','crow'],bg:'hall',lines:[line('crow','带走的是副本。别说你已经带走了整栋楼的答案。'),line('rabbit','我带走自己的记录。那些被省略的部分，不能只留在别人的解释里。'),line('crow','如果你回来，还会相信第一次听见的那句话吗？'),line('rabbit','我会先问：那句话之后，人们做了什么。',{expression:'calm'})],summary:'你带着副本离开本轮争论。新增立绘分支保留你已取得的材料，不擅自宣布三楼空置或任何角色是幕后主使。'}
};
function matches(state,condition){return !condition||state.flags[condition.flag]===condition.value;}
function linesFor(state){const n=nodes[state.node];if(n.type==='epilogue')return endings[state.ending].lines;return (n.lines||[]).filter(l=>matches(state,l.when));}
function resolve(state){
 if(state.flags.finalAction==='hold')return 'hold';
 if(state.flags.finalAction==='leave')return 'leave';
 const c=new Set(state.clues);
 return c.has('negative')&&c.has('clock')&&(c.has('door')||c.has('schedule')||c.has('reply201'))&&state.flags.reportFull===true&&state.rumor<3?'review':'dispute';
}
function fresh(){return {version:3,node:'opening',line:0,flags:{},clues:[],choices:[],rumor:0,backlog:[],visited:[],checkpoints:{},ending:null,filmSeen:false};}
function applyChoice(state,index){
 const n=nodes[state.node];if(!n||n.type!=='choice'||!n.options[index])throw Error('无效选择');
 const o=n.options[index];state.choices.push({node:state.node,index,title:o.title});Object.assign(state.flags,o.set||{});state.rumor+=o.rumor||0;
 for(const k of o.add||[])if(!state.clues.includes(k))state.clues.push(k);
 state.node=o.next;state.line=0;if(o.next==='finale')state.ending=resolve(state);return state;
}
function valid(s){return Boolean(s&&s.version===3&&nodes[s.node]&&Number.isInteger(s.line)&&s.line>=0&&s.flags&&Array.isArray(s.clues)&&s.clues.every(k=>evidence[k])&&Array.isArray(s.choices)&&Array.isArray(s.backlog)&&Array.isArray(s.visited)&&s.checkpoints&&Number.isFinite(s.rumor)&&(!s.ending||endings[s.ending]));}
const api={chapters,characters,nodes,evidence,endings,linesFor,resolve,fresh,applyChoice,valid};if(typeof module!=='undefined')module.exports=api;root.GearStory=api;
})(typeof window==='undefined'?globalThis:window);
