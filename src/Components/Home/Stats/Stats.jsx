import React from 'react'
import style from './Stats.module.css'
export default function Stats() {
    return (
        <>
            <div className={style.container}>
                <div className={style.card}>
                    <h2>30k+</h2>
                    <h3>Job Seeker</h3>
                    <p>We always provide people a complete solution upon focused of any business</p>
                </div>

                <div className={style.card}>
                    <h2>10k+</h2>
                    <h3>Vacant jobs</h3>
                    <p>We always provide people a complete solution upon focused of any business</p>
                </div>

                <div className={style.card}>
                    <h2>20k+</h2>
                    <h3>Company</h3>
                    <p>We always provide people a complete solution upon focused of any business</p>
                </div>
            </div>
        </>
    )
}
