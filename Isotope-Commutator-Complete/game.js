(() => {
const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
const TILE=40,COLS=24,ROWS=15;
const levels=[
{map:["111111111111111111111111","100000000000000000000001","101111011111011111011101","100001000001000001000001","111101111101111101011101","100100000100000001000001","101101110111011111110101","100001000000000000000001","101111011111011111011101","100000010000010000010001","111011110111110111110101","100010000100000100000001","101110111101110111011101","100000000000000000000001","111111111111111111111111"],player:[1,1],targets:[[10,3],[20,11]],exit:[22,13],drone:{x:17,y:7,min:14,max:21,speed:2.1}},
{map:["111111111111111111111111","100000000000000000000001","101110111011101110111101","100010001000100010000001","111010101110101011101101","100000100000100000100001","101110111011101110101101","100000000000000000000001","101101110111011101110101","100100000100000100000001","110111010111011101011101","100000010000010000010001","101110111011101110111101","100000000000000000000001","111111111111111111111111"],player:[1,1],targets:[[8,5],[18,9],[21,3]],exit:[22,13],drone:{x:12,y:7,min:9,max:17,speed:2.8}},
{map:["111111111111111111111111","100000000000000000000001","101111011111011111011101","100001000001000001000001","111101111101111101011101","100100000100000001000001","101101110111011111110101","100001000000000000000001","101111011111011111011101","100000010000010000010001","111011110111110111110101","100010000100000100000001","101110111101110111011101","100000000000000000000001","111111111111111111111111"],player:[1,1],targets:[[10,3],[20,11],[18,3]],exit:[22,13],drone:{x:15,y:7,min:12,max:21,speed:3.2}}
];
let level=0,map=[],player,targets,exit,drone,running=false,energy=100,elapsed=0,start=0,last=0;
function load(n){level=n;let d=levels[level];map=d.map.map(r=>r.split('').map(Number));player={x:d.player[0],y:d.player[1]};targets=d.targets.map(([x,y])=>({x,y,on:false}));exit={x:d.exit[0],y:d.exit[1]};drone={...d.drone,dir:1};energy=100;elapsed=0;start=performance.now();running=true;$('levelLabel').textContent='LEVEL '+(level+1);$('hintText').textContent='Activate every glowing commutator.';hud()}
function wall(x,y){return !map[y]||map[y][x]!==0}
function move(dx,dy){if(!running)return;let x=player.x+dx,y=player.y+dy;if(!wall(x,y)){player.x=x;player.y=y;if(x===exit.x&&y===exit.y){if(targets.every(t=>t.on))win();else $('hintText').textContent='Exit locked: activate every commutator.'}}}
function interact(){if(!running)return;let t=targets.find(t=>!t.on&&Math.abs(t.x-player.x)+Math.abs(t.y-player.y)<=1);if(t){t.on=true;hud();$('hintText').textContent=targets.every(t=>t.on)?'All targets active. Reach the exit!':'Commutator activated. Find the next one.'}else $('hintText').textContent='Move next to a glowing terminal and press E.'}
function hud(){$('targetStat').textContent=targets.filter(t=>t.on).length+' / '+targets.length;$('progressBar').style.width=(targets.filter(t=>t.on).length/targets.length*100)+'%'}
function win(){running=false;if(level<levels.length-1)load(level+1);else load(0)}
function fail(){running=false}
function draw(){ctx.clearRect(0,0,960,600);ctx.lineWidth=1;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){ctx.fillStyle=wall(x,y)?'#30485b':((x+y)%2?'#192a3b':'#172536');ctx.fillRect(x*TILE,y*TILE,TILE,TILE);ctx.strokeStyle='#25394b';ctx.strokeRect(x*TILE,y*TILE,TILE,TILE)}
ctx.strokeStyle='#2b6870';ctx.lineWidth=4;ctx.beginPath();ctx.arc(480,300,95,0,Math.PI*2);ctx.stroke();
ctx.fillStyle=targets.every(t=>t.on)?'#62f5c9':'#bd7189';ctx.beginPath();ctx.arc(exit.x*TILE+20,exit.y*TILE+20,14,0,Math.PI*2);ctx.fill();
targets.forEach(t=>{ctx.fillStyle=t.on?'#62f5c9':'#f4c56b';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=15;ctx.beginPath();ctx.arc(t.x*TILE+20,t.y*TILE+20,10,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.font='10px Arial';ctx.textAlign='center';ctx.fillText(t.on?'ON':'E',t.x*TILE+20,t.y*TILE+4)});
ctx.fillStyle='#ff657e';ctx.shadowColor='#ff657e';ctx.shadowBlur=15;ctx.beginPath();ctx.arc(drone.x*TILE+20,drone.y*TILE+20,11,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
ctx.fillStyle='#67e4ce';ctx.shadowColor='#67e4ce';ctx.shadowBlur=15;ctx.beginPath();ctx.arc(player.x*TILE+20,player.y*TILE+20,12,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
if(targets.some(t=>!t.on&&Math.abs(t.x-player.x)+Math.abs(t.y-player.y)<=1)){ctx.fillStyle='#fff';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('PRESS E',player.x*TILE+20,player.y*TILE-7)}}
function frame(ts){let dt=Math.min((ts-last)/1000||0,.05);last=ts;if(running){elapsed=(performance.now()-start)/1000;energy=Math.max(0,100-elapsed*.22);drone.x+=drone.dir*drone.speed*dt;if(drone.x>=drone.max){drone.x=drone.max;drone.dir=-1}else if(drone.x<=drone.min){drone.x=drone.min;drone.dir=1}if(Math.hypot(drone.x-player.x,drone.y-player.y)<.48||energy<=0)fail()}draw();requestAnimationFrame(frame)}
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let k=e.key.toLowerCase();if(k.startsWith('arrow'))e.preventDefault();if(k==='w'||k==='arrowup')move(0,-1);if(k==='s'||k==='arrowdown')move(0,1);if(k==='a'||k==='arrowleft')move(-1,0);if(k==='d'||k==='arrowright')move(1,0);if(k==='e')interact()});
load(0);requestAnimationFrame(frame);
})();