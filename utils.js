import { CONFIG } from "./config.js";

export function gridToPixel(c,r){
return {
x:c*CONFIG.gridSize + CONFIG.gridSize/2,
y:r*CONFIG.gridSize + CONFIG.gridSize/2
};
}

export function distance(a,b){
const dx=a.x-b.x;
const dy=a.y-b.y;
return Math.sqrt(dx*dx+dy*dy);
}