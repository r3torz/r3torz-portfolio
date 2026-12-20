(()=>{
const root=document.documentElement,hero=document.querySelector('.hero'),toggle=document.querySelector('.motion'),modal=document.querySelector('dialog'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const colors=['#0a6043','#b42435','#329c73','#e8af41'];
const bg=document.querySelector('.floats');
[[4,39],[95,30],[4,71],[92,75],[32,12],[69,85],[19,88],[83,7],[57,91],[25,21],[78,73],[48,8]].forEach(([x,y],i)=>{
 const e=document.createElement('i');e.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+(12+i%4*5)+'px;--c:'+colors[i%4]+';--s:'+(4+i%5)+'s;--d:-'+i+'s;--depth:'+(i%3+1)/2;bg.append(e)
});
const title=hero.querySelector('h1');title.setAttribute('aria-label',title.textContent);
title.innerHTML=[...title.textContent].map((c,n)=>'<span aria-hidden="true" style="--n:'+n+'">'+c+'</span>').join('');
let clip,active,delay;
function stop(){clearTimeout(delay);active=null;if(clip){clip.pause();clip.remove();clip.removeAttribute('src');clip.load();clip=null}}
function motion(enabled){
 root.classList.toggle('off',!enabled);root.classList.toggle('on',enabled);
 toggle.setAttribute('aria-pressed',String(enabled));toggle.title=enabled?'Зупинити анімації':'Увімкнути анімації';toggle.setAttribute('aria-label',toggle.title);
 toggle.querySelector('b').textContent=enabled?'Ⅱ':'▶';
 if(!enabled){stop();bg.removeAttribute('style');document.querySelectorAll('.sticker-pop').forEach(x=>x.remove())}
}
motion(!reduced.matches);reduced.addEventListener('change',()=>motion(!reduced.matches));
toggle.onclick=()=>motion(root.classList.contains('off'));
const enabled=()=>!root.classList.contains('off')&&!modal.open;
hero.onpointermove=e=>{if(!enabled()||e.pointerType!='mouse')return;
 const r=hero.getBoundingClientRect();bg.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*25+'px');bg.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*24+'px')};
if('IntersectionObserver' in window){
 const rest=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  target.classList.toggle('motion-rest',!isIntersecting);
  if(!isIntersecting&&target===active)stop()
 }));
 document.querySelectorAll('.hero,.ornaments,.village,.video-card').forEach(el=>rest.observe(el))
}
const bar=document.querySelector('.nav');
let queued=false;
function progress(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;bar.style.setProperty('--played',scrollY/Math.max(1,root.scrollHeight-innerHeight))})}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
document.querySelectorAll('.video-card').forEach(card=>{
 card.querySelector('img').alt='';card.setAttribute('aria-label','Переглянути '+card.dataset.title);
 card.onpointerenter=e=>{
 if(!enabled()||e.pointerType!=='mouse')return;stop();active=card;
 delay=setTimeout(()=>{
 if(!enabled()||active!==card)return;
 const v=clip=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=card.dataset.video;
 v.onplaying=()=>v.classList.add('running');card.querySelector('.video-thumb').append(v);v.play().catch(()=>{if(clip===v)stop()})
 },280)};
 card.onpointerleave=()=>{if(active===card)stop()};card.addEventListener('click',stop,true);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function burst(e){
 if(!enabled()||!Element.prototype.animate)return;
 for(let i=0;i<18;i++){
 const p=document.createElement('i'),a=i*Math.PI/9,r=42+Math.random()*80;
 p.className='sticker-pop';p.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;background:'+colors[i%4];document.body.append(p);
 p.animate([{transform:'scale(.6)'},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+23)+'px) rotate(260deg)',opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>p.remove()
 }}
document.querySelectorAll('.logo,.hero-title,#copy,.contact-sticker').forEach(x=>{x.style.cursor='pointer';x.addEventListener('click',burst)})
})();
