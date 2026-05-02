import React from 'react'
import style from './Categories.module.css'
import { marking, accounting, human, security, management, content } from '../../../assets/CategoriesImage'

export default function Categories() {
    return (
        <>
            <div className={`${style.container} mainContainer`}>
                <h2 className='title'>Popular Job Categories</h2>
                <p>2024 jobs live - 293 added today
                    Explore the marketplace.</p>

                <div className={style.cards}>

                    <div className={style.card}>

                        <img src={marking} alt="" />
                        <div className={style.text}>
                            <h3>Markting</h3>
                            <p>10k+ Jobs</p>
                        </div>
                    </div>


                    <div className={style.card}>
                        <img src={accounting} alt="" />
                        <div className={style.text}>
                            <h3>Accounting / Finance</h3>
                            <p>10k+ Jobs</p>
                        </div>
                    </div>

                    <div className={style.card}>
                        <img src={human} alt="" />
                        <div className={style.text}>
                            <h3>Human Resource</h3>
                            <p>10k+ Jobs</p>
                        </div>
                    </div>

                    <div className={style.card}>
                        <img src={security} alt="" />
                        <div className={style.text}>
                            <h3>Security Analyst</h3>
                            <p>10k+ Jobs</p>
                        </div>

                    </div>


                    <div className={style.card}>
                        <img src={management} alt="" />
                        <div className={style.text}>
                            <h3>Management</h3>
                            <p>10k+ Jobs</p>
                        </div>

                    </div>


                    <div className={style.card}>
                        <img src={content} alt="" />
                        <div className={style.text}>
                            <h3>Content Creator </h3>
                            <p>10k+ Jobs</p>
                        </div>
                    </div>



                </div>
                <button className={`buttonDifalt ${style.cate}`}>
                    <a className={`buttonDifalt ${style.cate}`}> All Categories </a>
                </button>

            </div>
        </>
    )
}
