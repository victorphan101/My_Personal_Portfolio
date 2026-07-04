import React from 'react'
import './work.css'
import Works from './Works'

const Work = () => {
  return (
    <section className="work section" id="portfolio">
        <h2 className="section__title">Portfolio</h2>
        <span className="section__subtitle">Selected experience and portfolio highlights</span>

        <Works/>

        <h2 className="temp__comment">Click any card to open its subpage</h2>
    </section>
  )
}

export default Work
