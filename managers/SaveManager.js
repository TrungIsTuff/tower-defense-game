export class SaveManager{
constructor(game){
this.game = game;
}

save(){
const data = {
money: this.game.money,
wave: this.game.wave,
towers: this.game.towers.list.map(t=>({
x:t.x,
y:t.y,
type:t.type
}))
};

localStorage.setItem("td_save", JSON.stringify(data));
}

load(){
const data = JSON.parse(localStorage.getItem("td_save"));
if(!data) return;

this.game.money = data.money;
this.game.wave = data.wave;

this.game.towers.list = [];
for(const t of data.towers){
this.game.towers.spawnFromSave(t);
}

this.game.ui.update();
}
}