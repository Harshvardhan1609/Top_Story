export const TILE_SIZE = 32

export const TILE_TYPES = {
  EMPTY: 0,
  GROUND: 1,
  BRICK: 2,
  QUESTION: 3,
  PIPE_TOP: 4,
  PIPE_BODY: 5,
  PLATFORM: 6,
  LAVA: 7,
  FLAGPOLE: 8,
  BOSS_TRIGGER: 9
}

export const drawTile = (ctx, type, x, y, frame = 0) => {
  const tx = x * TILE_SIZE
  const ty = y * TILE_SIZE

  switch (type) {
    case TILE_TYPES.GROUND:
      ctx.fillStyle = '#8B4513' // Brown
      ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE)
      ctx.strokeStyle = '#5D2E0C'
      ctx.lineWidth = 2
      ctx.strokeRect(tx + 2, ty + 2, TILE_SIZE - 4, TILE_SIZE - 4)
      break
      
    case TILE_TYPES.BRICK:
      ctx.fillStyle = '#A0522D' // Sienna
      ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE)
      ctx.strokeStyle = '#000'
      ctx.lineWidth = 1
      ctx.strokeRect(tx, ty, TILE_SIZE, TILE_SIZE)
      // Brick lines
      ctx.beginPath()
      ctx.moveTo(tx, ty + TILE_SIZE/2)
      ctx.lineTo(tx + TILE_SIZE, ty + TILE_SIZE/2)
      ctx.moveTo(tx + TILE_SIZE/2, ty)
      ctx.lineTo(tx + TILE_SIZE/2, ty + TILE_SIZE/2)
      ctx.moveTo(tx + TILE_SIZE/4, ty + TILE_SIZE/2)
      ctx.lineTo(tx + TILE_SIZE/4, ty + TILE_SIZE)
      ctx.stroke()
      break

    case TILE_TYPES.QUESTION:
      const color = frame % 60 < 30 ? '#FFD700' : '#DAA520'
      ctx.fillStyle = color
      ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE)
      ctx.strokeStyle = '#000'
      ctx.strokeRect(tx, ty, TILE_SIZE, TILE_SIZE)
      ctx.fillStyle = '#000'
      ctx.font = '20px Arial'
      ctx.fillText('?', tx + 10, ty + 24)
      break

    case TILE_TYPES.PIPE_TOP:
      ctx.fillStyle = '#228B22' // Forest Green
      ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE)
      ctx.strokeStyle = '#000'
      ctx.strokeRect(tx, ty, TILE_SIZE, TILE_SIZE)
      break

    case TILE_TYPES.PIPE_BODY:
      ctx.fillStyle = '#228B22'
      ctx.fillRect(tx + 4, ty, TILE_SIZE - 8, TILE_SIZE)
      ctx.strokeStyle = '#000'
      ctx.strokeRect(tx + 4, ty, TILE_SIZE - 8, TILE_SIZE)
      break

    case TILE_TYPES.PLATFORM:
      ctx.fillStyle = '#CD853F'
      ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE/2)
      ctx.strokeStyle = '#000'
      ctx.strokeRect(tx, ty, TILE_SIZE, TILE_SIZE/2)
      break

    case TILE_TYPES.LAVA:
      const lavaColor = frame % 40 < 20 ? '#FF4500' : '#FF0000'
      ctx.fillStyle = lavaColor
      ctx.fillRect(tx, ty + 10, TILE_SIZE, TILE_SIZE - 10)
      break
      
    case TILE_TYPES.FLAGPOLE:
      ctx.fillStyle = '#ccc'
      ctx.fillRect(tx + 14, ty, 4, TILE_SIZE)
      if (y % 10 === 0) { // Top of pole
        ctx.fillStyle = '#f00'
        ctx.fillRect(tx + 4, ty, 10, 10)
      }
      break
  }
}
