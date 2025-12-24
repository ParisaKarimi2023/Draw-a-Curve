var canvas = document.getElementById('c');
var ctx = canvas.getContext('2d');
var fromRange = -100;
var toRange = 100;
var to;
var points = [];
var mouseInside = false,mouseX,mouseY;
document.querySelector('#eq').onkeyup = function (ev) {
    clearTimeout(to);
    to = setTimeout(getEquation(),2500);

};

function draw() {
canvas.width = w();
canvas.height = h();
ctx.fillStyle = "rgba(31,23,22, 1)";
ctx.fillRect(0,0,w(),h());
ctx.font = "12px Tahoma";
ctx.fillStyle = "rgba(255,255,255, 0.2)";
ctx.strokeStyle = "rgba(255,255,255, 0.1)";
//X Axis
    for (i = 1 ; i < w() ; i += w() / (w()/50)){
   ctx.fillText(Math.floor(i - w()/2 - 2),i,h() - 5);
    }
// Y Axis
   for(i = 1 ; i < h() ; i += h() / (h()/50)){
       ctx.fillText(Math.floor(i - h()/2 - 2),5,i);
   }
   if(!mouseInside){
    ctx.fillRect(w()/2 +parseInt( w()*((1)/(toRange - fromRange))),0,1,h());
    ctx.fillRect(0,h()/2,w(),1);
   }
   else {
       ctx.fillRect(mouseX,0,1,h());
       ctx.fillRect(0,mouseY,w(),1);
       ctx.fillText("("+Math.floor(mouseX -w()/2 - w()*((1)/(toRange - fromRange)) )+","+Math.floor(mouseY - h()/2)+")",mouseX + 10,mouseY - 10);
   }
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255,255,255, 0.05)";
    ctx.moveTo(points[0].x,points[0].y);
    for (var i = 1 ; i < points.length -2  ; i++){
        ctx.lineTo(points[i].x,points[i].y);
    }
    ctx.stroke();
    for (var i = 1 ; i < points.length -2  ; i++){
        ctx.strokeRect(points[i].x -2,points[i].y -2,4,4);
    }

   ctx.beginPath();
    ctx.strokeStyle = "#c21145";
    ctx.lineWidth = 1;
    ctx.moveTo(points[0].x,points[0].y);
    for (var i = 1 ; i < points.length -2  ; i++){
         var xc = (points[i].x + points[i + 1].x)/2;
         var yc = (points[i].y + points[i + 1].y)/2;

        ctx.quadraticCurveTo(points[i].x,points[i].y,xc,yc);
    }

    ctx.stroke();

}

function getEquation() {
 var source =document.querySelector('#eq').value;

source = source.replace(/sin/ig,"Math.sin");
source = source.replace(/cos/ig,"Math.cos");
source = source.replace(/tan/ig,"Math.tan");
source = source.replace(/sqrt/ig,"Math.sqrt");
source = source.replace(/pi/ig,"Math.PI");
source = source.replace(/([a-z]|\d+(?:\.\d+)?)*\s*\^\s*([a-z]|\d+(?:\.\d+)?)/ig, "Math.pow($1, $2)");
points = [];
for (var i = fromRange ; i < toRange ;i++){
 var equation = source.replace(/x/ig,(i));
 try{
 var val = eval(equation);
 document.querySelector('#eq').style.color = "#ffffff";
 points.push({
     "x":parseInt(w()/2 + w()*((i + 1)/(toRange - fromRange))),
     "y":parseInt(val + h()/2)
 });

 }
 catch (e){
     document.querySelector('#eq').style.color = "red";
 }
}


    draw();
}
window.onresize = function (ev) {
    getEquation();
};
getEquation();
document.querySelector('#c').onmousemove = function (ev) {
    mouseInside = true;
    mouseX = ev.x;
    mouseY = ev.y;
    draw();

};
document.querySelector('#c').onmouseout = function (ev) {
    mouseInside = false;
    draw();


};
function w() {
    return window.innerWidth;
}

function h() {
    return window.innerHeight;
}

