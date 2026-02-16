export class Bullet{
constructor(tower,target,damage,game){
this.game=game;
this.x=tower.x;
this.y=tower.y;
this.target=target;
this.damage=damage;
this.speed=400;
}

update(dt){
if(!this.target || this.target.dead){ this.dead=true; return; }

const dx=this.target.x-this.x;
const dy=this.target.y-this.y;
const dist=Math.sqrt(dx*dx+dy*dy);

if(dist<5){
this.target.hp-=this.damage;
this.dead=true;

if(this.target.hp<=0){
this.target.dead=true;
this.game.addMoney(10);
}
return;
}

this.x+=dx/dist*this.speed*dt;
this.y+=dy/dist*this.speed*dt;
}

draw(ctx){
ctx.fillStyle="orange";
ctx.fillRect(this.x-2,this.y-2,4,4);
}
}