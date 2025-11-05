
let x,y,d;
let offSet= 0;
let numCircles = 10;
let spacing,offSetAmount;
let colorPalette = ['#c1bf3eff','#e8c00aff','#ffaa20ff','#f6b671ff','#aaa63dff','#659e39ff','#d9ee4dff','#86871aff','#b4e7b7ff','#edff50ff'];

function setup(){

  createCanvas(windowWidth,windowHeight);
  background(200);
  x = width/2;
  y = height/2;

  d = width;
  spacing = d/numCircles;
  offSetAmount = spacing;
}


function draw(){

  d = width;
  offSet = 0;
  spacing = d/numCircles;
  offSetAmount = spacing;
 
  for(let i=0; i<numCircles;i++){
    
    fill(colorPalette[i]);
    ellipse(x+offSet,y,d);
    offSet+=offSetAmount;
     d = d-spacing;
    if(offSet >spacing||offSet<-spacing){
      offSetAmount = -offSetAmount;
    }
  }
}