import React from 'react'
import { Link } from 'react-router-dom'

import "./footer.css";

const Footer = () => {
  return (
    <div className="footer">
        <div className="footer__container container">
            <h1 className="footer__title">PrimeTime</h1>

            <ul className="footer__list">
                <li><Link to="/#roles" className="footer__link">About</Link></li>
                <li><Link to="/experience" className="footer__link">Experience</Link></li>
                <li><Link to="/projects" className="footer__link">Projects</Link></li>
                <li><Link to="/leadership" className="footer__link">Leadership</Link></li>
                <li><Link to="/contact" className="footer__link">Contact</Link></li>
            </ul>

            <div className="footer__social">
                <a href="https://www.facebook.com/victorphan101" className="footer__social-link" >
                    <i className="bx bxl-facebook"></i>
                </a>

                <a href="https://www.instagram.com/victor.prime_time/" className="footer__social-link">
                    <i className="bx bxl-instagram"></i>
                </a>

                <a href="https://www.linkedin.com/in/victor-phan-07b2951b1/" className="footer__social-link">
                    <i className="bx bxl-linkedin"></i>
                </a>

                <a href="https://github.com/victorphan101" className="footer__social-link">
                    <i className="bx bxl-github"></i>
                </a>
            </div>
        </div>
    </div>
  )
}

export default Footer
