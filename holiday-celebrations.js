
(() => {
'use strict';

const TEST_DATE=null;
// Testing examples: '2027-02-14', '2026-12-30', '2027-01-01', '2026-12-25'

const EVENTS=[
{id:'birthday',start:{month:12,day:30},end:{month:12,day:31},button:'🎂 Feliz cumpleaños',title:'Feliz cumpleaños',message:'Feliz cumpleaños mi vida',emoji:'🎂',effect:'confetti',music:'./music/feliz-cumpleanos.mp3'},

{id:'new-year',start:{month:1,day:1},end:{month:1,day:2},button:'🎆 Feliz Año Nuevo',title:'Feliz Año Nuevo',message:'Feliz Año Nuevo',emoji:'🎆',effect:'fireworks',music:'./music/feliz-ano-nuevo.mp3'},

{id:'valentines',start:{month:2,day:14},end:{month:2,day:14},button:'💝 San Valentín',title:'Feliz Día de San Valentín',message:'Te amo con todo mi corazón',emoji:'💝',effect:'hearts',music:'./music/san-valentin.mp3'},

{id:'christmas',start:{month:12,day:25},end:{month:12,day:25},button:'🎄 Feliz Navidad',title:'¡Feliz Navidad!',message:'Que la magia de la Navidad llene tu hogar de amor, alegría y felicidad ❤️',emoji:'🎄',effect:'snow',music:'./music/feliz-navidad.mp3'}
];

const value=(m,d)=>m*100+d;

function current(){
const d=TEST_DATE?new Date(`${TEST_DATE}T12:00:00`):new Date();
const n=value(d.getMonth()+1,d.getDate());

return EVENTS.find(e=>{
const a=value(e.start.month,e.start.day);
const b=value(e.end.month,e.end.day);
return a<=b?n>=a&&n<=b:n>=a||n<=b;
});
}

const event=current(),top=document.querySelector('.topline');
if(!event||!top)return;

const css=document.createElement('style');

css.textContent=`
.topline{flex-wrap:wrap}

.holiday-open{
min-height:38px;
border:0;
border-radius:999px;
padding:8px 13px;
color:#fff;
font-weight:900;
background:linear-gradient(90deg,#ff315d,#ffb800,#28c76f,#00a8ff,#7a5cff,#ff4dc4,#ff315d);
background-size:400% 100%;
animation:rgb 5s linear infinite
}

.holiday-box{
width:min(92vw,520px);
padding:0;
overflow:hidden;
border:0;
border-radius:18px
}

.holiday-box::backdrop{background:rgba(24,10,31,.7)}

.holiday-stage{
position:relative;
min-height:340px;
display:grid;
place-items:center;
overflow:hidden;
text-align:center;
padding:24px;
background:radial-gradient(circle at 50% 20%,#fff,#fbd7e8 50%,#d7c6ff)
}

.holiday-stage.dark{
background:radial-gradient(circle at 50% 20%,#26346f,#11152d 55%,#070915);
color:#fff
}

/* Christmas theme */
.holiday-stage.christmas{
background:radial-gradient(circle at 50% 10%,#276b48,#103c2c 55%,#071e18);
color:#fff
}

.holiday-stage.christmas .holiday-emoji{
filter:drop-shadow(0 0 12px rgba(255,215,100,.8));
animation:christmasGlow 2s ease-in-out infinite alternate
}

.holiday-stage.christmas h2{
color:#ffe6a0;
text-shadow:0 0 12px rgba(255,215,100,.45)
}

.holiday-stage.christmas p{
color:#fff;
text-shadow:0 2px 5px #071e18
}

.holiday-stage.christmas .holiday-play{
background:#b52836
}

.holiday-canvas{
position:absolute;
inset:0;
width:100%;
height:100%;
pointer-events:none
}

.holiday-content{
position:relative;
z-index:2
}

.holiday-emoji{font-size:4rem}

.holiday-content h2{
font-size:clamp(1.7rem,7vw,2.7rem);
margin:7px
}

.holiday-content p{
font-size:1.3rem;
font-weight:800
}

.holiday-actions{
display:flex;
gap:8px;
justify-content:center;
flex-wrap:wrap
}

.holiday-actions button{
min-height:44px;
border-radius:11px;
padding:9px 13px;
font-weight:800
}

.holiday-play{
border:0;
background:#a83f78;
color:#fff
}

.holiday-close{
border:1px solid #d5afc1;
background:#fff
}

@keyframes rgb{
to{background-position:400% 0}
}

@keyframes christmasGlow{
from{transform:scale(1)}
to{transform:scale(1.12)}
}

@media(max-width:520px){
.holiday-open{order:3;width:100%}
}

@media(prefers-reduced-motion:reduce){
.holiday-open,.holiday-emoji{animation:none!important}
}
`;

document.head.append(css);

const open=document.createElement('button');
open.type='button';
open.className='holiday-open';
open.textContent=event.button;

const dialog=document.createElement('dialog');
dialog.className='holiday-box';

dialog.innerHTML=`
<div class="holiday-stage ${event.effect==='fireworks'?'dark':''} ${event.id==='christmas'?'christmas':''}">
<canvas class="holiday-canvas"></canvas>
<div class="holiday-content">
<div class="holiday-emoji">${event.emoji}</div>
<h2></h2>
<p></p>
<div class="holiday-actions">
<button class="holiday-play" type="button">▶ Reproducir música</button>
<button class="holiday-close" type="button">Cerrar</button>
</div>
</div>
</div>
`;

dialog.querySelector('h2').textContent=event.title;
dialog.querySelector('p').textContent=event.message;

const audio=dialog.querySelector('audio') || document.createElement('audio');
audio.loop=true;
audio.preload='metadata';
audio.src=event.music;

top.append(open);
document.body.append(dialog);

let stop=()=>{};

open.addEventListener('click',()=>{
dialog.showModal();
stop=animate(dialog.querySelector('canvas'),event.effect);
});

dialog.querySelector('.holiday-close').addEventListener('click',()=>{
dialog.close();
});

dialog.addEventListener('close',()=>{
audio.pause();
audio.currentTime=0;
stop();
open.focus();
});

dialog.addEventListener('cancel',e=>{
e.preventDefault();
dialog.close();
});

const play=dialog.querySelector('.holiday-play');

play.addEventListener('click',async()=>{
if(!audio.paused){
audio.pause();
play.textContent='▶ Reproducir música';
return;
}

try{
await audio.play();
play.textContent='❚❚ Pausar música';
}catch{
play.textContent='Agrega el archivo de música';
}
});

function animate(canvas,type){

if(matchMedia('(prefers-reduced-motion: reduce)').matches)return()=>{};

const ctx=canvas.getContext('2d');
const parts=[];
let raf,last=0,run=true;

function size(){
canvas.width=canvas.clientWidth;
canvas.height=canvas.clientHeight;
}

size();

function add(){

if(type==='snow'){
for(let i=0;i<5;i++){
parts.push({
x:Math.random()*canvas.width,
y:-10,
vx:(Math.random()-.5)*.7,
vy:.7+Math.random()*1.5,
life:1,
size:2+Math.random()*4,
sway:Math.random()*Math.PI*2
});
}
return;
}

for(let i=0;i<(type==='fireworks'?48:12);i++){
const heart=type==='hearts';
const a=Math.PI*2*i/48;
const s=1+Math.random()*3;

parts.push({
x:Math.random()*canvas.width,
y:heart?canvas.height+20:canvas.height*.2+Math.random()*canvas.height*.3,
vx:heart?(Math.random()-.5):Math.cos(a)*s,
vy:heart?-(.7+Math.random()*1.5):Math.sin(a)*s,
life:1,
h:heart?340:Math.random()*360,
heart
});
}
}

function frame(t){

if(!run)return;

ctx.clearRect(0,0,canvas.width,canvas.height);

if(t-last>(type==='snow'?180:650)){
add();
last=t;
}

for(const p of parts){

if(type==='snow'){

p.sway+=.025;
p.x+=p.vx+Math.sin(p.sway)*.5;
p.y+=p.vy;
p.life-=.002;

ctx.globalAlpha=Math.max(0,p.life);
ctx.fillStyle='#fff';
ctx.shadowBlur=8;
ctx.shadowColor='#fff';

ctx.beginPath();
ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
ctx.fill();

ctx.shadowBlur=0;

}else{

p.x+=p.vx;
p.y+=p.vy;

if(!p.heart)p.vy+=.035;

p.life-=p.heart?.004:.012;

ctx.globalAlpha=Math.max(0,p.life);
ctx.fillStyle=`hsl(${p.h} 95% 60%)`;

if(p.heart){
ctx.font='24px sans-serif';
ctx.fillText('♥',p.x,p.y);
}else{
ctx.beginPath();
ctx.arc(p.x,p.y,2.5,0,Math.PI*2);
ctx.fill();
}
}
}

for(let i=parts.length-1;i>=0;i--){
if(parts[i].life<=0||parts[i].y>canvas.height+20){
parts.splice(i,1);
}
}

ctx.globalAlpha=1;

raf=requestAnimationFrame(frame);
}

raf=requestAnimationFrame(frame);

return()=>{
run=false;
cancelAnimationFrame(raf);
ctx.clearRect(0,0,canvas.width,canvas.height);
};
}

})();
