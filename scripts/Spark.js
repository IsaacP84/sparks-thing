class Spark extends Particle {
    init(init) {
        this.duration = init.duration;
//         console.log(init.duration);
        this.endTimer = setTimeout(Particle.kill, this.duration, this);
        this.temperature = random(200, 510+100);
        this.color = [this.temperature, this.temperature-255, this.temperature-510]
        this.applyForce(p5.Vector.random2D().mult(randomGaussian(4, 2)*8));
    }

    onUpdate(perFrame) {
        //drag
        //f = coefficient * (density * vel^2)/2 * A
        let f = 0.1 * (1.225 * this.vel.magSq())/2 * 0.0001;

        this.applyForce(this.vel.copy().setMag(-f));
        for(let i in this.color) {
            this.color[i] *= 1-(0.017*(1/perFrame));
        }
    }

    drawSelf() {
        stroke(this.color);
        strokeWeight(3);
        point(0, 0);
        stroke(0);
    }

    
}