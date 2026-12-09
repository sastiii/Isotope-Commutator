(() => {
const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
const TILE=40,COLS=24,ROWS=15;
function draw(){ctx.clearRect(0,0,960,600);}
function frame(){draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();