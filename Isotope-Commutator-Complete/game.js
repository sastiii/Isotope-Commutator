(() => {
const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
const TILE=40,COLS=24,ROWS=15;
const map=["111111111111111111111111",...Array(13).fill("100000000000000000000001"),"111111111111111111111111"].map(r=>r.split('').map(Number));
let player={x:1,y:1};
function wall(x,y){return !map[y]||map[y][x]!==0}
function move(dx,dy){let x=player.x+dx,y=player.y+dy;if(!wall(x,y)){player.x=x;player.y=y}}
function draw(){ctx.clearRect(0,0,960,600);ctx.lineWidth=1;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){ctx.fillStyle=wall(x,y)?'#30485b':((x+y)%2?'#192a3b':'#172536');ctx.fillRect(x*TILE,y*TILE,TILE,TILE);ctx.strokeStyle='#25394b';ctx.strokeRect(x*TILE,y*TILE,TILE,TILE)}
ctx.strokeStyle='#2b6870';ctx.lineWidth=4;ctx.beginPath();ctx.arc(480,300,95,0,Math.PI*2);ctx.stroke();
ctx.fillStyle='#67e4ce';ctx.shadowColor='#67e4ce';ctx.shadowBlur=15;ctx.beginPath();ctx.arc(player.x*TILE+20,player.y*TILE+20,12,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
function frame(){draw();requestAnimationFrame(frame)}
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let k=e.key.toLowerCase();if(k.startsWith('arrow'))e.preventDefault();if(k==='w'||k==='arrowup')move(0,-1);if(k==='s'||k==='arrowdown')move(0,1);if(k==='a'||k==='arrowleft')move(-1,0);if(k==='d'||k==='arrowright')move(1,0)});
requestAnimationFrame(frame);
})();