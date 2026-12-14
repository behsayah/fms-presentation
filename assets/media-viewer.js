/* Screenshot controls only; never changes the FMS application. */
(()=>{
let timer=null,active=null,last=0;
window.stopMedia=()=>{if(timer)cancelAnimationFrame(timer);timer=null;if(active){active.textContent='▶ پخش';active.setAttribute('aria-pressed','false');active.classList.remove('is-playing')}active=null;last=0};
function play(button){window.stopMedia();active=button;button.textContent='❚❚ توقف';button.setAttribute('aria-pressed','true');button.classList.add('is-playing');let frameStart=0;
const tick=time=>{if(!button.isConnected||document.hidden){window.stopMedia();return}const viewer=button.closest('[data-viewer]'),body=viewer.querySelector('.slot-body'),axis=viewer.querySelector('[data-media=axis]').value;const dt=Math.min((time-last)||0,60);last=time;
if(axis==='slides'){if(!frameStart)frameStart=time;if(time-frameStart>6000){const next=viewer.querySelector('[data-action=mediaNext]');window.stopMedia();next?.click();return}}
else{const image=body.querySelector('img');if(image)body.style.setProperty('--image-natural-width',image.naturalWidth+'px');body.classList.add('media-zoom');const key=axis==='x'?'scrollLeft':'scrollTop',max=axis==='x'?body.scrollWidth-body.clientWidth:body.scrollHeight-body.clientHeight;if(max>0){const reverse=axis==='x'&&body.classList.contains('report-wide');body[key]+=dt*.025*(reverse?-1:1);if(reverse?body[key]<=1:body[key]>=max-1){window.stopMedia();return}}else{window.stopMedia();return}}
timer=requestAnimationFrame(tick)};timer=requestAnimationFrame(tick)}
document.addEventListener('load',e=>{if(e.target.matches?.('.report-wide>img')){const body=e.target.parentElement;body.scrollLeft=body.scrollWidth-body.clientWidth}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-media]');if(!b)return;const viewer=b.closest('[data-viewer]'),body=viewer.querySelector('.slot-body'),img=body.querySelector('img');if(img)body.style.setProperty('--image-natural-width',img.naturalWidth+'px');if(b.dataset.media==='expand'){window.stopMedia();viewer.classList.toggle('media-expanded');b.textContent=viewer.classList.contains('media-expanded')?'بستن نمای عریض':'نمای عریض'}if(b.dataset.media==='zoom'){window.stopMedia();body.classList.toggle('media-zoom');b.textContent=body.classList.contains('media-zoom')?'نمای کامل':'بزرگ‌نمایی'}if(b.dataset.media==='play'){if(active===b)window.stopMedia();else play(b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){window.stopMedia();document.querySelectorAll('.media-expanded').forEach(v=>{v.classList.remove('media-expanded');v.querySelector('[data-media=expand]').textContent='نمای عریض'})}});
document.addEventListener('change',e=>{if(e.target.matches('[data-media=axis]'))window.stopMedia()});
document.addEventListener('wheel',()=>window.stopMedia(),{passive:true});document.addEventListener('pointerdown',e=>{if(e.target.closest('.slot-body'))window.stopMedia()});
})();
