import React from 'react'
import { Link } from 'react-router-dom'
import styles from '../styles/landing.module.css'

const Landing = () => {
  return (
    <div className={styles.container}>
      <h1 className="mario-title">MARIO ARENA</h1>
      <p style={{ marginBottom: '40px', fontSize: '0.8rem' }}>A 10-LEVEL SUPER MARIO CHALLENGE</p>
      
      <div className={styles.ctaGroup}>
        <Link to="/game"><button className={styles.playBtn}>▶ START GAME</button></Link>
        <Link to="/leaderboard"><button className={styles.secondaryBtn}>🏆 LEADERBOARD</button></Link>
      </div>

      <div className={styles.authLinks}>
        <Link to="/login">LOGIN</Link> | <Link to="/register">REGISTER</Link>
      </div>

      <div className="walking-mario">🏃</div>
      
      <footer className={styles.footer}>
        USE ARROW KEYS + SPACE TO PLAY
      </footer>
    </div>
  )
}

export default Landing
