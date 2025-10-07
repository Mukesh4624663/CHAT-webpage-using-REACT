import React from 'react'
import {MdPermMedia} from "react-icons/md"
import {AiFillTags} from 'react-icons/ai'
import {ImLocation2} from "react-icons/im"
import {BsEmojiSunglassesFill} from "react-icons/bs"
import "./share.css"

const Share = () => {
  return (
    <div className='share'>
        <div className="sharewrapper">
            <div className="sharetop">
                <img src='https://i1.wp.com/www.anmolsms.com/wp-content/uploads/2020/12/674fd3eb7946f914d0eea28d90d0e2a2-1.jpg?ssl=1' alt='no_image' className='shareprofileimg'/>
                <input placeholder="What's in your mind safak?" className='shareinput'/>
            </div>
            <hr className='sharehr'/>
            <div className="sharebottom">
                <div className="shareoptions">
                    <div className="shareoption">
                        <MdPermMedia className='shareicon'color="tomato"/>
                        <span className="shareoptiontext">Photo or Video</span>
                    </div>
                    <div className="shareoption">
                        <AiFillTags className='shareicon' color='blue'/>
                        <span className="shareoptiontext">Tag</span>
                    </div>
                    <div className="shareoption">
                        <ImLocation2 className='shareicon'color='green'/>
                        <span className="shareoptiontext">Location</span>
                    </div>
                    <div className="shareoption">
                        <BsEmojiSunglassesFill className='shareicon' color='grey'/>
                        <span className="shareoptiontext">Feelings</span>
                    </div>
                </div>
                <button className="sharebutton">Share</button>
            </div>
        </div>
    </div>
  )
}

export default Share
