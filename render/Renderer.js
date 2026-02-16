import { CONFIG } from "../config.js";
import { PATH } from "../path.js";

export class Renderer{
static drawGrid(game){
const ctx = game.ctx;
ctx.strokeStyle="#333";

for(let x=0;x<game.canvas.width;x+=CONFIG.gridSize){
for(let y=0;y<game.canvas.height;y+=CONFIG.gridSize){
ctx.strokeRect(x,y,CONFIG.gridSize,CONFIG.gridSize);
}
}
}

static drawPath(game){
const ctx = game.ctx;
ctx.fillStyle="#444";

for(const p of PATH){
ctx.fillRect(
p.c*CONFIG.gridSize,
p.r*CONFIG.gridSize,
CONFIG.gridSize,
CONFIG.gridSize
);
}
}
}