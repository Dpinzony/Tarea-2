let bird;
let sling;
let ground;
let blocks = [];

function setup() {
  const canvas = createCanvas(1000, 500);
  initPhysics();

  // 1. Crear el suelo
  ground = Matter.Bodies.rectangle(500, height - 10, 1000, 20, { isStatic: true });
  Matter.World.add(world, ground);

  // 2. Crear una estructura simple (un arco con un cerdo)
  blocks.push(new Block(700, 400, 20, 100)); 
  blocks.push(new Block(800, 400, 20, 100)); 
  blocks.push(new Block(750, 340, 140, 20)); 
  blocks.push(new Block(750, 430, 40, 40, true)); 

  // 3. Crear pájaro y resortera
  bird = new Bird(200, 350, 20);
  sling = new Slingshot(200, 350, bird.body);

  // 4. Mouse Constraint para arrastrar objetos
  const mouse = Matter.Mouse.create(canvas.elt);
  const mConstraint = Matter.MouseConstraint.create(engine, { mouse: mouse });
  Matter.World.add(world, mConstraint);
}

function draw() {
  background(135, 206, 235); 
  updatePhysics();

  fill(50, 150, 50);
  rectMode(CENTER);
  rect(ground.position.x, ground.position.y, 1000, 20);

  for (let b of blocks) b.display();
  sling.display();
  bird.display();
}

function mouseReleased() {
  setTimeout(() => {
    sling.fly();
  }, 50);
}