(() => {
const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
const TILE=40,COLS=24,ROWS=15;
function draw(){ctx.clearRect(0,0,960,600);ctx.lineWidth=1;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){ctx.fillStyle=(x+y)%2?'#192a3b':'#172536';ctx.fillRect(x*TILE,y*TILE,TILE,TILE);ctx.strokeStyle='#25394b';ctx.strokeRect(x*TILE,y*TILE,TILE,TILE)}}
function frame(){draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();