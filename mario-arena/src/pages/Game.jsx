import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import GameCanvas from '../components/GameCanvas'
import { Link } from 'react-router-dom'

const Game = () => {
  const { user } = useAuth()
  const [gameState, setGameState] = useState('PLAYING') // PLAYING, FINISHED
  const [finalScore, setFinalScore] = useState(0)
  const [highScore, setHighScore] = useState(0)

  const submitScore = async (score, levelReached) => {
    const { data: existing } = await supabase
      .from('scores')
      .select('high_score, games_played')
      .eq('user_id', user.id)
      .single()

    const newHighScore = Math.max(existing?.high_score || 0, score)
    setHighScore(newHighScore)
    setFinalScore(score)

    await supabase
      .from('scores')
      .upsert({
        user_id: user.id,
        username: user.user_metadata.username,
        high_score: newHighScore,
        highest_level: levelReached,
        games_played: (existing?.games_played || 0) + 1,
        last_played: new Date().toISOString()
      }, { onConflict: 'user_id' })
    
    setGameState('FINISHED')
  }

  const handleGameOver = (score, level) => {
    submitScore(score, level)
  }

  const handleGameWin = (score) => {
    submitScore(score, 10)
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      {gameState === 'PLAYING' ? (
        <>
          <GameCanvas 
            username={user.user_metadata.username} 
            onGameOver={handleGameOver}
            onGameWin={handleGameWin}
          />
          <p style={{ fontSize: '0.6rem', color: '#aaa', marginTop: '10px' }}>
            ARROWS/WASD: MOVE | SPACE/UP: JUMP | SHIFT: RUN
          </p>
        </>
      ) : (
        <div className="card">
          <h2 style={{ color: '#ff0' }}>{finalScore >= highScore ? 'NEW RECORD!' : 'GAME OVER'}</h2>
          <div style={{ margin: '30px 0' }}>
            <p>YOUR SCORE: <span style={{ color: '#0f0' }}>{finalScore}</span></p>
            <p>YOUR BEST: {highScore}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <button onClick={() => setGameState('PLAYING')}>🔄 PLAY AGAIN</button>
            <Link to="/leaderboard"><button style={{ width: '100%', backgroundColor: '#2980b9' }}>🏆 LEADERBOARD</button></Link>
            <Link to="/profile"><button style={{ width: '100%', backgroundColor: '#7f8c8d' }}>👤 PROFILE</button></Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Game
