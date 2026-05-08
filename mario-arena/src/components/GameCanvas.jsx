import React, { useRef, useEffect, useState } from 'react'
import { GameEngine } from '../game/engine'
import { Camera } from '../game/camera'
import { drawPlayer, drawEnemy, drawHUD } from '../game/renderer'
import { drawTile, TILE_SIZE } from '../game/tiles'
import { level1 } from '../game/levels/level1'
import { level2 } from '../game/levels/level2'
import { level3 } from '../game/levels/level3'
import { level4 } from '../game/levels/level4'
import { level5 } from '../game/levels/level5'
import { level6 } from '../game/levels/level6'
import { level7 } from '../game/levels/level7'
import { level8 } from '../game/levels/level8'
import { level9 } from '../game/levels/level9'
import { level10 } from '../game/levels/level10'

const LEVELS = [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10]

const GameCanvas = ({ username, onGameOver, onGameWin }) => {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const cameraRef = useRef(null)
  const keysRef = useRef({})
  const [levelIdx, setLevelIdx] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Init Engine
    engineRef.current = new GameEngine(LEVELS[levelIdx], username)
    cameraRef.current = new Camera(800, 500, LEVELS[levelIdx].width)

    let animationId
    let lastTime = performance.now()

    const loop = (time) => {
      const deltaTime = time - lastTime
      lastTime = time

      const engine = engineRef.current
      const camera = cameraRef.current

      // Update
      engine.update(keysRef.current, deltaTime)
      camera.update(engine.player.x)

      if (engine.state.status === 'LEVEL_WIN') {
        if (levelIdx < LEVELS.length - 1) {
          setLevelIdx(prev => prev + 1)
          return
        } else {
          onGameWin(engine.state.score)
          return
        }
      }

      if (engine.state.status === 'GAME_OVER') {
        onGameOver(engine.state.score, levelIdx + 1)
        return
      }

      // Draw
      ctx.clearRect(0, 0, 800, 500)
      
      // Sky
      ctx.fillStyle = engine.level.isBossLevel ? '#222' : '#5c94fc'
      ctx.fillRect(0, 0, 800, 500)

      ctx.save()
      camera.apply(ctx)

      // Draw Tiles
      const map = engine.level.map
      for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
          if (map[r][c] !== 0) {
            drawTile(ctx, map[r][c], c, r, engine.frame)
          }
        }
      }

      // Draw Items
      engine.items.forEach(item => {
        if (!item.collected) {
          ctx.fillStyle = item.type === 'MUSHROOM' ? '#f00' : (item.type === 'STAR' ? '#ff0' : '#ffd700')
          ctx.fillRect(item.x, item.y, item.width, item.height)
        }
      })

      // Draw Enemies
      engine.enemies.forEach(enemy => drawEnemy(ctx, enemy, engine.frame))

      // Draw Player
      drawPlayer(ctx, engine.player, engine.frame)

      ctx.restore()

      // Draw HUD
      drawHUD(ctx, engine.state, username)

      animationId = requestAnimationFrame(loop)
    }

    animationId = requestAnimationFrame(loop)

    const handleKeyDown = (e) => keysRef.current[e.key] = true
    const handleKeyUp = (e) => keysRef.current[e.key] = false

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [levelIdx, username])

  return (
    <canvas 
      ref={canvasRef} 
      width={800} 
      height={500} 
      style={{ 
        border: '4px solid #fff', 
        backgroundColor: '#000',
        imageRendering: 'pixelated',
        width: '100%',
        maxWidth: '800px',
        display: 'block',
        margin: '20px auto'
      }} 
    />
  )
}

export default GameCanvas
