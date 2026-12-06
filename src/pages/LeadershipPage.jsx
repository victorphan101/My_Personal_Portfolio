import React from 'react';
import { AnimatedGroup, InView } from '../components/motion-primitives';
import { ItemCard, PageHeader } from '../components/shared';
import { leadership, volunteer } from '../data';
import './pages.css';

const LeadershipPage = () => (
  <section className="page">
    <div className="container">
      <PageHeader title="Leadership & Volunteer" subtitle="Building Vietnamese student communities and campus programs" />

      <h2 className="section-block__title">Leadership</h2>
      <AnimatedGroup preset="blur-slide" className="card-grid">
        {leadership.map((item) => (
          <ItemCard key={item.slug} item={item} />
        ))}
      </AnimatedGroup>

      <InView className="section-block">
        <h2 className="section-block__title">Volunteer</h2>
        <AnimatedGroup preset="blur-slide" inView className="volunteer-grid">
          {volunteer.map((item) => (
            <ItemCard key={item.slug} item={item} compact />
          ))}
        </AnimatedGroup>
      </InView>
    </div>
  </section>
);

export default LeadershipPage;
