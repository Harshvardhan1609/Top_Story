import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '20px',
      background: 'rgba(0,0,0,0.5)',
      alignItems: 'center'
    }}>
      <Link to="/" style={{ color: '#ff0000', fontSize: '1.2rem', fontWeight: 'bold' }}>MARIO ARENA</Link>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/leaderboard">LEADERBOARD</Link>
        {user ? (
          <>
            <Link to="/game" style={{ color: '#00ff00' }}>PLAY</Link>
            <Link to="/profile">PROFILE</Link>
            <button onClick={handleLogout} style={{ padding: '5px 10px', fontSize: '0.6rem' }}>LOGOUT</button>
          </>
        ) : (
          <>
            <Link to="/login">LOGIN</Link>
            <Link to="/register">REGISTER</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
