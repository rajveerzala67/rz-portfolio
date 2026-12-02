export interface DescriptionSegment {
  text: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  raceLabel: string;
  category: string;
  name: string;
  image: string;
  imageAlt: string;
  accent: 'red' | 'blue';
  technologies: string[];
  descriptionPoints: Array<DescriptionSegment[]>;
  githubUrl: string;
  liveUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'formula-1-3d',
    number: '01',
    raceLabel: 'RACE PROJECT 01',
    category: '3D Web Experience',
    name: 'Formula 1 3D Website',
    image: '/public_items/project-1.png',
    imageAlt: 'Formula 1 3D Website interactive cockpit portal screenshot',
    accent: 'red',
    technologies: [
      'React.js',
      'Three.js',
      'React Three Fiber',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express.js',
    ],
    descriptionPoints: [
      [
        { text: 'Developed a modern ' },
        { text: '3D portfolio website', highlight: true },
        {
          text: ' to showcase personal information, skills, projects, certifications, and achievements through an interactive user experience.',
        },
      ],
      [
        { text: 'Designed immersive 3D animations and smooth page transitions using ' },
        { text: 'React Three Fiber', highlight: true },
        { text: ' to create a visually appealing, high-performance interface.' },
      ],
      [
        { text: 'Implemented responsive layouts and adaptive canvas rendering to ensure seamless ' },
        { text: '60FPS performance', highlight: true },
        { text: ' across desktop, tablet, and mobile devices.' },
      ],
      [
        { text: 'Built dedicated interactive sections for ' },
        { text: 'About Me, Skills, Projects, Experience, Resume, and Contact', highlight: true },
        { text: ', providing a cohesive professional presence.' },
      ],
      [
        { text: 'Optimized performance with efficient ' },
        { text: '3D asset compression, lazy loading', highlight: true },
        { text: ', and modern UI/UX design principles.' },
      ],
      [
        { text: 'Added interactive ' },
        { text: '3D model controls, dynamic lighting, hover effects, and audio-visual cues', highlight: true },
        { text: ' to maximize viewer engagement.' },
      ],
    ],
    githubUrl: 'https://github.com/rajveerzala67/formula-1-RZ',
    liveUrl: 'https://formula-1-rz.vercel.app',
  },
  {
    id: 'community-hero',
    number: '02',
    raceLabel: 'RACE PROJECT 02',
    category: 'AI-Powered Civic Platform',
    name: 'Community Hero',
    image: '/public_items/project-2.png',
    imageAlt: 'Community Hero Civic Insights Dashboard screenshot',
    accent: 'blue',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'TypeScript',
      'Google Gemini AI',
      'Supabase',
      'PostgreSQL',
      'Leaflet Maps',
      'Tailwind CSS',
      'Three.js',
    ],
    descriptionPoints: [
      [
        { text: 'Developed an AI-powered civic reporting platform leveraging ' },
        { text: 'Google Gemini AI', highlight: true },
        {
          text: ' to automatically classify issues, generate concise titles and summaries, and assign priority levels based on severity.',
        },
      ],
      [
        { text: 'Integrated interactive ' },
        { text: 'Leaflet maps', highlight: true },
        {
          text: ' and geolocation-based proximity detection to visualize civic issues, identify nearby hazards, and coordinate community-driven resolutions.',
        },
      ],
      [
        { text: 'Built a multilingual AI civic assistant supporting ' },
        { text: 'English, Hindi, and Gujarati', highlight: true },
        { text: ' to guide citizens on municipal rules, complaint procedures, and responsible departments.' },
      ],
      [
        { text: 'Engineered a ' },
        { text: 'real-time analytics dashboard', highlight: true },
        {
          text: ' featuring resolution metrics, active user statistics, critical issue tracking, and interactive data visualizations.',
        },
      ],
      [
        { text: 'Implemented a hybrid database architecture using ' },
        { text: 'Supabase PostgreSQL', highlight: true },
        {
          text: ' with a local JSON fallback, ensuring flexible data persistence and offline-ready application functionality.',
        },
      ],
    ],
    githubUrl: 'https://github.com/rajveerzala67/Community-Hero',
    liveUrl: 'https://community-hero-beta.vercel.app/',
  },
  {
    id: 'apna-news',
    number: '03',
    raceLabel: 'RACE PROJECT 03',
    category: 'Full-Stack News Platform',
    name: 'Apna News – News Aggregation Platform',
    image: '/public_items/project-3.png',
    imageAlt: 'Apna News real-time news aggregation interface screenshot',
    accent: 'red',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'NewsAPI',
      'Tailwind CSS',
      'JWT Auth',
      'Axios',
    ],
    descriptionPoints: [
      [
        { text: 'Developed a full-stack news platform delivering ' },
        { text: 'real-time news updates', highlight: true },
        { text: ' across Technology, Business, Sports, Health, Entertainment, and World News.' },
      ],
      [
        { text: 'Implemented advanced multi-parameter search, category filtering, and country-specific feeds powered by ' },
        { text: 'NewsAPI', highlight: true },
        { text: '.' },
      ],
      [
        { text: 'Built secure user authentication and personalized dashboards where users can save articles, manage bookmarks, and track reading history in ' },
        { text: 'MongoDB', highlight: true },
        { text: '.' },
      ],
      [
        { text: 'Integrated ' },
        { text: 'AI-powered news summaries', highlight: true },
        { text: ' and related topic recommendations to boost reader retention and efficiency.' },
      ],
      [
        { text: 'Designed a fully responsive, ' },
        { text: 'editorial-grade dark interface', highlight: true },
        { text: ' with smooth pagination, instant search caching, and mobile optimization.' },
      ],
    ],
    githubUrl: 'https://github.com/rajveerzala67/Apna-News',
    liveUrl: 'https://apna-news-mocha.vercel.app',
  },
  {
    id: 'syllabus-tracker-hub',
    number: '04',
    raceLabel: 'RACE PROJECT 04',
    category: 'MERN Academic & Smart Campus Suite',
    name: 'Syllabus Tracker, AI Attendance & Library Hub',
    image: '/public_items/project-4.png',
    imageAlt: 'Syllabus Checkbox updates and smart campus portal screenshot',
    accent: 'blue',
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JWT Auth',
      'MongoDB Atlas',
      'Tailwind CSS',
      'CompreFace AI',
      'WebRTC',
    ],
    descriptionPoints: [
      [
        { text: 'Developed an interactive academic syllabus tracking platform enabling students and faculty to track curriculum completion with real-time percentage progress bars and persistent cloud sync via ' },
        { text: 'MongoDB Atlas', highlight: true },
        { text: '.' },
      ],
      [
        { text: 'Integrated AI-driven biometric facial recognition attendance using ' },
        { text: 'CompreFace and WebRTC', highlight: true },
        { text: ' camera feeds for contactless, automated student check-ins linked with scheduled lectures.' },
      ],
      [
        { text: 'Engineered a complete ' },
        { text: 'Digital Library Management', highlight: true },
        {
          text: ' system featuring real-time barcode/QR scanner integration for seamless book issuance, return tracking, and student discovery portals.',
        },
      ],
      [
        { text: 'Architected a robust ' },
        { text: 'multi-role access control (RBAC)', highlight: true },
        {
          text: ' system with secure JWT authentication segregating workflows across Admin, Teacher/Coordinator, Student, and Library Staff.',
        },
      ],
      [
        { text: 'Built an all-in-one collaborative ecosystem featuring a ' },
        { text: 'real-time academic discussion chat box', highlight: true },
        { text: ' and a centralized file-sharing repository for course materials and lecture notes.' },
      ],
    ],
    githubUrl: 'https://github.com/rajveerzala67/Syllabus-chat-box',
    liveUrl: 'https://syllabus-chat-box-9cwm-beryl.vercel.app/login',
  },
  {
    id: 'github-roast',
    number: '05',
    raceLabel: 'RACE PROJECT 05',
    category: 'AI Cosmic Roast Engine',
    name: 'GitHub Roast – Cosmic Profile Analyzer',
    image: '/public_items/project-5.png',
    imageAlt: 'GitHub Roast cosmic telemetry breakdown screenshot',
    accent: 'red',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'GitHub REST API',
      'Google Gemini AI',
      'Three.js',
      'React Three Fiber',
      'Tailwind CSS',
      'Framer Motion',
      'Zod',
      'Vitest',
    ],
    descriptionPoints: [
      [
        { text: 'Developed an AI-powered GitHub profile analyzer that evaluates developer activity, repositories, stars, forks, and programming languages using ' },
        { text: 'GitHub REST API', highlight: true },
        { text: ' data and a deterministic scoring algorithm.' },
      ],
      [
        { text: 'Integrated ' },
        { text: 'Google Gemini AI', highlight: true },
        {
          text: ' to generate personalized, evidence-based developer roasts, witty compliments, and mission recommendations based on profile performance.',
        },
      ],
      [
        { text: 'Built an immersive 3D cosmic interface featuring interactive galaxy animations, particle nebulae, shooting stars, and smooth transitions using ' },
        { text: 'Three.js, React Three Fiber, and Framer Motion', highlight: true },
        { text: '.' },
      ],
      [
        { text: 'Implemented dynamic score-based feedback with ' },
        { text: 'synchronized audio effects and confetti celebrations', highlight: true },
        {
          text: ' for strong profiles, humorous roasts for developing profiles, and encouraging onboarding for new developers.',
        },
      ],
      [
        { text: 'Strengthened API reliability and security using ' },
        { text: 'Zod schema validation, Helmet security headers, IP-based rate limiting', highlight: true },
        { text: ', and automated unit and integration testing with Vitest and Supertest.' },
      ],
    ],
    githubUrl: 'https://github.com/rajveerzala67/Github---Roast',
    liveUrl: 'https://github-roast-rz.vercel.app/',
  },
];
