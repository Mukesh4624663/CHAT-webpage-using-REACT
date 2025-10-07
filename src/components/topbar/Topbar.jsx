import React from 'react'
import './Topbar.css'
import {BsSearch} from "react-icons/bs"
import {BsPersonCircle,BsFillChatRightDotsFill} from "react-icons/bs"
import {IoMdNotifications} from "react-icons/io"

const Topbar = () => {
  return (
    <div className='topbarcontainer'>
        <div className="topbarleft">
            <span className='logo'>Lamasocial</span>
        </div>
        <div className="topbarcenter">
            <div className="searchbar">
                <BsSearch className='searchicon'/>
                <input type="text" placeholder='Search for Friend, Post or Video' className="searchinput" />
            </div>
        </div>
        <div className="topbarright">
            <div className="topbarlinks">
                <span className='topbarlink'>Homepage</span>
                <span className='topbarlink'>Timeline</span>
            </div>
            <div className="topbaricons">
                <div className="topbariconitme">
                    <BsPersonCircle/>
                    <span className="topbariconbadge">1</span>
                </div>
                <div className="topbariconitme">
                    <BsFillChatRightDotsFill/>
                    <span className="topbariconbadge">1</span>
                </div>
                <div className="topbariconitme">
                    <IoMdNotifications/>
                    <span className="topbariconbadge">1</span>
                </div>
            </div>
            <img src='https://i1.wp.com/www.anmolsms.com/wp-content/uploads/2020/12/674fd3eb7946f914d0eea28d90d0e2a2-1.jpg?ssl=1' alt='no_image' className='topbarimg'/>
        </div>
    </div>
  )
}

export default Topbar
