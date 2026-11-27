import React from 'react'
import androidImg from '../assets/android.png'
import appleImg from '../assets/apple.png'
import '../styles/App.css'

const Download = () => {
  return (
    <div>
      <section className='choose_platform'>
        <div id="particles_js">
          
        </div>

        <div>
          <h2>Get it for Free</h2>
          <p>Choose your native platform and download the app FREE!</p>

          <div className='free'>
            <div className="download">
              <img src={androidImg} alt="android" />
              <a href="#">Google Play</a>
            </div>

            <div className='download'>
              <img src={appleImg} alt="iOS" />
              <a href="#">iOS AppStore</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Download