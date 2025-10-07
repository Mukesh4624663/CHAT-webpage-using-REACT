import React from 'react'
import "./sidebar.css"
import {MdOutlineRssFeed,MdGroups,MdWork,MdGolfCourse} from "react-icons/md"
import {BsChatSquareTextFill,BsFillBookmarkStarFill,BsQuestionSquareFill,BsFillCalendarEventFill} from "react-icons/bs"
import { Users } from './../../dummydata';
import Closefriend from '../closefriend/Closefriend';

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebarwrapper">
        <ul className='sidebarlist'>
            <li className='sidebarlistitem'>
                <MdOutlineRssFeed className='sidebaricon'/>
                <span className="sidebarlistitemtext">Feed</span>
            </li>
            <li className='sidebarlistitem'>
                <BsChatSquareTextFill className='sidebaricon'/>
                <span className="sidebarlistitemtext">Chats</span>
            </li>
            <li className='sidebarlistitem'>
                <MdGroups className='sidebaricon'/>
                <span className="sidebarlistitemtext">Groups</span>
            </li>
            <li className='sidebarlistitem'>
                <BsFillBookmarkStarFill className='sidebaricon'/>
                <span className="sidebarlistitemtext">Bookmarks</span>
            </li>
            <li className='sidebarlistitem'>
                <BsQuestionSquareFill className='sidebaricon'/>
                <span className="sidebarlistitemtext">Questions</span>
            </li>
            <li className='sidebarlistitem'>
                <MdWork className='sidebaricon'/>
                <span className="sidebarlistitemtext">Jobs</span>
            </li>
            <li className='sidebarlistitem'>
                <BsFillCalendarEventFill className='sidebaricon'/>
                <span className="sidebarlistitemtext">Events</span>
            </li>
            <li className='sidebarlistitem'>
                <MdGolfCourse className='sidebaricon'/>
                <span className="sidebarlistitemtext">Courses</span>
            </li>
        </ul>
        <button className="sidebarbutton">Show More</button>
        <hr className='sidebarhr'/>
        <ul className="sidebarfriendlist">
            {Users.map((u)=>(<Closefriend key={u.id} user={u}/>))}
        </ul>
      </div>
    </div>
  )
}

export default Sidebar
