import React from 'react'
import bottomlogoImg from '../assets/bottom_logo.png'
import facebookImg from '../assets/fb.png'
import twitterImg from '../assets/twitter.png'
import linkedinImg from '../assets/linkedin.png'
import youtubeImg from '../assets/yt.png'
import skypeImg from '../assets/skp.png'
import '../styles/App.css'

const Footer = () => {
  return (
    <div>
      <footer className='footer'>
        <img src={bottomlogoImg} alt="bottom logo" />

        <div>
        <a href="https://www.facebook.com" alt='Facebook' target='blank'>
        <img src={facebookImg} />
        </a>

        <a href="https://www.twitter.com" alt="Twitter" target='blank'>
        <img src={twitterImg} />
        </a>

        <a href="https://www.linkedin.com" alt="Linkedin" target='blank'>
        <img src={linkedinImg} />
        </a>

        <a href="https://www.youtube.com" alt="Youtube" target='blank'>
        <img src={youtubeImg} />
        </a>
        
        <a href="https://www.skype.com" alt="skype" target='blank'>
        <img src={skypeImg} />
        </a>
        </div>
        
        <p>Copyrights Ⓒ PSDFreebies.com | All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Footer