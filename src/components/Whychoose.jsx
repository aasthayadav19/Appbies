import React from 'react'
import mobileImg from '../assets/mobile.png'
import '../styles/App.css'

const Whychoose = () => {
  return (
    <div>
      <section id='about' className='about'>
        <div>
          <h2>Why Choose Appbies</h2>
          <p>Choose your native platform and download the app FREE!</p>
        </div>

        <div className="content">
          <div className="left_section">
            <div>
              <h3>CLEAN CODE AND RESPONSIVE</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat doloremque blanditiis reprehenderit alias natus explicabo, perspiciatis totam iste dicta beatae quae. Iusto fugiat repudiandae nemo.</p>
            </div>

            <div>
              <h3>CSS3 ANIMATIONS</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus voluptatum nostrum sint illo assumenda doloremque illum facere quae mollitia, iure non suscipit enim inventore in!</p>
            </div>

            <div>
              <h3>GORGEOUS DESIGN</h3>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam quaerat, tenetur impedit culpa veritatis, perferendis rerum eaque sunt, facere voluptatum est? Velit animi qui voluptate?</p>
            </div>
          </div>

          <div>
              <img src={mobileImg} alt="mobile screen" /></div> 

          <div className="right_section">
            <div>
              <h3>EASY TO CUSTOMIZE</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem distinctio saepe veritatis eos quae molestias? Impedit quas labore adipisci provident cumque reiciendis saepe voluptatem voluptas.</p>
            </div>

            <div>
              <h3>EXPRESS LAYOUT</h3>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex amet quas ab cum dignissimos labore vero veritatis dolorum, laudantium, maiores aliquid temporibus! Sint, voluptas nihil?</p>
            </div>

            <div>
              <h3>EASY TO CUSTOMIZE</h3>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet aliquam possimus cum quaerat beatae, tempora labore, vero molestiae excepturi illo, odio consectetur dolor rem repellendus.</p>
            </div>
          
        </div>      
      </div>    
      </section>
    </div>
  )
}

export default Whychoose