import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import styles from '../styles/leaderboard.module.css'

const Leaderboard = () => {
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchScores = async () => {
    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .order('high_score', { ascending: false })
      .limit(20)

    if (!error) {
      setScores(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchScores()

    // Real-time subscription
    const subscription = supabase
      .channel('public:scores')
      .on('postgres_changes', { event: '*', table: 'scores' }, () => {
        fetchScores()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [])

  if (loading) return <div className="card">LOADING...</div>

  const top3 = scores.slice(0, 3)
  const rest = scores.slice(3)

  return (
    <div className={styles.container}>
      <h2>🏆 LEADERBOARD <span className={styles.live}>LIVE</span></h2>
      
      <div className={styles.podium}>
        {top3[1] && (
          <div className={`${styles.podiumItem} ${styles.silver}`}>
            <div className={styles.rank}>2ND</div>
            <div className={styles.username}>{top3[1].username}</div>
            <div className={styles.score}>{top3[1].high_score}</div>
          </div>
        )}
        {top3[0] && (
          <div className={`${styles.podiumItem} ${styles.gold}`}>
            <div className={styles.rank}>1ST</div>
            <div className={styles.username}>{top3[0].username}</div>
            <div className={styles.score}>{top3[0].high_score}</div>
          </div>
        )}
        {top3[2] && (
          <div className={`${styles.podiumItem} ${styles.bronze}`}>
            <div className={styles.rank}>3RD</div>
            <div className={styles.username}>{top3[2].username}</div>
            <div className={styles.score}>{top3[2].high_score}</div>
          </div>
        )}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>RANK</th>
            <th>PLAYER</th>
            <th>SCORE</th>
            <th>LVL</th>
          </tr>
        </thead>
        <tbody>
          {rest.map((score, index) => (
            <tr key={score.id}>
              <td>{index + 4}</td>
              <td>{score.username}</td>
              <td>{score.high_score}</td>
              <td>{score.highest_level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Leaderboard
