import React from 'react'
import Header from '../components/header/header'
import Post from '../components/posts/post'
import img1 from '../assets/image1.jpg'
import img2 from '../assets/image2.jpg'
import img3 from '../assets/image3.jpg'
function home(props) {
  return (
    <div>
      <Header/>
      <Post username={"Umaiba"} img={img1} caption={"Sky is not the limit!!"}/>
      <Post username={"Shezin"} img={img2} caption={"Beauty of India"}/>
      <Post username={"Abaan"} img={img3} caption={"Venice!"}/>
    </div>
  )
}

export default home