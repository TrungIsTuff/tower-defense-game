import { Enemy } from "../entities/Enemy.js";

export class EnemyManager{
constructor(game){
this.game=game;
this.list=[];
}

spawn(type){
this.list.push(new Enemy(type,this.game));
}

update(dt){
for(const e of this.list) e.update(dt);
this.list=this.list.filter(e=>!e.dead);
}

draw(ctx){
for(const e of this.list) e.draw(ctx);
}
}