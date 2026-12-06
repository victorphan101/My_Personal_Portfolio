import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatedGroup, InView } from '../components/motion-primitives';
import { PageHeader } from '../components/shared';
import { awards, detailPath, education, programs } from '../data';
import './pages.css';

const CredentialsPage = () => (
  <section className="page">
    <div className="container">
      <PageHeader title="Credentials" subtitle="Education, programs and honors" />

      <h2 className="section-block__title">Education</h2>
      <AnimatedGroup preset="blur-slide" className="cred-grid">
        {education.map((e) => (
          <div key={e.title} className="cred-card">
            <i className="uil uil-graduation-cap cred-card__icon"></i>
            <h3 className="cred-card__title">{e.title}</h3>
            <span className="cred-card__org">{e.org}</span>
            <span className="cred-card__period">{e.period}</span>
          </div>
        ))}
      </AnimatedGroup>

      <InView className="section-block">
        <h2 className="section-block__title">Programs & certifications</h2>
        <AnimatedGroup preset="blur-slide" inView className="cred-grid">
          {programs.map((p) => (
            <div key={p.slug} className="cred-card">
              <i className="uil uil-award cred-card__icon"></i>
              <h3 className="cred-card__title">{p.title}</h3>
              <span className="cred-card__org">{p.org}</span>
              <span className="cred-card__period">{p.period}</span>
              <p className="cred-card__summary">{p.summary}</p>
              <Link to={detailPath(p.slug)} className="text-link">
                Details <i className="bx bx-right-arrow-alt"></i>
              </Link>
            </div>
          ))}
        </AnimatedGroup>
      </InView>

      <InView className="section-block">
        <h2 className="section-block__title">Awards & honors</h2>
        <AnimatedGroup preset="blur-slide" inView className="cred-grid">
          {awards.map((a) => (
            <div key={a.title} className="cred-card">
              <i className="uil uil-trophy cred-card__icon"></i>
              <h3 className="cred-card__title">{a.title}</h3>
              <span className="cred-card__period">{a.detail}</span>
            </div>
          ))}
        </AnimatedGroup>
      </InView>
    </div>
  </section>
);

export default CredentialsPage;
