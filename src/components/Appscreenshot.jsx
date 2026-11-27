import React from 'react'
import mobileImg from '../assets/mobile.png'
import '../styles/App.css'

const Appscreenshot = () => {
  return (
    <div>
      <div id='screenshot' className="screens">
        <h2>App Screenshots</h2>
        <div className="screen_images">
         <div className='prev slick-arrow'>
          <p></p>
         </div>

         <div className='screen_screenshots'>
          <img src={mobileImg} alt="mobile" />
          <img src={mobileImg} alt="mobile" />
          <img src={mobileImg} alt="mobile" />
         </div>

         <div className='next slick-arrow'>
          <p></p>
         </div>
        </div>
      </div>
    </div>
  )
}

export default Appscreenshot