import React from 'react'
import callImg from '../assets/call.png'
import mailImg from '../assets/mail.png'
import addresImg from '../assets/adres.png'
import chatImg from '../assets/czat.png'
import '../styles/App.css'

const Support = () => {
  return (
    <div>
      <section id='contact' className='contact'>
        <h2>App Support</h2>

        <div>
          <form>
            <input placeholder="Full Name" type="text" name="username" pattern="[a-zA-Z\s]+" title="Name must have alphabet characters only e.g. John"></input>

            <input placeholder="Email" type="email" name="email" pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$"></input>

            <textarea placeholder="Message" name="desc"></textarea>

            <input id="form_sbm" type="submit" name="submit" value="SUBMIT"></input>
          </form>

          <div className="contact_info">
            <div>
              <img src={callImg} alt="call icon" />
              <p>+91 98260 12345</p>
            </div>

            <div>
              <img src={mailImg} alt="mail icon" />
              <p>info@appbies.com</p>
              <p>support@appbies.com</p>
            </div>

            <div>
              <img src={addresImg} alt="addressImg" />
              <p>84, 100 Feet Road</p>
              <p>Indiranagar, Bengaluru, KA</p>
            </div>
          </div>

          <div className="chat">
            <h4>Online Chat</h4>
            <img className= 'chat_img' src={chatImg} alt="czat" />
            <p>Aastha Yadav</p>
            <a href="#">ONLINE</a>
            <button>START CHAT</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Support