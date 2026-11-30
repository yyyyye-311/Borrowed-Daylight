let switchingScene=false,pendingFilmPlay=null,volumeFrame=0;
function fadeVolume(media,target,ms=650){if(!media)return;const from=media.volume,begin=performance.now();function frame(t){if(!media.isConnected)return;const k=Math.min(1,(t-begin)/ms);media.volume=Math.max(0,Math.min(1,from+(target-from)*k));if(k<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
function cinematicChange(build,{entry=false}={}){
 if(switchingScene)return;
 switchingScene=true;syncDialogueMusic();clearTimers();
 const token=++animationToken,veil=$('transition');
 const motion=prefs.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 veil.classList.remove('clearing');veil.classList.toggle('entry-veil',entry);
 veil.classList.toggle('still',!motion);veil.classList.add('fog-veil','on');
 document.querySelector('.dialogue-wrap')?.classList.add('soft-out');fadeVolume($('cg'),0,motion?800:1);
 setTimeout(()=>{
  if(token!==animationToken)return;
  pauseAll();pendingFilmPlay=null;build();let revealing=false;
  const reveal=()=>{
   if(token!==animationToken||revealing)return;revealing=true;veil.classList.add('clearing');
   const play=pendingFilmPlay;pendingFilmPlay=null;if(play)play();
   setTimeout(()=>{if(token!==animationToken)return;veil.classList.remove('on','clearing','entry-veil');switchingScene=false;syncDialogueMusic();if(auto)scheduleAuto()},motion?1000:70);
  };
  const movie=$('cg');
  if(movie&&movie.readyState<2){movie.addEventListener('loadeddata',reveal,{once:true});setTimeout(reveal,1800)}
  else requestAnimationFrame(reveal);
 },motion?1050:80);
}
const worldCards=[
 {no:'01',title:'你是谁，住在哪里？',text:'你是刚住进301的兔子。201住着绵羊。狐狸熟悉楼内记录，乌鸦博士在暗房处理影像。你对这栋公寓的规矩还不熟悉。'},
 {no:'02',title:'楼里正在发生什么？',text:'“三楼闹鬼”的传言正在流传，公告说还在核查。你将看到维护装置、房号和停用登记。“维护”是楼内的检查处理流程；“停用”是暂时暂停相关线路，恢复连接要另行确认。装置的全部用途仍是谜团。'},
 {no:'03',title:'这次调查要做什么？',text:'先问清声音与传言，再比对住户回应、照片和维护记录，查清301为什么被停用、依据是否可靠。你最后可以申请复核、继续暂缓，或带着副本离开。'}
];
function worldMarkup(){return `<div class="world-cards">${worldCards.map(c=>`<section class="world-card"><span>${c.no}</span><h3>${c.title}</h3><p>${c.text}</p></section>`).join('')}</div>`}
function showWorldGuide(){openModal('前情与调查目标',`<div class="modal-body-text">${worldMarkup()}<p>当前目标：${chapters[nodes[state.node].chapter].subtitle}。</p><p>立绘对白用于新增调查，关键情节会播放原片。选择决定你得到哪些资料、别人听到怎样的消息，以及最终复核的走向。</p></div>`)}
function showWorldEntrance(){clearTimers();pauseAll();layout='world';syncDialogueMusic();sceneBg='';$('screen').className='world-entrance';$('screen').innerHTML=`<img class="bg-layer" src="https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/art/hall.jpg" alt="旧公寓走廊"><div class="world-wash"></div><section class="world-intro"><div class="eyebrow">BEFORE THE FIRST CHIME / 入场前</div><h1>先认识这栋公寓。</h1><p class="world-lead">你不用现在猜出真相。先知道自己是谁、为什么上楼，以及这一趟要查什么。</p>${worldMarkup()}<div class="world-intro-footer"><p>立绘对话调查 · 关键时刻看片 · 十次选择影响结局</p><button class="paper-button" id="worldBegin">${state.visited.length?'回到本次进度':'入场 · 第一夜 →'}</button></div></section>`;$('worldBegin').onclick=()=>{prefs.worldSeen=true;write('-prefs',prefs);tick();cinematicChange(render,{entry:true})}}
const recaps={welcome:'刚才：兔子入住301；公告称三楼传言正在核查。',doorTalk:'刚才：201住户回应了敲门，但没有让兔子进去。',darkTalk:'刚才：狐狸想要整张影像，乌鸦仍在进行显影。',morning:'刚才：房间里的影像和装置出现异常，原因尚未查清。',clockTalk:'刚才：301线路被暂停；狐狸发现钟声与校准时序存在疑问。'};
function addRecap(){document.querySelector('.scene-recap')?.remove();if(state.line===0&&recaps[state.node]){const d=document.createElement('div');d.className='scene-recap';d.textContent=recaps[state.node];$('stageUI').appendChild(d)}}
