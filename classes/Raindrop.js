class Raindrop extends FallingObject {
  constructor(x, y, size, img) {
    super(x, y, size, img);
    this.opacity = random(10, 200);
  }
  
  update(globalGravity = 2.5) {
    if (this.stopped) {
      for (let i = 0; i < 10; i++) {
        stroke(0, 0, 255, this.opacity);
        line(this.x, this.y, this.x + random(-this.size, this.size), this.y + random(-this.size, this.size));
      }
      return;
    }
    super.update(globalGravity);
  }
  
  draw() {
    push();
    tint(0, 0, 0, this.opacity);
    image(this.img, this.x, this.y, this.size, this.size);
    pop();
  }
}