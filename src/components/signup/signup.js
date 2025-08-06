import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import './signup.css'
function Signup() {
  const [email,setEmail]=useState('')
  const [fullName, setFullname]=useState('')
  const [userName, setUserName]=useState('')
  const [password,setPassword]=useState('')
  return (
    <div className='main'>
      <div className='box'>
        <img src={logo} alt="" />
        <div className='box-1'>
        <h3>Sign up to see photos and videos from your friends.</h3>
        <button className='login'>Log in with Facebook</button>
        <div className='or'>
          <hr />
          <p>OR</p>
          <hr />
        </div>
        <div className='userinput'>
          <input 
          type="email"
          placeholder='Phone number, username, or email'
          id='mail'
          name='mail'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          defaultValue='john@gmail.com'
           />
           <input 
          type="text"
          id='fname'
          name='name'
          placeholder='Full name'
          value={fullName}
          onChange={(e)=>setFullname(e.target.value)}
          defaultValue='john williams'
           />
           <input 
          type="text"
          id='uname'
          name='name'
          placeholder='Username'
          value={userName}
          onChange={(e)=>setUserName(e.target.value)}
          defaultValue='john'
           />
           <input 
          type="password"
          id='password'
          name='password'
          placeholder='Password'
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          defaultValue='1234567890'
           />
        </div>
        <div className='msgs'>
        <p className='msg1'>People who use our service may have uploaded your contact information to Instagram. <span>Learn more.</span></p>
        <p className='msg2'>By signing up, you agree to our <span> Terms , Privacy Policy and Cookies Policy .</span></p>
        </div>
        <button className='signup'>Sign up</button>
        </div>
        </div>
        <div className='box-2'>
        <p>Have an account? 
          <Link  to='/login'>
            <span>Log in</span>
            </Link>
        </p>
        </div>
        <div className='box-3'>
          <p>Get the app.</p>
          <div className='box3-img'>
            <img src="" alt="" />
            <img src="" alt="" />
          </div>
        </div>
        <footer>
          <ul className='list1'>
            <li>Meta</li>
            <li>About</li>
            <li>Blog</li>
            <li>Jobs</li>
            <li>Help</li>
            <li>API</li>
            <li>Privacy</li>
            <li>Terms</li>
            <li>Top Accounts</li>
            <li>Hashtags</li>
            <li>Locations</li>
            <li>Instagram Lite</li>
            <li>Contact Uploading & Non-Users</li>
          </ul>
          <ul className='list2'>
            <li>English</li>
            <li>2022 Instagram from Meta</li>
          </ul>
        </footer>
    </div>
  )
}

export default Signup
