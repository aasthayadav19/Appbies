import React from 'react'
import androidImg from '../assets/android.png'
import appleImg from '../assets/apple.png'
import windowsImg from '../assets/windows.png'
import verticalmobileImg from '../assets/mobile_vertical.png'
import '../styles/App.css'

const Updates = () => {
  return (
    <div>
      <section id='pricing' className='pricing'>
        <h2>Download & Updates</h2>

        <div className='update_and_news'>
          <div>
            <a className='update' href="#">
              <img src={androidImg} alt="android" />
              <p>21.18</p>
              <p>Downloads</p>
            </a>

            <a className='update' href="#">
              <img src={appleImg} alt="apple" />
              <p>21.18</p>
              <p>Downloads</p>
            </a>

             <a className='update' href="#">
              <img src={windowsImg} alt="windows" />
              <p>21.18</p>
              <p>Downloads</p>
            </a>
          </div>

         <div className="newsletter">
          <p>We promise, your mail never will be spam.</p>
          <form>
            <input id='email' className='email' placeholder='Enter Email address' type="email" name='email' pattern='[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3)$' />
            <input id='sbm' className='submit' type="submit" name='submit' value='SUBMIT'/>
          </form>
         </div>
        </div>

        <img src={verticalmobileImg} alt="vertical mobile img" />
      </section>
    </div>
  )
}

export default Updates