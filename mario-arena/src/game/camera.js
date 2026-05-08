export class Camera {
  constructor(canvasWidth, canvasHeight, levelWidth) {
    this.x = 0
    this.y = 0
    this.width = canvasWidth
    this.height = canvasHeight
    this.levelWidth = levelWidth
  }

  update(playerX) {
    // Center player in the first 1/3 of the screen
    let targetX = playerX - this.width / 3
    
    // Constraints
    if (targetX < 0) targetX = 0
    if (targetX > this.levelWidth - this.width) targetX = this.levelWidth - this.width
    
    this.x = targetX
  }

  apply(ctx) {
    ctx.translate(-this.x, -this.y)
  }
}
