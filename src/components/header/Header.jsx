import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { roles } from '../../data';
import { AnimatedBackground } from '../motion-primitives';
import { useIntroDone } from '../intro/IntroContext';
import Resume from '../../assets/Resume-Victor-Phan-Analytics.pdf';
import './header.css';

const workLinks = [
  { to: '/experience', label: 'Experience', desc: 'Jobs & internships', icon: 'uil uil-briefcase-alt' },
  { to: '/projects', label: 'Projects', desc: 'Software & analytics builds', icon: 'uil uil-apps' },
  { to: '/leadership', label: 'Leadership & Volunteer', desc: 'Student orgs & community', icon: 'uil uil-users-alt' },
];

const aboutLinks = roles.map((r) => ({ to: r.path, label: r.label, desc: r.tagline, icon: r.icon }));

const navItems = [
  { id: 'home', label: 'Home', to: '/', icon: 'uil uil-estate', match: (p) => p === '/' },
  { id: 'about', label: 'About', icon: 'uil uil-user', menu: aboutLinks, match: (p) => p.startsWith('/about') },
  {
    id: 'work',
    label: 'Work',
    icon: 'uil uil-briefcase-alt',
    menu: workLinks,
    match: (p) => ['/experience', '/projects', '/leadership', '/portfolio'].some((x) => p.startsWith(x)),
  },
  { id: 'credentials', label: 'Credentials', to: '/credentials', icon: 'uil uil-award', match: (p) => p.startsWith('/credentials') },
  { id: 'contact', label: 'Contact', to: '/contact', icon: 'uil uil-message', match: (p) => p.startsWith('/contact') },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.96, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { type: 'spring', bounce: 0.2, duration: 0.35 } },
  exit: { opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.15 } },
};

const Dropdown = ({ items, onNavigate }) => (
  <motion.div className="nav__dropdown" variants={dropdownVariants} initial="hidden" animate="visible" exit="exit">
    <AnimatedBackground enableHover className="nav__dropdown-bg" transition={{ type: 'spring', bounce: 0.15, duration: 0.3 }}>
      {items.map((item) => (
        <Link key={item.to} data-id={item.to} to={item.to} className="nav__dropdown-link" onClick={onNavigate}>
          <span className="nav__dropdown-icon">
            <i className={item.icon}></i>
          </span>
          <span className="nav__dropdown-text">
            <span className="nav__dropdown-label">{item.label}</span>
            <span className="nav__dropdown-desc">{item.desc}</span>
          </span>
        </Link>
      ))}
    </AnimatedBackground>
  </motion.div>
);

const Header = () => {
  const { pathname } = useLocation();
  const introDone = useIntroDone();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <nav className="nav container" aria-label="Main">
        <Link to="/" className="nav__logo" onClick={close} aria-label="PrimeTime, home">
          {introDone && (
            <motion.span layoutId="brand" className="nav__brand" transition={{ type: 'spring', bounce: 0.15, duration: 0.8 }}>
              PrimeTime
            </motion.span>
          )}
        </Link>

        {/* Desktop */}
        <ul className="nav__list nav__list--desktop">
          {navItems.map((item) => {
            const active = item.match(pathname);
            const open = openMenu === item.id;
            return (
              <li
                key={item.id}
                className="nav__item"
                onMouseEnter={() => item.menu && setOpenMenu(item.id)}
                onMouseLeave={() => item.menu && setOpenMenu(null)}
                onFocus={() => item.menu && setOpenMenu(item.id)}
                onBlur={(e) => {
                  if (item.menu && !e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null);
                }}
              >
                {item.menu ? (
                  <button
                    type="button"
                    className={`nav__link ${active ? 'active-link' : ''}`}
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(open ? null : item.id)}
                  >
                    {item.label}
                    <motion.i className="uil uil-angle-down nav__caret" animate={{ rotate: open ? 180 : 0 }} />
                  </button>
                ) : (
                  <NavLink to={item.to} className={`nav__link ${active ? 'active-link' : ''}`} onClick={close}>
                    {item.label}
                  </NavLink>
                )}

                {active && <motion.span layoutId="nav-underline" className="nav__underline" />}

                <AnimatePresence>{item.menu && open && <Dropdown items={item.menu} onNavigate={close} />}</AnimatePresence>
              </li>
            );
          })}
        </ul>

        <motion.a
          href={Resume}
          download="Victor-Phan-Resume.pdf"
          className="nav__resume"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Résumé <i className="uil uil-import"></i>
        </motion.a>

        <button type="button" className="nav__toggle" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
          <i className="uil uil-apps"></i>
        </button>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="nav__scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.div
              className="nav__sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', bounce: 0.1, duration: 0.45 }}
            >
              <div className="nav__sheet-row">
                {navItems
                  .filter((i) => !i.menu)
                  .map((item) => (
                    <Link key={item.id} to={item.to} className={`nav__sheet-link ${item.match(pathname) ? 'active-link' : ''}`} onClick={close}>
                      <i className={item.icon}></i>
                      {item.label}
                    </Link>
                  ))}
              </div>

              {navItems
                .filter((i) => i.menu)
                .map((item) => (
                  <div key={item.id} className="nav__sheet-group">
                    <h3 className="nav__sheet-title">{item.label}</h3>
                    <div className="nav__sheet-grid">
                      {item.menu.map((m) => (
                        <Link key={m.to} to={m.to} className={`nav__sheet-sublink ${pathname === m.to ? 'active-link' : ''}`} onClick={close}>
                          <i className={m.icon}></i>
                          {m.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

              <a href={Resume} download="Victor-Phan-Resume.pdf" className="button button--flex nav__sheet-resume">
                Download Résumé <i className="uil uil-import button__icon"></i>
              </a>

              <button type="button" className="nav__close" aria-label="Close menu" onClick={close}>
                <i className="uil uil-times"></i>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
