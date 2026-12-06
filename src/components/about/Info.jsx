import React from 'react'

const Info = () => {
  return (
    <div className="about__info grid">
        <div className="about__box">
            <i className="bx bx-award about__icon"></i>
            <h3 className="about__title">Education</h3>
            <span className="about__subtitle">MSBA @ UC Irvine · B.S. Software Engineering, Cal Poly SLO</span>
        </div>

        <div className="about__box">
            <i className='bx bx-basketball about__icon'></i>
            <h3 className="about__title">Hobbies</h3>
            <span className="about__subtitle">Basketball, Gym, Running, Coffee Runs</span>
        </div>

        <div className="about__box">
            <i className='bx bx-list-check about__icon'></i>
            <h3 className="about__title">Interests</h3>
            <span className="about__subtitle">Sports Business, Data Analytics, Community Tech</span>
        </div>
    </div>
    )
}

export default Info
