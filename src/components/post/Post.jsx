import React from 'react'
import {MdOutlineMoreVert} from "react-icons/md";
import "./post.css"
import { Users } from '../../dummydata';
import { useState } from 'react';


const Posts = ({post}) => {
  // console.log(post)

  // const user = Users.filter((u)=>(u.id===1))
  // console.log(user[0].username)

  const[like,setlike] = useState(post.like)
  const[isliked,setisliked] = useState(false)

  const likehandler= ()=>{
    setlike(isliked? like-1:like+1)
    setisliked(!isliked);
  }

  return (
    <div className='post'>
      <div className="postwrapper">
        <div className="posttop">
          <div className="posttopleft">
            <img src='https://i1.wp.com/www.anmolsms.com/wp-content/uploads/2020/12/674fd3eb7946f914d0eea28d90d0e2a2-1.jpg?ssl=1' alt='no_image' className='postprofileimg'/>
            {/* <img src={ Users.filter((u)=>u.id === post?.userId)[0].username} alt="" /> */}
            <span className="postusername">{ Users.filter((u)=>u.id === post?.userId)[0].username}</span>
            <span className="postdate">{post.date}</span>
          </div>
          <div className="posttopright">
            <MdOutlineMoreVert/>
          </div>
        </div>
        <div className="postcenter">
          <span className="posttext">{post?.desc}</span>
          <img src='https://e0.pxfuel.com/wallpapers/692/714/desktop-wallpaper-beautiful-nature-latest-beauty-nature.jpg'className='postimg' alt='no_image'/>
          {/* <img src={post.photo}className='postimg' alt='no_image'/> */}
        </div>
        <div className="postbottom">
          <div className="postbottomleft">
            <img onClick={likehandler} src="data:image/png;base64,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" alt="no_image" className='likeicon' />
            <img onClick={likehandler} src="data:image/png;base64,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" alt="no_image" className='likeicon' />
            <span className="postlikecounter">{like} People like it</span>
          </div>
          <div className="postbottomright">
            <div className="postcommenttext">{post.comment} Comments</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Posts
