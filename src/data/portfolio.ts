export interface PortraitAssetPair {
  human: string;
  helmet: string;
  width: number;
  height: number;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string;
  tag: string;
  bpmLabel: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  category: string;
  items: string[];
}

export interface PortfolioConfig {
  identity: {
    name: string;
    shortName: string;
    raceNumber: string;
    role: string;
    headline: string;
    philosophy: string;
    intro: string;
    availability: string;
    location: string;
  };
  links: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    resumePdf: string;
    resumeFileName: string;
  };
  portraits: {
    desktop: PortraitAssetPair;
    mobile: PortraitAssetPair;
  };
  navigation: Array<{
    id: 'home' | 'projects' | 'education' | 'music' | 'connect';
    index: string;
    label: string;
    subtitle: string;
  }>;
  education: {
    degree: string;
    branch: string;
    university: string;
    semester: string;
    academicYear: string;
    cgpa: string;
    previous: {
      title: string;
      school: string;
      score: string;
      year: string;
    };
    certifications: Array<{
      title: string;
      issuer: string;
      url?: string;
    }>;
    skillGroups: SkillGroup[];
  };
  music: {
    tracks: MusicTrack[];
  };
}

export const PORTFOLIO: PortfolioConfig = {
  identity: {
    name: 'RAJVEERSINH ZALA',
    shortName: 'R. ZALA',
    raceNumber: '67',
    role: 'COMPUTER ENGINEERING STUDENT | WEB DEVELOPER | AI ENTHUSIAST',
    headline: 'BEYOND THE ORDINARY.',
    philosophy: 'BUILT TO CREATE. DRIVEN TO INNOVATE.',
    intro:
      'I build modern web experiences, explore emerging technologies and turn ideas into working products.',
    availability: 'AVAILABLE FOR OPPORTUNITIES',
    location: 'Gujarat, India',
  },
  links: {
    email: 'rajveersinhzala954@gmail.com',
    phone: '+91 9265013360',
    linkedin: 'https://www.linkedin.com/in/rajveersinh-zala/',
    github: 'https://github.com/rajveerzala67',
    resumePdf: '/assets/Rajveersinh_Zala_Resume.pdf',
    resumeFileName: 'Rajveersinh_Zala_Resume.pdf',
  },
  portraits: {
    desktop: {
      human: '/assets/pc-firstimage.png',
      helmet: '/assets/pc-helmetimage.png',
      width: 1672,
      height: 941,
    },
    mobile: {
      human: '/assets/mobile-firstimage.png',
      helmet: '/assets/mobile-helmetimage.png',
      width: 1297,
      height: 1212,
    },
  },
  navigation: [
    { id: 'home', index: '00', label: 'HOME', subtitle: 'THE DRIVER' },
    { id: 'projects', index: '01', label: 'PROJECTS', subtitle: 'THE GARAGE' },
    { id: 'education', index: '02', label: 'EDUCATION', subtitle: 'DRIVER DEVELOPMENT' },
    { id: 'music', index: '03', label: 'MUSIC', subtitle: 'BEYOND THE TRACK' },
    { id: 'connect', index: '04', label: 'CONNECT', subtitle: 'JOIN THE TEAM' },
  ],
  education: {
    degree: 'Bachelor of Technology',
    branch: 'Computer Engineering',
    university: 'Silver Oak University',
    semester: 'VII',
    academicYear: '2026–27',
    cgpa: '8.33',
    previous: {
      title: 'Class XII (GSEB)',
      school: 'Swami Vivekanand Vidhyalaya, Anjar',
      score: '70.2%',
      year: '2023',
    },
    certifications: [
      {
        title: 'AWS Academy Graduate – Introduction to Cloud Semester 1',
        issuer: 'AWS Academy · Training Badge',
        url: 'https://www.credly.com/badges/60e63648-ae8e-43f5-8560-d061d056aa91/print',
      },
      {
        title: 'Flipkart Grid Hackathon',
        issuer: 'Participant · Engineering Problem Solving',
      },
    ],
    skillGroups: [
      {
        id: 'languages',
        code: 'SYS-01',
        category: 'Programming Languages',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript'],
      },
      {
        id: 'frontend',
        code: 'SYS-02',
        category: 'Frontend Development',
        items: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS'],
      },
      {
        id: 'backend',
        code: 'SYS-03',
        category: 'Backend Development',
        items: ['Node.js', 'Express.js', 'REST APIs'],
      },
      {
        id: 'databases',
        code: 'SYS-04',
        category: 'Database Technologies',
        items: ['MongoDB', 'Supabase', 'PostgreSQL', 'ChromaDB'],
      },
      {
        id: 'ai',
        code: 'SYS-05',
        category: 'AI & Emerging Tech',
        items: ['Gemini API / LLM', 'LangChain', 'OpenAI Embeddings', 'GPT Models'],
      },
      {
        id: 'tooling',
        code: 'SYS-06',
        category: 'Tooling & Cloud',
        items: ['Git', 'GitHub', 'VS Code', 'Jest', 'AWS (Basic)'],
      },
    ],
  },
  music: {
    tracks: [
      {
        id: 'blinding-lights',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        src: '/music/The Weeknd - Blinding Lights.mp3',
        cover: '/public_items/The Weeknd - Blinding Lights.jpeg',
        tag: 'NIGHT STINT // 01',
        bpmLabel: 'STEREO · 44.1 KHZ',
      },
      {
        id: 'starboy',
        title: 'Starboy',
        artist: 'The Weeknd',
        src: '/music/The Weeknd - Starboy.mp3',
        cover: '/public_items/The Weeknd - Starboy.jpeg',
        tag: 'NIGHT STINT // 02',
        bpmLabel: 'STEREO · 44.1 KHZ',
      },
    ],
  },
};

