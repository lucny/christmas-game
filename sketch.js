const canvasContainer = document.getElementById('game-container');
let objects = [];
let images = {};
let player;
let keys = {};
let gameOver = false;
let startFrame = 0;
let startTime = 0;
const globalGravity = 1.5;
const MAX_PLAYER_SIZE = 100;

function preload() {
  images["flake"] = loadImage("./images/snowflake.svg");
  images["raindrop"] = loadImage("./images/raindrop.svg");
  images["soot"] = loadImage("./images/soot.svg");
  images["player"] = loadImage("./images/snowman.png");
  images["background"] = loadImage("./images/christmas.jpg");
}

function setup() {
  canvasContainer.appendChild(createCanvas(800, 600).canvas);
  imageMode(CENTER);
  player = new Player(width / 2, height - 50, 50, images["player"]);
  startFrame = frameCount;
  startTime = millis();
}

function draw() {
  if (gameOver) {
    return;
  }
  
  background(200, 200, 250);
  image(images["background"], width / 2, height / 2, width, height);

  if (frameCount % 10 === 0) createObject();
  
  // Plynulý pohyb hráče
  if (keys[LEFT_ARROW]) {
    player.move('left');
  }
  if (keys[RIGHT_ARROW]) {
    player.move('right');
  }
  
  for (let obj of objects) {
    obj.update();
    obj.draw();
    
    // Kontrola kolize s hráčem
    if (player.checkCollision(obj)) {
      player.catch(obj);
      obj.stopped = true;
      if (player.size >= MAX_PLAYER_SIZE) {
        gameOver = true;
        drawGameOver();
      }
    }
    
    if (obj.y > height - obj.size) {
      obj.stopped = true;      
    }
  }

  objects = objects.filter(obj => !obj.stopped);
  player.draw();
  score();
  //console.log(objects);
}

function createObject() {
  let x = random(width);
  let y = random(-200, -20);
  let size = random(5, 30);
  switch (floor(random(3))) {
    case 0:
      objects.push(new Snowflake(x, y, size, images["flake"]));
      break;
    case 1:
      objects.push(new Raindrop(x, y, size, images["raindrop"]));
      break;
    case 2:
      objects.push(new Soot(x, y, size, images["soot"]));   
      break;
  }    
} 

function score() {
  fill(200);
  textAlign(LEFT, TOP);
  textSize(16);
  text(`Počet objektů: ${objects.length}`, 10, 20);
  text(`Počet kapek: ${objects.filter(obj => obj instanceof Raindrop).length}`, 10, 40);
  text(`Počet sněhových vloček: ${objects.filter(obj => obj instanceof Snowflake).length}`, 10, 60);
  text(`Počet sazí: ${objects.filter(obj => obj instanceof Soot).length}`, 10, 80);
  text(`Velikost hráče: ${nf(player.size, 1, 2)}`, width - 200, 20);
  text(`Počet snímků: ${frameCount}`, width - 200, 40);
  text(`Čas hry: ${((millis() - startTime) / 1000).toFixed(2)} s`, width - 200, 60);
}

function drawGameOver() {
  const framesElapsed = frameCount - startFrame;
  const elapsedMs = millis() - startTime;
  const seconds = (elapsedMs / 1000).toFixed(2);
  push();
  noStroke();
  fill(0, 0, 0, 180);
  rect(0, 0, width, height);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(36);
  text('Konec hry', width / 2, height / 2 - 40);
  textSize(20);
  text(`Snímky: ${framesElapsed}`, width / 2, height / 2);
  text(`Čas hry: ${seconds} s`, width / 2, height / 2 + 30);
  pop();
}

function keyPressed() {
  keys[keyCode] = true;
}

function keyReleased() {
  keys[keyCode] = false;
}


