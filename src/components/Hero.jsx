import React from 'react'
import bgImg from '../assets/tlo.png'
import Navbar from './Navbar'
import phoneImg from '../assets/phone.png'
import '../styles/App.css'

const Hero = () => {
  return (
    <header className="header">
      <img
        className="bg_img"
        src={bgImg}
        alt="background"
      />
      <Navbar />

      <div className="container">
        <div>
          <h1>
            Showcase your App
            <br />
            "with" <strong>Psdfreebies.com</strong>
          </h1>

          <p>
            Proin scelerisque fringilla magna bibendum dui tempor
            <br />
            vel integer accumsan fermentum.
          </p>

          <a className="download" href="#">
            Download
          </a>
        </div>

        <div className="phones">
          <img src={phoneImg} alt="phones" />
        </div>
      </div>
    </header>
  )
}

export default Hero
