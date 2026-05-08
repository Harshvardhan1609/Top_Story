import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { Link } from 'react-router-dom'

const Profile = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from('scores')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (!error) {
        setStats(data)
      }
      setLoading(false)
    }

    if (user) fetchStats()
  }, [user])

  if (loading) return <div className="card">LOADING...</div>

  return (
    <div style={{ padding: '20px' }}>
      <div className="card">
        <h2>PLAYER PROFILE</h2>
        <div style={{ textAlign: 'left', margin: '20px 0', fontSize: '0.8rem' }}>
          <p>USERNAME: <span style={{ color: '#ff0' }}>{user.user_metadata.username}</span></p>
          <p>MEMBER SINCE: {new Date(user.created_at).toLocaleDateString()}</p>
          <hr style={{ margin: '15px 0' }} />
          <p>HIGH SCORE: <span style={{ color: '#0f0' }}>{stats?.high_score || 0}</span></p>
          <p>HIGHEST LEVEL: {stats?.highest_level || 1}</p>
          <p>GAMES PLAYED: {stats?.games_played || 0}</p>
        </div>
        <Link to="/game">
          <button style={{ width: '100%', marginBottom: '10px' }}>PLAY AGAIN</button>
        </Link>
      </div>
    </div>
  )
}

export default Profile
