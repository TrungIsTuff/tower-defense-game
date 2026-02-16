export class WaveManager{
constructor(game){
this.game=game;
}

start(){
this.spawnWave();
}

spawnWave(){
let count = 5 + this.game.wave*2;

for(let i=0;i<count;i++){
setTimeout(()=>{
const r=Math.random();
if(r<0.5) this.game.enemies.spawn("normal");
else if(r<0.8) this.game.enemies.spawn("fast");
else this.game.enemies.spawn("tank");
}, i*800);
}

setTimeout(()=>{
this.game.wave++;
this.game.ui.update();
this.spawnWave();
}, count*800 + 3000);
}
}