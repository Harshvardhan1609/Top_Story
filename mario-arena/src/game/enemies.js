export class Enemy {
  constructor(x, y, type) {
    this.x = x
    this.y = y
    this.type = type
    this.vx = type === 'FIREBALL' ? -5 : -1.5
    this.vy = 0
    this.width = type === 'BOWSER' ? 100 : 32
    this.height = type === 'BOWSER' ? 100 : 32
    this.dead = 0
    this.health = type === 'BOWSER' ? 3 : 1
    this.speedMult = 1
  }

  update(level) {
    if (this.dead) {
      this.dead++
      return
    }

    if (this.type === 'FLYING_GOOMBA') {
      this.y += Math.sin(Date.now() / 500) * 2
      this.x += this.vx
    } else if (this.type === 'FIREBALL') {
      this.x += this.vx
    } else {
      this.vy += 0.5 // Gravity
      this.x += this.vx * this.speedMult
      this.y += this.vy
      
      this.checkCollisions(level)
    }

    // Boundary reverse
    if (this.x < 0 || (this.type === 'FIREBALL' && this.x < -100)) {
      if (this.type === 'FIREBALL') this.dead = 100
      else this.vx *= -1
    }
  }

  checkCollisions(level) {
    const tiles = level.map
    const tileSize = 32

    for (let r = 0; r < tiles.length; r++) {
      for (let c = 0; c < tiles[r].length; c++) {
        if (tiles[r][c] === 0) continue
        const tx = c * tileSize
        const ty = r * tileSize

        if (this.x < tx + tileSize && this.x + this.width > tx &&
            this.y < ty + tileSize && this.y + this.height > ty) {
          
          if (this.vy > 0) {
            this.y = ty - this.height
            this.vy = 0
          } else {
            this.vx *= -1
          }
        }
      }
    }
  }
}
