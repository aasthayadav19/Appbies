import React from 'react'
import '../styles/App.css'
import logoNav from '../assets/logo.png'

const Navbar = () => {
  return (
    <div className="navigation">

      <div>
        <a href="#">
          <img src={logoNav} alt="Logo" />
        </a>
      </div>

      <nav className="desktop_menu">
        <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#screenshot">Screenshot</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#team">Team</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

    </div>
  )
}

export default Navbar
