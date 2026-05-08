import { Player } from './player'
import { Enemy } from './enemies'
import { Item } from './items'
import { stompSound, coinSound, powerUpSound, gameOverSound, levelWinSound } from './audio'

export class GameEngine {
  constructor(levelData, username) {
    this.level = levelData
    this.player = new Player()
    this.player.gameEngine = this
    this.enemies = levelData.enemies.map(e => new Enemy(e.x, e.y, e.type))
    this.items = []
    this.username = username
    
    this.state = {
      score: 0,
      lives: 3,
      coins: 0,
      level: levelData.name,
      time: 200,
      status: 'PLAYING' // PLAYING, PAUSED, LEVEL_WIN, GAME_OVER, GAME_WIN
    }

    this.frame = 0
    this.lastTime = 0
    this.timerAcc = 0
  }

  update(keys, deltaTime) {
    if (this.state.status !== 'PLAYING') return

    this.frame++
    this.timerAcc += deltaTime
    if (this.timerAcc >= 1000) {
      this.state.time--
      this.timerAcc = 0
      if (this.state.time <= 0) this.player.die()
    }

    this.player.update(keys, this.level)
    
    if (this.player.dead) {
      this.handlePlayerDeath()
      return
    }

    // Update Enemies
    this.enemies.forEach(enemy => {
      enemy.update(this.level)
      this.checkPlayerEnemyCollision(enemy)
    })

    // Update Items
    this.items.forEach(item => {
      item.update(this.level)
      this.checkPlayerItemCollision(item)
    })

    // Check Level Complete
    this.checkLevelComplete()
    
    // Boss Logic if Level 10
    if (this.level.isBossLevel) this.handleBossLogic()
  }

  checkPlayerEnemyCollision(enemy) {
    if (enemy.dead || this.player.dead) return

    const p = this.player
    if (p.x < enemy.x + enemy.width && p.x + p.width > enemy.x &&
        p.y < enemy.y + enemy.height && p.y + p.height > enemy.y) {
      
      // Star power
      if (p.starFrames > 0) {
        this.killEnemy(enemy, 200)
        return
      }

      // Stomp check
      if (p.vy > 0 && p.y + p.height < enemy.y + enemy.height / 2) {
        if (enemy.type === 'BOWSER') {
          this.hitBowser(enemy)
        } else {
          this.killEnemy(enemy, 100)
          p.vy = -8 // Bounce
          stompSound()
        }
      } else {
        p.takeDamage()
      }
    }
  }

  killEnemy(enemy, pts) {
    enemy.dead = 1
    this.state.score += pts
  }

  hitBowser(bowser) {
    bowser.health--
    this.player.vy = -10
    stompSound()
    if (bowser.health <= 0) {
      bowser.dead = 1
      this.state.score += 5000
    } else {
      bowser.speedMult += 0.5
    }
  }

  checkPlayerItemCollision(item) {
    if (item.collected) return
    const p = this.player
    if (p.x < item.x + item.width && p.x + p.width > item.x &&
        p.y < item.y + item.height && p.y + p.height > item.y) {
      
      item.collected = true
      if (item.type === 'COIN') {
        this.addCoin()
      } else if (item.type === 'MUSHROOM') {
        p.powerUp()
      } else if (item.type === 'STAR') {
        p.starFrames = 600 // 10 seconds
      }
    }
  }

  addCoin() {
    this.state.coins++
    this.state.score += 50
    coinSound()
    if (this.state.coins >= 100) {
      this.state.lives++
      this.state.coins = 0
    }
  }

  handlePlayerDeath() {
    this.state.lives--
    if (this.state.lives <= 0) {
      this.state.status = 'GAME_OVER'
      gameOverSound()
    } else {
      // Restart level
      this.resetLevel()
    }
  }

  resetLevel() {
    this.player = new Player()
    this.player.gameEngine = this
    this.state.time = 200
    this.enemies = this.level.enemies.map(e => new Enemy(e.x, e.y, e.type))
    this.items = []
  }

  checkLevelComplete() {
    const tx = Math.floor(this.player.x / 32)
    const ty = Math.floor(this.player.y / 32)
    if (this.level.map[ty] && this.level.map[ty][tx] === 8) {
      this.state.status = 'LEVEL_WIN'
      this.state.score += this.state.time * 10
      levelWinSound()
    }
  }

  handleBossLogic() {
    // Bowser shoots fireballs every 2 seconds
    if (this.frame % 120 === 0) {
      const bowser = this.enemies.find(e => e.type === 'BOWSER' && !e.dead)
      if (bowser) {
        this.enemies.push(new Enemy(bowser.x, bowser.y + 40, 'FIREBALL'))
      }
    }
  }

  spawnItem(r, c, type) {
    this.items.push(new Item(c * 32, r * 32 - 32, type))
  }
}
