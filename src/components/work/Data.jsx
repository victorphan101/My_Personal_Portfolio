import ASI from '../../assets/ASI.jpg';
import Hexfork from '../../assets/hexfork.jpg';
import iXperience from '../../assets/iXperience.jpg';
import SLO__Hacks23 from '../../assets/open__path.jpg';
import SLO__Hacks22 from '../../assets/desend.jpg';
import HackSC22 from '../../assets/hacksc22.jpg';
import TVSA__Internal from '../../assets/tvsa__club.jpg';
import UVSA_Tet from '../../assets/uvsa_tet.jpg';
import UVSA_Camp from '../../assets/uvsa__camp.jpg';
import Committee__Head from '../../assets/pcw_com_head.jpg';
import WOW from '../../assets/wow__leader.jpg';
import LAEP from '../../assets/LAEP.png';
import CSC309 from '../../assets/MyInventory.png'

/**
 * "https://github.com/Castro19/LAEP-GPT"
 * "https://github.com/Luke7787/ImmaculateInventors"
 * "https://www.asi.calpoly.edu/discover-asi/about-asi/"
 * "https://www.linkedin.com/company/hexfork/?originalSubdomain=uk"
 * 'https://www.ixperience.co/who-we-are'
 * 'https://devpost.com/software/open-path?ref_content=user-portfolio&ref_feature=in_progress'
 * 'https://devpost.com/software/desend'
 * 'https://devpost.com/software/twitch-chat-sentiment-analyzer'
 * 'https://tetfestival.org/about/'
 * 'https://uvsa.org/camp/'
 * 'https://www.instagram.com/polyculturalweekend/'
 * 'https://orientation.calpoly.edu/wow/home'
 * 
 */

export const projectsData = [
    {
        id: 1,
        image: HackSC22,
        title: 'Twitch Chat Sentiment Analyzer',
        company: 'HackSC 2022',
        category: 'project',
        slug: 'twitch-chat-sentiment-analyzer',
        period: 'February 2022 - March 2022',
        summary: 'A browser extension that analyzes live Twitch chat sentiment in real time.',
        highlights: [
            'Applied HTML/CSS/JavaScript, Python, Flask, and Socket.io to build a browser extension that collects live Twitch chat data.',
            'Used NLTK Sentiment Intensity Analyzer to determine positivity rates from the current tab and streamer messages.',
        ],
        links: [
            { label: 'GitHub', url: 'https://github.com/likhity/twitch-stream-chat-analyzer' },
            { label: 'Devpost', url: 'https://devpost.com/software/twitch-chat-sentiment-analyzer' },
        ],
        link: '/portfolio/twitch-chat-sentiment-analyzer'
    },
    {
        id: 2,
        image: SLO__Hacks22,
        title: 'DeSend',
        company: 'SLO Hacks 2022',
        category: 'project',
        slug: 'desend',
        period: 'March 2022 - April 2022',
        summary: 'A landing page and payment flow concept for a VR marketplace.',
        highlights: [
            'Spearheaded development of the landing page using Angular, HTML, CSS, TypeScript, and Bootstrap.',
            'Integrated DeSo coin cryptocurrency as a payment method for a customized Virtual Reality Oculus marketplace.',
        ],
        links: [
            { label: 'Devpost', url: 'https://devpost.com/software/desend' },
            { label: 'GitHub', url: 'https://github.com/desend-tech/desend---landing/tree/main/descend-landing' },
        ],
        link: '/portfolio/desend'
    },
    {
        id: 3,
        image: SLO__Hacks23,
        title: 'Open Path',
        company: 'SLO Hacks 2023',
        category: 'project',
        slug: 'openpath',
        period: 'May 2023 - June 2023',
        summary: 'A safe-space location discovery platform built for inclusive navigation.',
        highlights: [
            'Implemented Google Maps and Amadeus Safe Space APIs to suggest diverse and inclusive locations.',
            'Designed and developed a ReactJS website with a minimal interface for easy navigation.',
        ],
        links: [
            { label: 'Devpost', url: 'https://devpost.com/software/open-path?ref_content=user-portfolio&ref_feature=in_progress' },
            { label: 'GitHub', url: 'https://github.com/OpenPathApp/open-path' },
        ],
        link: '/portfolio/openpath'
    },
    {
        id: 4,
        image: CSC309,
        title: 'My Inventory - Immaculate Inventors',
        company: 'Cal Poly Computer Science and Software Engineering Department',
        category: 'project',
        slug: 'my-inventory-immaculate-inventors',
        period: 'January 2024 - June 2024',
        summary: 'An inventory application focused on secure login and robust database behavior.',
        highlights: [
            'Implemented bcrypt hashing to securely salt and hash user passwords for login.',
            'Extended the Java backend with JUnit and Mockito tests to validate behavior and database updates.',
        ],
        links: [
            { label: 'GitHub', url: 'https://github.com/Luke7787/ImmaculateInventors/tree/main' },
        ],
        link: '/portfolio/my-inventory-immaculate-inventors'
    },
    {
        id: 5,
        image: LAEP,
        title: 'Veterinary Simulation Dashboard',
        company: 'UC Davis Vetama',
        category: 'project',
        slug: 'veterinary-simulation-dashboard',
        period: 'September 2024 - June 2025',
        summary: 'A responsive dashboard for veterinary trainees and clinics at UC Davis Vetama.',
        highlights: [
            'Developed the student dashboard in React, TypeScript, Tailwind CSS, and RESTful APIs.',
            'Led front-end development and contributed to agile product management using Jira, GitHub Actions, and Microsoft Azure.',
            'Implemented Jest unit and API tests to improve reliability and maintainability.',
        ],
        links: [
            { label: 'GitHub', url: 'https://github.com/CPSECapstone/VS-Frontend' },
            { label: 'Azure Demo', url: 'https://gray-bush-0c1bf981e.6.azurestaticapps.net/signin' },
        ],
        link: '/portfolio/veterinary-simulation-dashboard'
    },
    {
        id: 6,
        image: LAEP,
        title: 'Supervised Learning with Chainer',
        company: 'UC Berkeley Deep RL Bootcamp',
        category: 'project',
        slug: 'supervised-learning-with-chainer',
        period: 'July 2024 - September 2024',
        summary: 'A supervised learning project focused on MLP training and performance logging.',
        highlights: [
            'Implemented Gradient Descent optimization, an MLP, and logging for test loss and accuracy in Python using Chainer.',
            'Trained on Kuzushiji-MNIST and achieved classification accuracy above 80% while exploring backpropagation and overfitting detection.',
            'Adapted project materials from Berkeley Deep RL Bootcamp and Stanford CS231N.',
        ],
        links: [],
        link: '/portfolio/supervised-learning-with-chainer'
    },
    {
        id: 7,
        image: LAEP,
        title: 'Breast Cancer Classification & Clustering Analysis',
        company: 'Python Data Science Project',
        category: 'project',
        slug: 'breast-cancer-classification-clustering-analysis',
        period: 'July 2025 - August 2025',
        summary: 'A Python machine learning project combining classification and clustering analysis.',
        highlights: [
            'Built classification models including Logistic Regression, Decision Tree, and Random Forest on the Breast Cancer Wisconsin dataset.',
            'Preprocessed data with StandardScaler and evaluated models with confusion matrices, classification reports, and feature importance plots.',
            'Applied K-Means clustering with the Elbow Method, ARI validation, PCA, and visualizations using matplotlib and seaborn.',
        ],
        links: [],
        link: '/portfolio/breast-cancer-classification-clustering-analysis'
    },
    {
        id: 8,
        image: LAEP,
        title: 'Milwaukee Bucks Trade Market Analysis',
        company: 'UCI Paul Merage School of Business',
        category: 'project',
        slug: 'milwaukee-bucks-trade-market-analysis',
        period: 'October 2025 - December 2025',
        summary: 'A Moneyball-inspired analysis for finding undervalued NBA players.',
        highlights: [
            'Built a machine learning framework to identify undervalued NBA players using advanced metrics across 578 players.',
            'Engineered a salary-efficiency Value Score to quantify cost-performance gaps under salary cap constraints.',
            'Trained and evaluated five classification models, achieving up to 82% accuracy and identifying nonlinear predictors of salary inefficiency.',
        ],
        links: [],
        link: '/portfolio/milwaukee-bucks-trade-market-analysis'
    },
    {
        id: 9,
        image: LAEP,
        title: 'Waymo Expansion Analysis',
        company: 'UCI Paul Merage School of Business',
        category: 'project',
        slug: 'waymo-expansion-analysis',
        period: 'October 2025 - December 2025',
        summary: 'A market expansion analysis that ranked U.S. cities for autonomous vehicle deployment.',
        highlights: [
            'Led a data-driven market expansion analysis evaluating 952 U.S. cities using Census, AV regulatory, and crime datasets.',
            'Built a composite ExpansionScore to rank deployment viability and benchmarked Decision Tree, Random Forest, and Gaussian Naive Bayes models.',
            'Recommended a phased rollout strategy projected to increase ridership 20–30% while minimizing regulatory and operational risk.',
        ],
        links: [],
        link: '/portfolio/waymo-expansion-analysis'
    },
    {
        id: 10,
        image: LAEP,
        title: 'OKC Thunder Market',
        company: 'Data Analytics Project',
        category: 'project',
        slug: 'okc-thunder-market',
        period: 'December 2025 - Present',
        summary: 'An ongoing analysis project focused on market and team dynamics for the OKC Thunder.',
        highlights: [
            'Currently extending the analysis into market, roster, and performance trends.',
            'Building toward a polished portfolio case study with the same data-driven workflow as the other projects.',
        ],
        links: [],
        link: '/portfolio/okc-thunder-market'
    },
    {
        id: 11,
        image: ASI,
        title: 'Membership Services Assistant',
        company: 'Associated Students Inc.',
        category: 'work',
        slug: 'membership-services-assistant',
        period: 'May 2023 - June 2025',
        link: '/portfolio/membership-services-assistant'
    },
    {
        id: 12,
        image: Hexfork,
        title: 'Software Developer Intern',
        company: 'Hexfork',
        category: 'work',
        slug: 'software-developer-intern-hexfork',
        period: 'May 2023 - July 2023',
        link: '/portfolio/software-developer-intern-hexfork'
    },  
    {
        id: 13,
        image: iXperience,
        title: 'Software Engineer Intern',
        company: 'iXperience',
        category: 'work',
        slug: 'software-engineer-intern-ixperience',
        period: 'January 2022',
        link: '/portfolio/software-engineer-intern-ixperience'
    },
    {
        id: 14,
        image: ASI,
        title: 'Facility Supervisor',
        company: 'Cal Poly Associated Students Inc.',
        category: 'work',
        slug: 'facility-supervisor',
        period: 'July 2024 - June 2025',
        link: '/portfolio/facility-supervisor'
    },
    {
        id: 15,
        image: LAEP,
        title: 'Data Analyst Intern',
        company: 'Havenhub',
        category: 'work',
        slug: 'data-analyst-intern',
        period: 'July 2025 - September 2025',
        link: '/portfolio/data-analyst-intern'
    },
    {
        id: 16,
        image: ASI,
        title: 'Game Day Associate, Member Services',
        company: 'Los Angeles Chargers',
        category: 'work',
        slug: 'game-day-associate-member-services',
        period: 'July 2025 - Present',
        link: '/portfolio/game-day-associate-member-services'
    },
    {
        id: 17,
        image: LAEP,
        title: 'Data Labeling Analyst',
        company: 'Tundra Technical Solutions - On Assignment at Meta',
        category: 'work',
        slug: 'data-labeling-analyst',
        period: 'October 2025 - Present',
        link: '/portfolio/data-labeling-analyst'
    },
    {
        id: 18,
        image: TVSA__Internal,
        title: 'Intercollegiate Council Representative',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'uvsa-intercollegiate-council-representative',
        period: 'June 2024 - Present',
        link: '/portfolio/uvsa-intercollegiate-council-representative'
    },
    {
        id: 19,
        image: UVSA_Tet,
        title: 'Volunteers Committee Dispatch Staff, Tet Festival',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'tet-festival-volunteers-committee-dispatch-staff',
        period: 'October 2023 - February 2024',
        link: '/portfolio/tet-festival-volunteers-committee-dispatch-staff'
    },
    {
        id: 20,
        image: UVSA_Camp,
        title: 'Programming and Logistics Staff, Project LEAD Camp',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'project-lead-camp-programming-logistics',
        period: 'May 2023 - September 2023',
        link: '/portfolio/project-lead-camp-programming-logistics'
    },
    {
        id: 21,
        image: UVSA_Camp,
        title: 'Programming Staff for Project LEAD Camp',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'project-lead-camp-programming-staff',
        period: 'May 2024 - September 2024',
        link: '/portfolio/project-lead-camp-programming-staff'
    },
    {
        id: 22,
        image: UVSA_Camp,
        title: 'Operations Tech Lead',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'uvsa-operations-tech-lead',
        period: 'September 2024 - Present',
        link: '/portfolio/uvsa-operations-tech-lead'
    },
    {
        id: 23,
        image: UVSA_Camp,
        title: 'Secretary',
        company: 'Union of Vietnamese Student Association',
        category: 'volunteer',
        slug: 'uvsa-secretary',
        period: 'April 2025 - Present',
        link: '/portfolio/uvsa-secretary'
    },
    {
        id: 24,
        image: WOW,
        title: 'Week of Welcome Orientation Leader',
        company: 'Cal Poly New Student & Transition Program',
        category: 'volunteer',
        slug: 'week-of-welcome-orientation-leader',
        period: 'May 2022 - September 2022',
        link: '/portfolio/week-of-welcome-orientation-leader'
    },
    {
        id: 25,
        image: Committee__Head,
        title: 'Polycultural Weekend Operations Committee Head',
        company: 'Cal Poly Multicultural Center',
        category: 'volunteer',
        slug: 'polycultural-weekend-operations-committee-head',
        period: 'December 2022 - April 2023',
        link: '/portfolio/polycultural-weekend-operations-committee-head'
    },  
    {
        id: 26,
        image: TVSA__Internal,
        title: 'Vice President',
        company: 'Thai Vietnamese Student Association',
        category: 'volunteer',
        slug: 'tvsa-vice-president',
        period: 'March 2023 - March 2025',
        link: '/portfolio/tvsa-vice-president'
    },
    {
        id: 27,
        image: TVSA__Internal,
        title: 'Information Technology Coordinator',
        company: 'Union of Vietnamese Student Association',
        category: 'work',
        slug: 'information-technology-coordinator',
        period: 'July 2024 - Present',
        link: '/portfolio/information-technology-coordinator'
    },
    {
        id: 28,
        image: TVSA__Internal,
        title: 'Information Technology Committee Staff',
        company: 'Union of North American Vietnamese Student Association',
        category: 'work',
        slug: 'information-technology-committee-staff',
        period: 'October 2024 - Present',
        link: '/portfolio/information-technology-committee-staff'
    },
    {
        id: 29,
        image: TVSA__Internal,
        title: 'Internal Vice President',
        company: 'Thai Vietnamese Student Association',
        category: 'volunteer',
        slug: 'tvsa-internal-vice-president-legacy',
        period: 'March 2023 - March 2025',
        link: '/portfolio/tvsa-internal-vice-president-legacy'
    },
    {
        id: 30,
        image: TVSA__Internal,
        title: 'External Vice President',
        company: 'Thai Vietnamese Student Association',
        category: 'volunteer',
        slug: 'tvsa-external-vice-president',
        period: 'March 2023 - March 2025',
        link: '/portfolio/tvsa-external-vice-president'
    },
]


export const projectsNav = [
    {
        name: 'all',
    },
    {
        name: 'work'
    },
    {
        name: 'project'
    },
    {
        name:'volunteer'
    }
]