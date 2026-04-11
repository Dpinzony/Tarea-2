class Slingshot {
  constructor(x, y, body) {
    const options = {
      pointA: { x: x, y: y },
      bodyB: body,
      stiffness: 0.05,
      length: 10
    };
    this.sling = Matter.Constraint.create(options);
    Matter.World.add(world, this.sling);
  }

  fly() {
    this.sling.bodyB = null; // Liberar al pájaro
  }

  attach(body) {
    this.sling.bodyB = body; // Para recargar un nuevo pájaro
  }

  display() {
    if (this.sling.bodyB) {
      const posA = this.sling.pointA;
      const posB = this.sling.bodyB.position;
      strokeWeight(4);
      stroke(48, 22, 8);
      line(posA.x, posA.y, posB.x, posB.y);
    }
  }
}