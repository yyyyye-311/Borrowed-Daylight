// One continuous track for reading. It is independent of the original film volume.
const dialogueMusic=new Audio('https://cdn.jsdelivr.net/gh/yyyyye-311/Borrowed-Daylight@main/media/dialogue-music.mp3');
dialogueMusic.loop=true;dialogueMusic.preload='auto';dialogueMusic.volume=0;
let musicFade=0,musicTarget=0;
function syncDialogueMusic(){
 const allowed=layout==='scene'&&!switchingScene&&!document.hidden&&!$('modal').open;
 const target=allowed?Math.max(0,Math.min(.4,Number(prefs.musicVolume)||0)):0;
 if(target===musicTarget&&((target===0&&dialogueMusic.paused)||(target>0&&!dialogueMusic.paused)))return;
 musicTarget=target;cancelAnimationFrame(musicFade);
 const from=dialogueMusic.volume,begin=performance.now();
 if(target>0)dialogueMusic.play().catch(()=>{});
 function fade(t){const k=Math.min(1,(t-begin)/(target>0?1000:550));dialogueMusic.volume=from+(target-from)*k;
  if(k<1)musicFade=requestAnimationFrame(fade);else if(target===0)dialogueMusic.pause();
 }
 musicFade=requestAnimationFrame(fade);
}
document.addEventListener('visibilitychange',syncDialogueMusic);
document.addEventListener('pointerdown',()=>{if(dialogueMusic.paused)syncDialogueMusic()},{passive:true});
