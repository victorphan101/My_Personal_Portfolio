import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { AnimatedGroup, InView, TextEffect } from '../components/motion-primitives';
import { StatValue } from '../components/shared';
import { detailPath, experience, getRole, programs, projects, roles } from '../data';
import './pages.css';

const LENS_BY_ROLE = {
  personal: 'personal',
  'software-engineer': 'swe',
  'business-analyst': 'ba',
  'account-executive': 'ae',
};

const RolePage = () => {
  const { roleId } = useParams();
  const role = getRole(roleId);
  if (!role) return <Navigate to="/#roles" replace />;

  const lens = LENS_BY_ROLE[role.id];
  const featured = new Set(role.top3.map((t) => t.slug));
  const related = [...experience, ...projects, ...programs]
    .filter((item) => item.lenses?.includes(lens) && !featured.has(item.slug))
    .slice(0, 8);

  const index = roles.findIndex((r) => r.id === role.id);
  const prev = roles[(index - 1 + roles.length) % roles.length];
  const next = roles[(index + 1) % roles.length];

  return (
    <section className="page">
      <div className="container">
        <nav className="role-switch" aria-label="Choose a side">
          {roles.map((r) => (
            <Link
              key={r.id}
              to={r.path}
              className={`role-switch__item ${r.id === role.id ? 'role-switch__item--active' : ''}`}
              aria-current={r.id === role.id ? 'page' : undefined}
            >
              {r.id === role.id && (
                <motion.span layoutId="role-switch-pill" className="role-switch__pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />
              )}
              <span className="role-switch__label">{r.label}</span>
            </Link>
          ))}
        </nav>

        <div className="role-hero">
          <motion.span className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
            <i className={role.icon}></i> {role.eyebrow}
          </motion.span>
          <TextEffect as="h1" per="word" preset="fade-in-blur" className="role-hero__headline" key={role.id}>
            {role.headline}
          </TextEffect>
          <TextEffect as="p" per="line" preset="fade" delay={0.35} className="role-hero__intro">
            {role.intro}
          </TextEffect>
        </div>

        <h2 className="section-block__title">Top 3</h2>
        <AnimatedGroup preset="blur-slide" delay={0.3} stagger={0.12} className="top3">
          {role.top3.map((t, i) => {
            const to = t.to || detailPath(t.slug);
            return (
              <motion.div key={t.title} whileHover={{ y: -4 }} style={{ height: '100%' }}>
                <Link to={to} className="top3__card">
                  <span className="top3__rank">0{i + 1}</span>
                  <StatValue value={t.stat} className="top3__stat" />
                  <h3 className="top3__title">{t.title}</h3>
                  <p className="top3__detail">{t.detail}</p>
                  <span className="text-link top3__more">
                    Read more <i className="bx bx-right-arrow-alt"></i>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </AnimatedGroup>

        <InView className="traits">
          <span className="traits__label">{role.id === 'personal' ? 'Off the clock' : 'Traits'}</span>
          {role.traits.map((t) => (
            <span key={t} className="chip chip--lg">
              {t}
            </span>
          ))}
        </InView>

        {related.length > 0 && (
          <InView className="section-block">
            <h2 className="section-block__title">More {role.label.toLowerCase()} work</h2>
            <div className="row-list">
              {related.map((item) => (
                <Link key={item.slug} to={detailPath(item.slug)} className="row-link">
                  <span>
                    <span className="row-link__title">{item.title}</span>
                    <span className="row-link__org">{item.org}</span>
                  </span>
                  <span className="row-link__meta">
                    {item.period} <i className="bx bx-right-arrow-alt"></i>
                  </span>
                </Link>
              ))}
            </div>
          </InView>
        )}

        <nav className="role-nav" aria-label="Other sides">
          <Link to={prev.path} className="role-nav__link">
            <span className="role-nav__hint">← Previous</span>
            <span className="role-nav__name">{prev.label}</span>
          </Link>
          <Link to={next.path} className="role-nav__link role-nav__link--next">
            <span className="role-nav__hint">Next →</span>
            <span className="role-nav__name">{next.label}</span>
          </Link>
        </nav>
      </div>
    </section>
  );
};

export default RolePage;
