export class UIManager{
constructor(game){
this.game=game;
this.moneyEl=document.getElementById("money");
this.waveEl=document.getElementById("wave");
this.update();
}

update(){
this.moneyEl.textContent = "Money: $" + this.game.money;
this.waveEl.textContent = "Wave: " + this.game.wave;
}
}