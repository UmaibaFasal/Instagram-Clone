import React,  {useState} from 'react'
import './post.css'
function post(props) {
    return (
    <div className='Main'>
      <div className='Sub'>
        <div className='postHeader'>
            <h3>{props.username}</h3>
        </div>
        <div className='postImage'>
            <img src={props.img} alt=""/>
        </div>
        <div className='postCaption'>
            <p><strong>{props.username}</strong></p><p>{props.caption}</p>
        </div>
      </div>
    </div>
  )
}

export default post
