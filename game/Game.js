import { CONFIG } from "../config.js";
import { PATH } from "../path.js";
import { TowerManager } from "../managers/TowerManager.js";
import { EnemyManager } from "../managers/EnemyManager.js";
import { BulletManager } from "../managers/BulletManager.js";
import { WaveManager } from "../managers/WaveManager.js";
import { SaveManager } from "../managers/SaveManager.js";
import { UIManager } from "../ui/UIManager.js";
import { Renderer } from "../render/Renderer.js";

export class Game{
constructor(){
this.canvas = document.getElementById("gameCanvas");
this.ctx = this.canvas.getContext("2d");

this.money = CONFIG.startMoney;
this.wave = 1;
this.selectedTower = null;

this.towers = new TowerManager(this);
this.enemies = new EnemyManager(this);
this.bullets = new BulletManager(this);
this.waves = new WaveManager(this);
this.save = new SaveManager(this);

this.ui = new UIManager(this);

this.lastTime=0;

this.setupInput();
this.waves.start();

requestAnimationFrame(this.loop.bind(this));
}

setupInput(){
document.getElementById("pistolBtn").onclick = ()=> this.selectedTower="pistol";
document.getElementById("sniperBtn").onclick = ()=> this.selectedTower="sniper";

document.getElementById("saveBtn").onclick = ()=> this.save.save();
document.getElementById("loadBtn").onclick = ()=> this.save.load();

this.canvas.onclick = e=>{
if(!this.selectedTower) return;

const rect = this.canvas.getBoundingClientRect();
const mx = e.clientX - rect.left;
const my = e.clientY - rect.top;

const c = Math.floor(mx/CONFIG.gridSize);
const r = Math.floor(my/CONFIG.gridSize);

if(PATH.some(p=>p.c===c && p.r===r)) return;

this.towers.tryPlace(c,r,this.selectedTower);
};
}

addMoney(v){
this.money+=v;
this.ui.update();
}

spendMoney(v){
if(this.money<v) return false;
this.money-=v;
this.ui.update();
return true;
}

loop(t){
const dt=(t-this.lastTime)/1000;
this.lastTime=t;

this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);

Renderer.drawGrid(this);
Renderer.drawPath(this);

this.towers.update(t);
this.enemies.update(dt);
this.bullets.update(dt);

this.towers.draw(this.ctx);
this.enemies.draw(this.ctx);
this.bullets.draw(this.ctx);

requestAnimationFrame(this.loop.bind(this));
}
}