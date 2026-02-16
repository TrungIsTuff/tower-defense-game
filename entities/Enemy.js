import { PATH } from "../path.js";
import { gridToPixel } from "../utils.js";

export class Enemy{
constructor(type,game){
if(type==="normal"){ this.speed=100; this.hp=80; this.color="green"; }
if(type==="fast"){ this.speed=200; this.hp=20; this.color="yellow"; }
if(type==="tank"){ this.speed=50; this.hp=200; this.color="red"; }

this.type=type;
this.game=game;

this.pathIndex=0;
const start = gridToPixel(PATH[0].c,PATH[0].r);
this.x=start.x;
this.y=start.y;
}

update(dt){
const next = PATH[this.pathIndex+1];
if(!next) return;

const target = gridToPixel(next.c,next.r);
const dx=target.x-this.x;
const dy=target.y-this.y;
const dist=Math.sqrt(dx*dx+dy*dy);

if(dist<2){ this.pathIndex++; return; }

this.x+=dx/dist*this.speed*dt;
this.y+=dy/dist*this.speed*dt;
}

draw(ctx){
ctx.fillStyle=this.color;
ctx.beginPath();
ctx.arc(this.x,this.y,8,0,Math.PI*2);
ctx.fill();
}
}