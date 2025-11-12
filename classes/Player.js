class Player {
    constructor(x, y, size, image) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.image = image;
        this.speed = 5;
        this.color = color(0, 0, 0, 20);
    }

    move(direction) {
        const halfSize = this.size / 2;
        const minX = halfSize;
        const maxX = width - halfSize;
        
        if (direction === 'left') {
            this.x -= this.speed;
            // Manuální omezení - zajistí, že nepůjdeme za levý okraj
            if (this.x < minX) {
                this.x = minX;
            }
        } else if (direction === 'right') {
            this.x += this.speed;
            // Manuální omezení - zajistí, že nepůjdeme za pravý okraj
            if (this.x > maxX) {
                this.x = maxX;
            }
        }
    }

    clampToBounds() {
        // Udržuje střed hráče v rámci plátna s ohledem na jeho velikost
        const halfSize = this.size / 2;
        const minX = halfSize;
        const maxX = width - halfSize;
        
        if (this.x < minX) {
            this.x = minX;
        } else if (this.x > maxX) {
            this.x = maxX;
        }
    }

    checkCollision(obj) {
        let d = dist(this.x, this.y, obj.x, obj.y);
        return d < (this.size + obj.size) / 2;
    }

    catch(obj) {
        if (obj instanceof Snowflake) {
            // Vločka - zvětší velikost hráče
            this.size += obj.size / 10;
            this.color = color(0, 255, 0, 20);
        } else if (obj instanceof Raindrop || obj instanceof Soot) {
            // Kapka nebo saze - zmenší velikost hráče
            this.size -= obj.size / 10;
            if (this.size < 10) this.size = 10; // Minimální velikost
            this.color = color(255, 0, 0, 20);
        }
        this.clampToBounds();
    }

    draw() {
        push();
        noStroke();
        fill(this.color);
        rect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
        pop();
        image(this.image, this.x, this.y, this.size, this.size);
    }
}
