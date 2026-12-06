/**
 * The four "sides" a visitor can explore. Each top-3 item links to the detail
 * page of the experience/project it comes from (see `slug`).
 */
export const roles = [
  {
    id: 'personal',
    path: '/about/personal',
    label: 'Personal',
    short: 'Personal',
    icon: 'bx bx-basketball',
    tagline: 'Who I am off the clock',
    tags: 'Basketball · NBA FBOS · Community',
    eyebrow: 'Personal',
    headline: 'Sports fan, community builder, and a big believer in showing up.',
    intro:
      'Most people call me PrimeTime. I grew up on basketball, now spend my weekends inside SoFi, Intuit Dome and Dignity Health Sports Park, and have spent years building Vietnamese student communities across California.',
    top3: [
      {
        stat: 'NBA',
        title: 'Future Basketball Operations Star',
        detail: 'Selected for the NBA’s five-month FBOS program covering roster construction, scouting, analytics and the CBA.',
        slug: 'nba-future-basketball-operations-stars',
      },
      {
        stat: '1,000+',
        title: 'Community builder',
        detail: 'TVSA Vice President for 150+ members and school-wide festivals that reached 1,000+ students and residents. UVSA Staff Member of the Month.',
        slug: 'tvsa-vice-president',
      },
      {
        stat: '5×',
        title: 'Dean’s List & President’s List',
        detail: 'Five Dean’s List terms and the 2024–25 President’s List while working and leading student orgs.',
        to: '/credentials',
      },
    ],
    traits: ['Basketball', 'Gym', 'Running', 'Coffee runs', 'Sports management'],
  },
  {
    id: 'software-engineer',
    path: '/about/software-engineer',
    label: 'Software Engineer',
    short: 'Engineer',
    icon: 'uil uil-brackets-curly',
    tagline: 'Full-stack apps & ML',
    tags: 'React · TypeScript · Node · Python',
    eyebrow: 'Software Engineer',
    headline: 'I build full-stack products that hold up in production.',
    intro:
      'Cal Poly Software Engineering graduate. I’ve shipped Angular and React frontends, Node and Python backends, LLM tooling and tested capstone software for real clients.',
    top3: [
      {
        stat: '99.9%',
        title: 'Blockchain app · Hexfork',
        detail: 'Modular TypeScript/Node + Angular system that processed 10,000+ secure in-game asset transactions in its first month.',
        slug: 'software-developer-intern-hexfork',
      },
      {
        stat: '10K+',
        title: 'LLM research tool · Cal Poly LAEP',
        detail: 'LangChain + React resource backed by a scraper that compiled 10,000+ ethical considerations from 50+ sources.',
        slug: 'laep-research-assistant',
      },
      {
        stat: 'CI/CD',
        title: 'Vet Simulation Dashboard · UC Davis',
        detail: 'Led the React/TypeScript frontend with Jest tests and Azure deploys through GitHub Actions.',
        slug: 'veterinary-simulation-dashboard',
      },
    ],
    traits: ['Full-stack (Angular, React, Node)', 'Test-driven (Jest, JUnit)', 'Hackathon builder', 'Works across time zones'],
  },
  {
    id: 'business-analyst',
    path: '/about/business-analyst',
    label: 'Business Analyst',
    short: 'Analyst',
    icon: 'uil uil-chart-line',
    tagline: 'Data → decisions',
    tags: 'Power BI · SQL · ML modeling',
    eyebrow: 'Business Analyst',
    headline: 'I turn messy operational data into decisions leaders can act on.',
    intro:
      'MSBA candidate at UCI Paul Merage. Power BI, PostgreSQL and ML modeling across solar sales operations, AI data quality at Meta and sports front-office analytics.',
    top3: [
      {
        stat: 'BI',
        title: 'Sales dashboards · Havenhub',
        detail: 'Power BI KPI dashboards and PostgreSQL CTE/window-function pipelines that informed sales strategy.',
        slug: 'data-analyst-intern',
      },
      {
        stat: 'KPI',
        title: 'AI data quality · Meta',
        detail: 'Quality audit frameworks, root cause analysis and vendor KPI reviews for LLM labeling programs.',
        slug: 'data-labeling-analyst',
      },
      {
        stat: '952',
        title: 'Waymo expansion model',
        detail: 'Ranked 952 U.S. cities with a composite ExpansionScore; Random Forest at 90% accuracy.',
        slug: 'waymo-expansion-analysis',
      },
    ],
    traits: ['Structured thinker', 'SQL + Power BI fluent', 'Root-cause driven', 'Stakeholder-ready storyteller'],
  },
  {
    id: 'account-executive',
    path: '/about/account-executive',
    label: 'Account Executive',
    short: 'Account Exec',
    icon: 'uil uil-ticket',
    tagline: 'Selling the experience',
    tags: 'LA Thunder · Clippers · Galaxy',
    eyebrow: 'Account Executive',
    headline: 'A relationship builder who turns fans into founding members.',
    intro:
      'Founding Account Executive for the Los Angeles Thunder (Major League Volleyball), backed by premium member service with the Chargers, Clippers and Galaxy.',
    top3: [
      {
        stat: 'Day 1',
        title: 'Founding AE · LA Thunder',
        detail: 'Full-cycle sales of season memberships, premium and group tickets, while building the franchise’s prospecting playbook.',
        slug: 'account-executive-la-thunder',
      },
      {
        stat: '3',
        title: 'Pro teams, premium service',
        detail: 'Clippers Member Services, Galaxy Premium Concierge and Chargers Game Day: retention through personal service.',
        slug: 'member-services-la-clippers',
      },
      {
        stat: '$100K+',
        title: 'Sponsorships & fundraising',
        detail: 'CRM-driven outreach raised $6K+ from sponsors, and agile event operations helped raise $100K+ for Tet Festival.',
        slug: 'uvsa-secretary',
      },
    ],
    traits: ['Consultative', 'Resilient prospector', 'CRM-disciplined', 'Community-first'],
  },
];

export const getRole = (id) => roles.find((role) => role.id === id);
