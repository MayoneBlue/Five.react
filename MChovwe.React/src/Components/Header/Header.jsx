import React, { useState } from 'react'
import "./Header.css"
import { useNavigate } from 'react-router-dom'
import { CiMenuBurger, CiSearch } from "react-icons/ci"
import { IoTriangle } from "react-icons/io5";


const Header = () => {
  const Navigate = useNavigate()
  const [media, setmedia] = useState(false)
  return (
    <div className='header'>
      <div className="logo"><h1>GADGETS</h1></div>
      <nav>
        <ul>
          <li onClick={() => Navigate("/")}>Home</li>
          <li onClick={() => Navigate("/about")}>About</li>
          <li onClick={() => Navigate("/search")}>Search</li>
          <li onClick={() => Navigate("/contact")}>Contact</li>
        </ul>
      </nav>
      <div className="but">
        {
          media ?   <div className="nah">
          <IoTriangle />
          <div className="hah">
            <button>Sign Up</button>
            <button>Log In</button>
          </div>
        </div>
        : null
        }
        <div className="go">
          <CiMenuBurger fontSize={40} onClick={()=> setmedia(!media)} /></div>
       
        <button className='uu'>Sign Up</button>
        <button className='uu'>Log In</button>
      </div>
    </div>
  )
}

export default Header
