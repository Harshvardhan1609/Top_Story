import { TILE_SIZE } from './tiles'

export const drawPlayer = (ctx, player, frame) => {
  const { x, y, width, height, state, invincibilityFrames, starFrames } = player
  
  if (invincibilityFrames > 0 && frame % 4 < 2) return

  // Star power effect
  if (starFrames > 0) {
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff']
    ctx.shadowBlur = 10
    ctx.shadowColor = colors[frame % colors.length]
  }

  // Body
  ctx.fillStyle = player.isBig ? '#ff0000' : '#ff0000'
  ctx.fillRect(x, y + height * 0.4, width, height * 0.6) // Overalls/Legs
  
  // Blue overalls overlay
  ctx.fillStyle = '#0000ff'
  ctx.fillRect(x + width*0.2, y + height * 0.5, width*0.6, height*0.4)

  // Face
  ctx.fillStyle = '#ffdbac'
  ctx.fillRect(x + width*0.1, y + height * 0.1, width*0.8, height*0.4)
  
  // Hat
  ctx.fillStyle = '#ff0000'
  ctx.fillRect(x, y, width, height * 0.2)
  
  // Mustache & Eyes
  ctx.fillStyle = '#000'
  ctx.fillRect(x + width * 0.6, y + height * 0.2, width * 0.3, height * 0.1) // Mustache
  ctx.fillRect(x + width * 0.7, y + height * 0.15, width * 0.1, height * 0.1) // Eye

  ctx.shadowBlur = 0
}

export const drawEnemy = (ctx, enemy, frame) => {
  const { x, y, width, height, type, dead } = enemy
  if (dead && dead > 20) return

  switch (type) {
    case 'GOOMBA':
      ctx.fillStyle = '#8B4513'
      if (dead) {
        ctx.fillRect(x, y + height/2, width, height/2)
      } else {
        ctx.beginPath()
        ctx.ellipse(x + width/2, y + height/2, width/2, height/2, 0, 0, Math.PI * 2)
        ctx.fill()
        // Feet
        ctx.fillStyle = '#000'
        const footOffset = Math.sin(frame * 0.2) * 5
        ctx.fillRect(x, y + height - 5, 8, 5)
        ctx.fillRect(x + width - 8, y + height - 5, 8, 5)
      }
      break
    
    case 'KOOPA':
      ctx.fillStyle = dead ? '#f00' : '#0f0'
      ctx.fillRect(x, y, width, height)
      ctx.strokeStyle = '#000'
      ctx.strokeRect(x, y, width, height)
      break

    case 'FLYING_GOOMBA':
      ctx.fillStyle = '#8B4513'
      ctx.fillRect(x, y, width, height)
      ctx.fillStyle = '#fff'
      const wingY = Math.sin(frame * 0.3) * 10
      ctx.fillRect(x - 10, y + wingY, 10, 10)
      ctx.fillRect(x + width, y + wingY, 10, 10)
      break

    case 'FIREBALL':
      ctx.fillStyle = '#ff4500'
      ctx.beginPath()
      ctx.arc(x + width/2, y + height/2, width/2, 0, Math.PI * 2)
      ctx.fill()
      break

    case 'BOWSER':
      ctx.fillStyle = '#ffa500'
      ctx.fillRect(x, y, width, height)
      ctx.fillStyle = '#228B22' // Shell
      ctx.fillRect(x + width*0.2, y + height*0.1, width*0.6, height*0.8)
      ctx.fillStyle = '#fff' // Spikes
      ctx.fillRect(x + width*0.3, y - 10, 5, 10)
      ctx.fillRect(x + width*0.6, y - 10, 5, 10)
      break
  }
}

export const drawHUD = (ctx, gameState, username) => {
  const { score, lives, coins, level, time } = gameState
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
  ctx.fillRect(0, 0, 800, 60)

  ctx.fillStyle = '#fff'
  ctx.font = '14px "Press Start 2P"'
  
  // Row 1
  ctx.fillText(username.substring(0, 8).toUpperCase(), 20, 25)
  ctx.fillText('SCORE', 350, 25)
  ctx.fillText('LEVEL', 600, 25)
  ctx.fillText('TIME', 720, 25)

  // Row 2
  const heartIcon = '❤️'.repeat(lives)
  ctx.fillText(heartIcon || 'DEAD', 20, 50)
  ctx.fillText(score.toString().padStart(6, '0'), 350, 50)
  ctx.fillText(level, 600, 50)
  ctx.fillText(time.toString().padStart(3, '0'), 720, 50)

  // Coins below score
  ctx.font = '10px "Press Start 2P"'
  ctx.fillText(`🪙 x${coins.toString().padStart(2, '0')}`, 350, 75)
}
