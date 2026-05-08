import { jumpSound, powerUpSound } from './audio'

export class Player {
  constructor() {
    this.x = 100
    this.y = 100
    this.vx = 0
    this.vy = 0
    this.width = 30
    this.height = 30
    this.isGrounded = false
    this.isBig = false
    this.invincibilityFrames = 0
    this.starFrames = 0
    this.dead = false
    
    this.gravity = 0.5
    this.jumpForce = -12
    this.walkSpeed = 4
    this.runSpeed = 7
  }

  update(keys, level) {
    if (this.dead) return

    const speed = keys.Shift ? this.runSpeed : this.walkSpeed
    
    if (keys.ArrowLeft || keys.a) this.vx = -speed
    else if (keys.ArrowRight || keys.d) this.vx = speed
    else this.vx = 0

    if ((keys.ArrowUp || keys.w || keys.Space) && this.isGrounded) {
      this.vy = this.jumpForce
      this.isGrounded = false
      jumpSound()
    }

    // Gravity
    this.vy += this.gravity
    if (this.vy > 15) this.vy = 15

    // Collision Detection (Simple AABB with tile map)
    this.applyPhysics(level)

    if (this.invincibilityFrames > 0) this.invincibilityFrames--
    if (this.starFrames > 0) this.starFrames--
    
    // Death by falling
    if (this.y > 600) this.die()
  }

  applyPhysics(level) {
    // Horizontal
    this.x += this.vx
    this.checkTileCollisions(level, 'horizontal')
    
    // Vertical
    this.y += this.vy
    this.isGrounded = false
    this.checkTileCollisions(level, 'vertical')
  }

  checkTileCollisions(level, direction) {
    const margin = 2
    const tiles = level.map
    const tileSize = 32

    for (let r = 0; r < tiles.length; r++) {
      for (let c = 0; c < tiles[r].length; c++) {
        const tileType = tiles[r][c]
        if (tileType === 0 || tileType === 8 || tileType === 9 || tileType === 7) continue // Non-solid

        const tx = c * tileSize
        const ty = r * tileSize

        if (this.x < tx + tileSize && this.x + this.width > tx &&
            this.y < ty + tileSize && this.y + this.height > ty) {
          
          if (direction === 'horizontal') {
            if (this.vx > 0) this.x = tx - this.width
            else if (this.vx < 0) this.x = tx + tileSize
            this.vx = 0
          } else {
            if (this.vy > 0) {
              this.y = ty - this.height
              this.vy = 0
              this.isGrounded = true
            } else if (this.vy < 0) {
              this.y = ty + tileSize
              this.vy = 0
              // Check for brick breaking
              if (tileType === 2 && this.isBig) {
                level.map[r][c] = 0 // Break brick
              } else if (tileType === 3) {
                const itemType = level.hitQuestionBlock(r, c)
                if (itemType) {
                  this.gameEngine.spawnItem(r, c, itemType)
                }
              }
            }
          }
        }
      }
    }
  }

  powerUp() {
    if (!this.isBig) {
      this.isBig = true
      this.height = 60
      this.y -= 30
      powerUpSound()
    }
  }

  die() {
    this.dead = true
  }

  takeDamage() {
    if (this.invincibilityFrames > 0 || this.starFrames > 0) return
    
    if (this.isBig) {
      this.isBig = false
      this.height = 30
      this.invincibilityFrames = 120
    } else {
      this.die()
    }
  }
}
