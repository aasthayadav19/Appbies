import React from 'react'
import videoImg from '../assets/video.png'
import '../styles/App.css'


const Videoshowcase = () => {
  return (
    <div>
      <section id='team' className='team'>
        <h2>App Video Showcase</h2>
        <div className='videowrap'>
          <video id='video' controls poster={videoImg} width='770' height={450}>
            <source  src={videoImg} type='video'/>
          </video>

          <button type="button" id="play">
          ▶
          </button>
        </div>
        </section> 
    </div>
  )
}

export default Videoshowcase