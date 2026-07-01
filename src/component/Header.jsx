import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="app-header">
      <nav className="header-nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/form">Post Blog</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header