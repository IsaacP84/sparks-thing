class Particle {
    constructor(x, y, init={}) {
        this.pos = new p5.Vector(x, y);
        this.vel = new p5.Vector(0, 0);
        this.acc = new p5.Vector(0, 0);
        this.init(init);
    }

    init() {

    }

    static kill(particle) {
        let temp = [];
//         console.log(particle);
        for(let part of parts) {
            if(part == particle) {
//                 console.log('killed');
                continue
            };
            temp.push(part);
        }
        parts = temp;

    }

    drawSelf() {
        strokeWeight(5);
        point(0, 0);
        strokeWeight(1);
    }

    update(perFrame=1) {
        this.testCollision(floor);
        
        //air resistance
//         this.applyForce(this.vel.copy().setMag(-0.001));
//         this.acc.mult(0.1);
        this.acc.mult(1/perFrame);
        this.vel.add(this.acc);
        this.pos.add(this.vel);
        this.acc.mult(0);

        if(this.vel.mag() <= 5*(1/perFrame)) {
            this.vel.mult(0);
        }

        if(this.onUpdate) {
            this.onUpdate(perFrame);
        }
    }

    testCollision(obj) {
        if(this.pos.x > obj.pos.x-obj.width/2 && this.pos.x < obj.pos.x+obj.width/2 && this.pos.y > obj.pos.y-obj.height/2 && this.pos.y < obj.pos.y+obj.height/2) {
            this.collide(obj);
        }
    }

    collide(obj) {
        if(obj.onCollision) obj.onCollision(this);
//         this.vel.mult(-1);
        this.pos.y = obj.pos.y-obj.height/2;
        this.acc.mult(0);
        let tempVel = this.vel.copy()
        tempVel.y *= -0.4;
        this.vel.mult(0);
        this.applyForce(tempVel);
        
        if(this.onCollision) {
            this.onCollision(obj);
        }
    }

    applyForce(v) {
        this.acc.add(v);
    }

    display() {
        push();
        translate(this.pos.x, this.pos.y);

        this.drawSelf();
        pop();
    }
}