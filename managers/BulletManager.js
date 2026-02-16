import { Bullet } from "../entities/Bullet.js";

export class BulletManager{
constructor(game){
this.game=game;
this.list=[];
}

spawn(tower,target,damage){
this.list.push(new Bullet(tower,target,damage,this.game));
}

update(dt){
for(const b of this.list) b.update(dt);
this.list=this.list.filter(b=>!b.dead);
}

draw(ctx){
for(const b of this.list) b.draw(ctx);
}
}