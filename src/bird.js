class Bird {
  constructor(x, y, r) {
    const options = {
      restitution: 0.5,
      friction: 0.1,
      density: 0.004
    };
    this.body = Matter.Bodies.circle(x, y, r, options);
    this.r = r;
    Matter.World.add(world, this.body);
  }

  display() {
    const pos = this.body.position;
    const angle = this.body.angle;

    push();
    translate(pos.x, pos.y);
    rotate(angle);
    fill(255, 50, 50);
    noStroke();
    ellipseMode(RADIUS);
    ellipse(0, 0, this.r);
    stroke(0);
    line(0, 0, this.r, 0);
    pop();
  }
}