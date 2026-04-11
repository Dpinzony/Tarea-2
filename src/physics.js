let engine, world;

function initPhysics() {
  engine = Matter.Engine.create();
  world = engine.world;
  
  // Opcional: Ajustar gravedad si sientes que caen muy lento
  engine.world.gravity.y = 1.5; 
}

function updatePhysics() {
  Matter.Engine.update(engine);
}