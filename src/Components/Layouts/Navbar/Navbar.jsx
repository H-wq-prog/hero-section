import React from 'react'
import logo from "../../../assets/ButtonContainer.png"
import style from "./Navbar.module.css"
export default function Navbar() {
  return (
    <>
      <div className={style.container}>
        <div className={style.imageLogo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={style.linksLayout}>
          <div className={style.links}>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Find Jobs</a></li>
              <li><a href="#">Aout Us</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className={style.buttom}>
            <button className={style.reg}><a href="#" className={style.reg}>Register</a></button>
            <button className={`buttonDifalt ${style.Sign}`}><a href="#" className={`buttonDifalt ${style.Sign}`}>Sign Up</a></button>
          </div>
        </div>
      </div>
    </>
  )
}

