import React,{useState} from 'react'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom';
import './login.css'
function Login() {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('')
  return (
      <div className='main'>
      <div className='box'>
        <img src={logo} alt="" />
        <div className='box-1'>
        <div className='userinput'>
          <input 
          type="email"
          id='mail'
          name='mail'
          placeholder='Phone number, username, or email'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          defaultValue='john@gmail.com'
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
        <button className='signup'>Log in</button>
        <div className='or'>
          <hr />
          <p>OR</p>
          <hr />
        </div>
        <p className='fb'>Log in with Facebook</p>
        <p className='forgot'>Forgot password?</p>
        </div>
        </div>
        <div className='box-2'>
        <p>Don't have an account? <Link to='/signup'><span>Sign up</span></Link></p>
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

export default Login
