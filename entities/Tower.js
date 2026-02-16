import { distance } from "../utils.js";

export class Tower{
constructor(x,y,type,game){
this.x=x;
this.y=y;
this.type=type;

if(type==="pistol"){
this.damage=10;
this.range=150;
this.cooldown=1000;
}

if(type==="sniper"){
this.damage=50;
this.range=500;
this.cooldown=4000;
}

this.lastShot=0;
}

update(time,enemyManager,bulletManager){
for(const e of enemyManager.list){
if(distance(this,e)<=this.range){
if(time-this.lastShot>this.cooldown){
bulletManager.spawn(this,e,this.damage);
this.lastShot=time;
}
break;
}
}
}

draw(ctx){
ctx.fillStyle = this.type==="pistol"?"cyan":"white";
ctx.beginPath();
ctx.arc(this.x,this.y,10,0,Math.PI*2);
ctx.fill();
}
}