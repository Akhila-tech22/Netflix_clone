import React, { useEffect, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_icon from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const navRef = useRef();
 
  const [movie, setMovie] = useState()

  useEffect(() => {
    window.addEventListener('scroll', () => {  /*event listen when user scroll */
      if(window.scrollY >= 80) {   /* from top page , how much px scorll */
        navRef.current.classList.add('nav-dark')
      } else {
           navRef.current.classList.remove('nav-dark')
      }
    })
  }, [])

  const [open, setOpen] = useState(false)

  return (
    <div ref= {navRef} className='navbar'>
     <div className="navbar-left">
  <img src={logo} alt="" />
  
  <button className="hamburger" onClick={() => setOpen(!open)}>
    &#9776; {/* simple hamburger icon */}
  </button>

  <ul className={open ? "open" : ""}>
    <li><Link to="/" className="plain-link">Home</Link></li>
    <li>TV Shows</li>
    <li>Movies</li>
    <li>New & Popular</li>
    <li><Link to="/mylist" className="plain-link">My List</Link></li>
    <li>Browse by Languages</li>
  </ul>
</div>

      <div className="navbar-right">
        <img src={search_icon} alt=""  className='icons'/>
        <p>Children</p>
         <img src={bell_icon} alt=""  className='icons'/>
         <div className="navbar-profile">
           <img src={profile_icon} alt=""  className='profile'/>
            <img src={caret_icon} alt="" />
            <div className="dropdown">
              <p onClick={() => {logout()}}>Sign Out of Netflix</p>
            </div>
         </div>
      </div>
    </div>
  )
}

export default Navbar