(function(root){
const seen=(s,id)=>(s.backlog||[]).some(l=>l.who===id);
const clue=(s,k)=>(s.clues||[]).includes(k);
const chapter=(s,i)=>(s.visited||[]).includes(i);
const ended=(s,a)=>(s.node==='epilogue'&&s.ending)||Object.keys(a||{}).length>0;
const people=[
 {id:'rabbit',name:'兔子',serial:'R—301',role:'301的新住户',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/rabbit.png',portrait:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/rabbit-wary.png',quote:'先把我亲耳听见的，和别人告诉我的分开。',met:()=>true,hint:'她从故事开始就在你的视角里。',facts:[
  {id:'rabbit-home',label:'身份与房号',text:'刚住进旧公寓301。她还不熟悉楼内规矩，听到了有关三楼的传言。',when:()=>true},
  {id:'rabbit-door',label:'第一次核对',text:'曾到201门口询问声音，听见了住户的直接回应。门没有打开，原因尚不能据此确定。',when:s=>clue(s,'door')},
  {id:'rabbit-room',label:'房间里的经历',text:'回房后经历了异常影像与装置变化。经历已经发生，具体成因仍有待调查。',when:s=>chapter(s,3)},
  {id:'rabbit-record',label:'留下的选择',text:'她最终会决定申请复核、继续暂缓或带副本离开。不同选择保存在已体验的结局里。',when:ended},
  {id:'rabbit-origin',label:'更早的经历',text:'',when:()=>false,future:true}
 ]},
 {id:'fox',name:'狐狸',serial:'F—01',role:'楼内记录的核查者',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/fox.png',portrait:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/fox.png',quote:'我能告诉你我看见了什么。至于为什么，还得核对。',met:s=>seen(s,'狐狸')||s.choices.length>0,hint:'与狐狸交谈后，人物页将展开。',facts:[
  {id:'fox-meet',label:'已知接触',text:'熟悉公寓楼道，参与记录与核查。会引导兔子区分现场观察和后来加入的解释。',when:s=>seen(s,'狐狸')||s.choices.length>0},
  {id:'fox-darkroom',label:'与暗房的联系',text:'曾向乌鸦博士索要整张影像。他需要的材料，不只是影像中最引人注意的一小块。',when:s=>chapter(s,2)},
  {id:'fox-clock',label:'时序上的疑问',text:'对校准与钟声的先后提出疑问：钟还没响，校准为何已经启动？这是待核问题，不是原因定论。',when:s=>clue(s,'clock')},
  {id:'fox-status',label:'处置与依据',text:'301的停用、复接与核查状态需要分别登记。已有处置不能自动证明异常的原因。',when:s=>clue(s,'suspension')||chapter(s,5)},
  {id:'fox-intent',label:'未说明的动机',text:'',when:()=>false,future:true}
 ]},
 {id:'crow',name:'乌鸦博士',serial:'C—DR',role:'暗房中的影像处理者',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/crow.png',portrait:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/portraits/crow.png',quote:'整张影像，也需要留下来源和边缘。',met:s=>chapter(s,2)||seen(s,'乌鸦博士'),hint:'进入暗房相关情节后，人物页将展开。',facts:[
  {id:'crow-room',label:'出现地点',text:'在暗房处理影像。显影还没有完成时，不能把未显出的部分直接当作不存在。',when:s=>chapter(s,2)},
  {id:'crow-negative',label:'完整显影',text:'可以索取完整显影版本与上下文。完整影像仍需要解释，并不会自动支持观看者的每一种判断。',when:s=>clue(s,'negative')},
  {id:'crow-custody',label:'影像保管',text:'影像的原件、副本和经手关系可以被追问。保管关系是一条调查线索，不意味着已经证实谁修改过材料。',when:s=>clue(s,'custody')},
  {id:'crow-301',label:'关于301的意见',text:'在301线路和复接的讨论中出现。其意见仍需和设备记录、住户回应一起核对。',when:s=>(s.watched||[]).includes('clockFilm')||chapter(s,5)},
  {id:'crow-purpose',label:'真正目的',text:'',when:()=>false,future:true}
 ]},
 {id:'sheep',name:'201住户',serial:'S—201',role:'201的绵羊住户',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg',portrait:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg',quote:'门后的回应，要和门外的猜测分开记录。',met:s=>clue(s,'door')||clue(s,'reply201'),hint:'到201直接核对住户回应后展开。',facts:[
  {id:'sheep-home',label:'身份与住处',text:'201的住户是一位绵羊。她是兔子核对声音时可以直接询问的当事人。',when:s=>clue(s,'door')||clue(s,'reply201')},
  {id:'sheep-answer',label:'门后的回应',text:'曾对兔子的询问作出回应，也提到已经安排查看。是否开门不能单独证明异常来源。',when:s=>clue(s,'door')},
  {id:'sheep-list',label:'维护预排中的名字',text:'维护预排表中可见“201 绵羊”及“人工保留”标记。名字和标记不能单独确定责任。',when:s=>clue(s,'schedule')},
  {id:'sheep-second',label:'再次核对',text:'在后续回应中说到“是我给的，昨天”等话语。需要保留对话上下文，不能只取一句来补全故事。',when:s=>clue(s,'reply201')},
  {id:'sheep-responsibility',label:'异常责任',text:'',when:()=>false,future:true}
 ]}
];
const cards=[
 ...people.map(p=>({id:'person-'+p.id,category:'people',title:p.name,subtitle:p.role,image:p.image,type:'人物档案',person:p.id,hint:p.hint,when:p.met,text:'翻开人物档案，查看已经认识的事实、尚未展开的记录，以及仍未确定的疑问。'})),
 ...Object.entries({notice:['公告原句','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/cover.jpg','核对公告原句后收录。'],door:['201门后回应','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg','直接询问201住户后收录。'],negative:['完整显影与上下文','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/crow.jpg','取得完整显影材料后收录。'],custody:['影像经手记录','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/crow.jpg','调查影像的保管关系后收录。'],schedule:['本夜维护预排','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/maintenance.jpg','查看维护预排表后收录。'],reply201:['201再次回应','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/door.jpg','再次向201核对说法后收录。'],clock:['校准与钟声时序','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/fox.jpg','核对时间登记后收录。'],suspension:['301状态登记','https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/device.jpg','追问301处置依据后收录。']}).map(([id,[title,image,hint]])=>({id:'evidence-'+id,category:'evidence',title,subtitle:'可回查的调查材料',type:'证物与记录',image,hint,evidence:id,when:s=>clue(s,id),text:'已在调查中取得的记录。材料的来源、完整性与解释需要分别保留。'})),
 {id:'place-hall',category:'places',title:'三楼走廊',subtitle:'传言经过的地方',type:'地点',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/hall.jpg',hint:'进入旧公寓后收录。',when:s=>chapter(s,0),text:'201的门、楼梯与墙内声响在这里相遇。听见声音的位置，不一定就是声源的位置。'},
 {id:'place-darkroom',category:'places',title:'暗房',subtitle:'照片还在显影',type:'地点',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/office.jpg',hint:'抵达暗房情节后收录。',when:s=>chapter(s,2),text:'影像在这里逐渐显出。完整画面、拍摄时间与经手关系，都是可以继续核对的线索。'},
 {id:'place-301',category:'places',title:'301房间',subtitle:'兔子的住处',type:'地点',image:'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/room.jpg',hint:'经历房间相关片段后收录。',when:s=>chapter(s,3),text:'兔子回到的房间。异常经历与装置状态将引出后续的维护与停用调查。'},
 ...['review','dispute','hold','leave'].map((id,i)=>({id:'ending-'+id,category:'endings',ending:id,title:['未盖章的白昼','两份登记','被保留的一夜','带走底片的人'][i],subtitle:'一页已经走过的结局',type:'结局藏页',image:id==='leave'?'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/hall.jpg':id==='hold'?'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/device.jpg':'https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/end.jpg',hint:'抵达这条结局后收录。',when:(s,a)=>Boolean(a&&a[id]),text:['保留完整材料，以待核问题申请复核。','复核申请与此前流传的版本之间，仍有需要解释的缺口。','延续暂缓处置，同时保留还没有答案的问题。','带着副本离开，把重新解释的可能保留下来。'][i]}))
];
function discovered(s,a={}){return {facts:people.flatMap(p=>p.facts.filter(f=>f.when(s,a)).map(f=>f.id)),cards:cards.filter(c=>c.when(s,a)).map(c=>c.id)};}
function merge(memory,s,a={}){const now=discovered(s,a);return {facts:[...new Set([...(memory?.facts||[]),...now.facts])],cards:[...new Set([...(memory?.cards||[]),...now.cards])],read:[...new Set(memory?.read||[])]};}
function fieldView(personId,known){const p=people.find(p=>p.id===personId);return p.facts.map(f=>({id:f.id,label:f.label,unlocked:known.includes(f.id),future:Boolean(f.future),text:known.includes(f.id)?f.text:null}));}
const api={people,cards,discovered,merge,fieldView};if(typeof module!=='undefined')module.exports=api;root.JournalModel=api;
})(typeof window==='undefined'?globalThis:window);
