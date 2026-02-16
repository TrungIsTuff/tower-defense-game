import { Tower } from "../entities/Tower.js";
import { gridToPixel } from "../utils.js";

export class TowerManager{
constructor(game){
this.game=game;
this.list=[];
}

tryPlace(c,r,type){
const cost = type==="pistol"?50:150;
if(!this.game.spendMoney(cost)) return;

const pos = gridToPixel(c,r);
this.list.push(new Tower(pos.x,pos.y,type,this.game));
}

spawnFromSave(data){
this.list.push(new Tower(data.x,data.y,data.type,this.game));
}

update(time){
for(const t of this.list) t.update(time,this.game.enemies,this.game.bullets);
}

draw(ctx){
for(const t of this.list) t.draw(ctx);
}
}