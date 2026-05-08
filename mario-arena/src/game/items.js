export class Item {
  constructor(x, y, type) {
    this.x = x
    this.y = y
    this.type = type
    this.width = 32
    this.height = 32
    this.vy = -2
    this.vx = type === 'COIN' ? 0 : 2
    this.collected = false
    this.spawnTimer = 0
  }

  update(level) {
    if (this.type === 'COIN' && this.vy < 0) {
      this.y += this.vy
      this.vy += 0.1
    } else if (this.type !== 'COIN') {
      this.vy += 0.5
      this.x += this.vx
      this.y += this.vy
      this.checkCollisions(level)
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
