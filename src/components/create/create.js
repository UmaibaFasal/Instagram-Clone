import React,{useState,useContext,Link} from 'react'
import { FirebaseContext } from '../../store/firebaseContext'
 
function Create(props) {
  /*const [name,setName]=useState['']
  const [caption,setCaption]=useState['']
  const [image,setImage]=useState(null)
  const {firebase}=useContext(FirebaseContext)
  const handleSubmit=()=>{
    firebase.storage().ref(`/images/${image.name}`).put(image).then(({ref})=>{
        
    })
  }*/
  return (
    <div className='createPost'>
      <div className='subPost'>
        <div className='postHeader'>
            <h3>{props.username}</h3>
        </div>
        <div className='postEntry'>
            <img src="" alt="post" />
        </div>
        <div className='buttonNext'>
        <Link to='/createInfo'>
            <button>next</button>
        </Link>
        </div>
      </div>
    </div>
  )
}

export default Create
