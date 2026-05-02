import React from 'react'
import style from './Home.module.css'
import Hero from '../../Components/Home/Hero/Hero'
import Stats from '../../Components/Home/Stats/Stats'
import Categories from '../../Components/Home/Categories/Categories'
import Jops from '../../Components/Home/Jops/Jops'
export default function Home() {
  return (
    <>
      <div className={style.homeContainer}>

        <Hero></Hero>
        <Stats></Stats>
        <Categories></Categories>
        <Jops></Jops>
      </div>

    </>
  )
}
