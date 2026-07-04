import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import { projectsData } from '../work/Data'
import "./header.css";

const Header = () => {
  /**Toggle Menu */
  const [Toggle, showMenu] = useState(false);
  const closeMenu = () => showMenu(false);

  const portfolioSections = [
    {
      title: 'Work',
      items: projectsData.filter((item) => item.category === 'work'),
    },
    {
      title: 'Projects',
      items: projectsData.filter((item) => item.category === 'project'),
    },
    {
      title: 'Volunteer',
      items: projectsData.filter((item) => item.category === 'volunteer'),
    },
  ];


  return (
    <header className="header">
        <nav className="nav container">
            <a href="index.html" className="nav__logo">Phan</a>

            <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>
                <ul className="nav__list grid">
                    <li className="nav__item">
                        <a href="#home" className="nav__link active-link" onClick={closeMenu}>
                            <i className="uil uil-estate nav__icon"></i>
                            Home
                        </a>
                    </li>
                    <li className="nav__item">
                        <a href="#about" className="nav__link" onClick={closeMenu}>
                            <i className="uil uil-user nav__icon"></i>
                            About
                        </a>
                    </li>
                    <li className="nav__item">
                        <a href="#skills" className="nav__link" onClick={closeMenu}>
                            <i className="uil uil-check-circle nav__icon"></i>
                            Skills
                        </a>
                    </li>
                    <li className="nav__item">
                        <a href="#qualifications" className="nav__link" onClick={closeMenu}>
                            <i className="uil uil-file-alt nav__icon"></i>
                            Qualifications
                        </a>
                    </li>
                    <li className="nav__item nav__item--portfolio">
                        <a href="#portfolio" className="nav__link nav__portfolio-link" onClick={closeMenu}>
                            <span className="nav__portfolio-label">
                                <i className="uil uil-briefcase-alt nav__icon"></i>
                                Portfolio
                            </span>
                            <i className="uil uil-angle-down nav__portfolio-caret"></i>
                        </a>

                        <div className="nav__submenu">
                            {portfolioSections.map((section) => (
                                <div className="nav__submenu-group" key={section.title}>
                                    <h3 className="nav__submenu-title">{section.title}</h3>
                                    <ul className="nav__submenu-list">
                                        {section.items.map((item) => (
                                            <li key={item.slug} className="nav__submenu-item">
                                                <Link
                                                    to={item.link}
                                                    className="nav__submenu-link"
                                                    onClick={closeMenu}
                                                >
                                                    {item.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </li>
                    <li className="nav__item">
                        <a href="#contact" className="nav__link" onClick={closeMenu}>
                            <i className="uil uil-message nav__icon"></i>
                            Contact
                        </a>
                    </li>
                </ul>
                <i className="uil uil-times nav__close" onClick={() => showMenu(!Toggle)}></i>
            </div>
            <div className="nav__toggle" onClick={() => showMenu(!Toggle)}>
                <i className="uil uil-apps"></i>
            </div>
        </nav>
    </header>

  )
}

export default Header


/**<li className="nav__item">
                        <a href="#extra" className="nav__link">
                            <i className="uil uil-scenery nav__icon"></i>
                            Gallery
                        </a>
                    </li> */