import React from 'react'
import logo from '../../assets/logo.png'
import './header.css'
import {Link} from 'react-router-dom'
function header() {
  return (
    <div className='main1'>
        <div className='sub1'>
          <div>
            <img className='logo' src={logo} alt="" />
            </div>
            <div className='logout'>
              <Link to='/login'>
                <button className='out'>Logout</button>
              </Link>
            </div>
            <div className='userchange'>
                <Link to='/login'>
                <button className='in'>Log in</button>
                </Link>
                <Link to='/signup'>
                <button className='signin'>Sign Up</button>
                </Link>
            </div>
        </div>
    </div>
  )
}

export default header
