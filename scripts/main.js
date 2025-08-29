var parts = [];
var floor;
var fps = 1;
var sparking = false;
var canSpark = false;
function setup() {
    createCanvas(400, 400);
    floor = new function(){
      this.pos = new p5.Vector(width/2, height);
      this.width = width;
      this.height = 100;  
    };
//     parts.push(new Particle(200, 0));
}
function draw() {
    background(220);
    for(let part of parts) {
        //gravity
        part.applyForce(new p5.Vector(0, 1));
        
        for(let i = 0; i < fps; i++) {
            part.update(fps);
//             part.vel.div(100);
            
        }
//         part.kill();
        part.display();
    }
    rect(floor.pos.x-width/2, floor.pos.y-floor.height/2, floor.width, floor.height);
    if(sparking) {
        if(canSpark) {
          for(let i = 0; i < 10; i++) {
             parts.push(new Spark(mouseX, mouseY, {duration:round(randomGaussian(200, 125))}));
          }
        }
    }
    if(mouseX > 0 && mouseX < width && mouseY>0 && mouseY< height) {
        canSpark = true;
    } else {
        canSpark = false;
//         sparking = false;
    }

    


//     if(mouseIsDown()) {

//     }

}


function mousePressed() {
//     sparking = true;
  if (canSpark) {
    sparking = true;
//     fill(255, 255, 255);
  } else {
    sparking = false;
  }
//   xOffset = mouseX - bx;
//   yOffset = mouseY - by;
}

function mouseDragged() {
//   if (locked) {
//     bx = mouseX - xOffset;
//     by = mouseY - yOffset;
//   }
}

function mouseReleased() {
  sparking = false;
}