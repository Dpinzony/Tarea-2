class Block {
  constructor(x, y, w, h, isPig = false) {
    const options = { restitution: 0.4, friction: 0.5 };
    this.body = Matter.Bodies.rectangle(x, y, w, h, options);
    this.w = w;
    this.h = h;
    this.isPig = isPig;
    Matter.World.add(world, this.body);
  }

  display() {
    const pos = this.body.position;
    const angle = this.body.angle;

    push();
    translate(pos.x, pos.y);
    rotate(angle);
    if (this.isPig) fill(100, 255, 100); // Verde para cerdos
    else fill(200, 150, 100);           // Café para madera
    
    rectMode(CENTER);
    rect(0, 0, this.w, this.h);
    pop();
  }
}