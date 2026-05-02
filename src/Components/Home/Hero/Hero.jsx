import React from 'react'
import imgRight from'../../../assets/Card.png'
import style from "./Hero.module.css"
export default function Hero() {
  return (
    <>
    <div className={style.container}>

      <div className={style.leftSection}>
        <h1>The <span className={style.spanStyle}>#1 </span>Job Board for 
          Hiring or Find your next job in<span className={style.spanStyle}>Egypt </span> </h1>
        <p>Each month, more than 3 million 
          job seekers turn to website in their search for work, 
          making over 140,000 applications every single day</p>
      </div>
            <div className={style.rightSection}>
        <img src={imgRight} alt="" />
      </div>
    </div>
    
    </>
  )
}
