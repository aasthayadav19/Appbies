import React from 'react'
import feature1 from '../assets/feature1.png'
import feature2 from '../assets/feature2.png'
import feature3 from '../assets/feature3.png'
import feature4 from '../assets/feature4.png'
import screenImg from '../assets/screens.png'
import '../styles/App.css'

const Features = () => {
  return (
    <div>
      <section id='features' className='features'>
        <div>
          <h2>Some Amazing Features</h2>
          <div className='all_features'>
            
            <div className="feature">
              <div className="feature_circle">
                <img src={feature1} alt="feature1" />
              </div>
              <p>EASY TO CUSTOMIZE</p>
            </div>

            <div className="feature">
              <div className="feature_circle">
                <img src={feature2} alt="feature2" />
              </div>
              <p>RESPONSIVE DESIGN</p>
            </div>

            <div className="feature">
              <div className="feature_circle">
                <img src={feature3} alt="feature3" />
              </div>
              <p>PERFECT SHOWCASE</p>
            </div>

            <div className="feature">
              <div className="feature_circle">
                <img src={feature4} alt="feature4" />
              </div>
              <p>APP STORE SUPPORT</p>
            </div>          
           
          </div>
        </div>

        <div>
          <img src={screenImg} alt="screens" />
        </div>
      </section>
    </div>
  )
}

export default Features