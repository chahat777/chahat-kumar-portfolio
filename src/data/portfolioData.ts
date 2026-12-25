export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Competitive Engineering';
  location?: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type ProjectCategory = 'All' | 'Flagship' | 'AI/ML' | 'Full Stack';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>[];
  flagship?: boolean;
  visualVariant: 'multi-ai' | 'disaster' | 'water' | 'farming';
  summary: string;
  problem: string;
  approach: string;
  keyFeatures: string[];
  stack: string[];
  // Editable placeholders — add actual verified URLs only. Leave null when not yet published.
  githubUrl: string | null;
  liveDemoUrl: string | null;
  statusNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  iconKey: 'code' | 'layout' | 'server' | 'smartphone' | 'database' | 'brain' | 'wrench' | 'cloud';
  description: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Award' | 'Cloud & AI' | 'Simulation' | 'Certification' | 'Competition' | 'Community';
  description: string;
  featured?: boolean;
}

export const cyclingRoles = [
  'AI/ML Developer',
  'Full Stack Developer',
  'Cloud Enthusiast',
  'Founder · NEXORA Career Hub',
  '3× Hackathon Winner',
];

export const educationData = {
  degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
  institution: 'COER University',
  location: 'Uttarakhand, India',
  duration: '2024 – 2028 (Expected)',
  stage: 'Pre-Final Year Undergraduate',
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Full-Stack Web Engineering',
    'Data Structures & Problem Solving',
    'Cloud Computing & Data Analytics',
  ],
};

export const focusPillars = [
  {
    title: 'Applied AI & ML',
    description:
      'Transforming raw datasets into clean, interpretable ML workflows using Python, Scikit-learn, Pandas, and NumPy.',
  },
  {
    title: 'Full-Stack Engineering',
    description:
      'Designing responsive React interfaces paired with structured Django backends and relational databases.',
  },
  {
    title: 'Cloud & Data Platforms',
    description:
      'Building hands-on fluency in Google Cloud Platform, BigQuery SQL analytics, and Generative AI tooling.',
  },
  {
    title: 'Builder & Community Lead',
    description:
      'Leading NEXORA Career Hub while testing ideas rapidly through national-level hackathons and real-world projects.',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'campuscrew-ambassador',
    role: 'Campus Ambassador',
    organization: 'CampusCrew',
    period: 'Dec 2026 – Present',
    type: 'Leadership',
    location: 'Online / On-site',
    summary:
      'Representing CampusCrew on campus by driving student outreach, brand ambassador initiatives, and campus placement awareness.',
    highlights: [
      'Coordinating brand ambassador programs and student engagement activities across online and on-site channels.',
      'Supporting campus placement readiness, event communication, and peer community participation.',
    ],
    tags: ['Brand Ambassador', 'Campus Placement', 'Student Outreach', 'Community Building'],
  },
  {
    id: 'syntecxhub-ai',
    role: 'Summer Intern — Artificial Intelligence',
    organization: 'Syntecxhub',
    period: 'Jul 2026',
    type: 'Internship',
    location: 'Remote',
    summary:
      'Completed a 1-month online Artificial Intelligence internship focused on applied machine learning workflows and project-based problem solving.',
    highlights: [
      'Strengthened AI & Machine Learning fundamentals and Python programming for data-driven workflows.',
      'Worked on data preprocessing, exploratory analysis, model training, and evaluation.',
      'Built practical AI-based mini-projects emphasizing structured engineering and problem solving.',
    ],
    tags: ['Python', 'AI & ML', 'Data Preprocessing', 'Model Training', 'Evaluation'],
  },
  {
    id: 'coer-summer-training',
    role: 'Summer Internship / Training',
    organization: 'COER University',
    period: 'Jun – Jul 2026',
    type: 'Internship',
    location: 'Roorkee · Remote',
    summary:
      'Hands-on technical training strengthening core computer science foundations, software engineering practices, and analytical problem solving.',
    highlights: [
      'Gained practical exposure across DSA, JavaScript, Machine Learning, DevOps, and Quantitative Aptitude.',
      'Improved programming fluency, analytical thinking, and applied problem solving through technical tasks.',
    ],
    tags: ['DSA', 'JavaScript', 'Machine Learning', 'DevOps', 'Quantitative Aptitude'],
  },
  {
    id: 'inamigos-smm',
    role: 'Social Media Marketing Intern (Amigo Internship)',
    organization: 'InAmigos Foundation (IAF)',
    period: 'Nov 2025',
    type: 'Internship',
    location: 'India · On-site',
    summary:
      'Supported digital outreach and communication initiatives for community-oriented programs, strengthening storytelling and audience engagement skills.',
    highlights: [
      'Created and managed engaging, mission-aligned social media content for ongoing campaigns.',
      'Executed outreach strategies to boost audience engagement and online presence.',
      'Expanded practical perspective on digital branding, presentation, and team collaboration.',
    ],
    tags: ['Digital Strategy', 'Content Creation', 'Campaigns', 'Community Outreach'],
  },
  {
    id: 'codec-ai',
    role: 'Artificial Intelligence Intern',
    organization: 'Codec Technologies India',
    period: 'Jul – Aug 2025',
    type: 'Internship',
    location: 'Online · Full-time',
    summary:
      'Explored Artificial Intelligence, Machine Learning, and data-driven solutions using Python, focusing on preprocessing, modeling, and evaluation.',
    highlights: [
      'Prepared and cleaned structured datasets through systematic preprocessing and exploratory analysis.',
      'Implemented and compared machine learning workflows using Scikit-learn, NumPy, and Pandas.',
      'Visualized data distributions and model insights with Matplotlib and Seaborn.',
    ],
    tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Data Preprocessing'],
  },
  {
    id: 'codec-fullstack',
    role: 'Full Stack Web Development Intern',
    organization: 'Codec Technologies India',
    period: 'Jun – Jul 2025',
    type: 'Internship',
    location: 'Online · Full-time',
    summary:
      'Built and connected responsive frontend interfaces with backend logic as part of an end-to-end web development internship.',
    highlights: [
      'Developed structured web pages and interactive UI flows focused on usability and responsiveness.',
      'Integrated backend workflows and data persistence concepts to support reliable application behavior.',
      'Followed clean Git-based collaboration habits and iterative debugging practices.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Django', 'Git'],
  },
  {
    id: 'hackathons',
    role: 'National-Level Hackathon Competitor & 3× Winner',
    organization: 'Inter-College & National Hackathons',
    period: '2024 – Present',
    type: 'Competitive Engineering',
    summary:
      'Consistently engineered working prototypes under tight time constraints across AI, sustainability, and full-stack problem statements — earning 3 hackathon wins.',
    highlights: [
      'Rapidly translated ambiguous problem statements into demonstrable end-to-end architectures.',
      'Collaborated across frontend, backend, ML modeling, and technical pitch delivery.',
      'Participated in competitive coding and innovation events including IIT BHU Codefest.',
    ],
    tags: ['Rapid Prototyping', 'Problem Solving', 'AI Systems', 'Team Leadership', 'Pitching'],
  },
];

/**
 * Editable Project Links:
 * Replace `githubUrl: null` or `liveDemoUrl: null` ONLY with your actual verified URLs.
 * Missing URLs render clearly labeled placeholder indicators instead of fake or broken links.
 */
export const projectsList: ProjectItem[] = [
  {
    id: 'multi-ai-comparison',
    title: 'Multi-AI Comparison Platform',
    subtitle: 'Flagship Project · Unified Prompt & Response Evaluation Workspace',
    category: ['Flagship', 'AI/ML', 'Full Stack'],
    flagship: true,
    visualVariant: 'multi-ai',
    summary:
      'A unified workspace built to evaluate and compare outputs from multiple AI models side by side from a single prompt—helping developers and users assess clarity, reasoning, and response quality without switching tabs.',
    problem:
      'Evaluating different AI assistants typically requires repeating prompts across separate interfaces, making direct qualitative comparison slow, fragmented, and hard to organize.',
    approach:
      'Designed a clean, parallel comparison interface focused on clear side-by-side readability, structured prompt input, and modular backend-ready architecture for multi-provider response handling.',
    keyFeatures: [
      'Single-prompt dispatch designed for parallel side-by-side AI response comparison.',
      'Clean, low-clutter reading layout optimized for comparing reasoning depth and tone.',
      'Modular integration structure keeping API credentials out of client-side code.',
      'Responsive desktop and mobile layout engineered for smooth technical evaluation.',
    ],
    stack: ['React', 'JavaScript', 'Python', 'Django', 'Tailwind CSS', 'REST APIs'],
    githubUrl: null, // EDITABLE: e.g. 'https://github.com/chahat777/<your-actual-repo>'
    liveDemoUrl: null, // EDITABLE: e.g. 'https://<your-actual-deployment>.vercel.app'
    statusNote: 'Repository & live demo URLs are editable placeholders — update src/data/portfolioData.ts when ready.',
  },
  {
    id: 'ai-disaster-monitoring',
    title: 'AI Disaster Monitoring System',
    subtitle: 'Applied AI/ML · Early Awareness & Event Analysis Concept',
    category: ['AI/ML', 'Full Stack'],
    visualVariant: 'disaster',
    summary:
      'An AI-assisted monitoring platform concept focused on structuring environmental and hazard signals into clear alert views to support faster situational awareness and response planning.',
    problem:
      'During high-risk events, fragmented data streams make it difficult to quickly surface critical anomalies and present actionable status summaries to stakeholders.',
    approach:
      'Combined Python-based data preprocessing and analytical modeling concepts with a clean dashboard interface emphasizing alert hierarchy, status clarity, and rapid scanning.',
    keyFeatures: [
      'Structured data ingestion and preprocessing workflow for hazard-related indicators.',
      'Clear severity categorization and readable dashboard cards for fast situational triage.',
      'Analytical visualization patterns using Python data libraries for trend inspection.',
      'Designed for extensibility toward cloud-hosted data pipelines such as BigQuery.',
    ],
    stack: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'React', 'Data Visualization'],
    githubUrl: 'https://github.com/chahat777/Kamboj',
    liveDemoUrl: null, // EDITABLE: add verified live demo URL
    statusNote: 'Source code linked to GitHub (Disaster Detection & Seismic Activity Monitoring System). Add a live demo link in src/data/portfolioData.ts when ready.',
  },
  {
    id: 'water-usage-tracker',
    title: 'Water Usage Tracker',
    subtitle: 'Sustainability Tech · Consumption Logging & Insight Dashboard',
    category: ['Full Stack'],
    visualVariant: 'water',
    summary:
      'A practical utility application aimed at tracking everyday water consumption, organizing usage history cleanly, and encouraging more mindful resource conservation through clear visual feedback.',
    problem:
      'Households and individuals rarely have an intuitive way to log and inspect daily water usage patterns, making wasteful habits easy to overlook.',
    approach:
      'Focused on frictionless input flows, structured database storage, and digestible summaries that make recurring usage patterns immediately understandable.',
    keyFeatures: [
      'Simple daily entry workflow designed to keep tracking fast and repeatable.',
      'Historical log views and category-oriented breakdowns for easier review.',
      'Database-backed structure suitable for MySQL or SQLite persistence.',
      'Accessible, responsive interface tailored for both desktop and mobile browsers.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'SQLite', 'MySQL'],
    githubUrl: 'https://github.com/chahat777/Water-Usage-Tracker',
    liveDemoUrl: null, // EDITABLE: add verified live demo URL
    statusNote: 'Source code linked to GitHub. Add a verified live demo link in src/data/portfolioData.ts when ready.',
  },
  {
    id: 'cropsense-ai',
    title: 'Smart Farming Recommendation System (CropSense AI)',
    subtitle: 'AgriTech ML · Data-Driven Crop & Advisory Assistant',
    category: ['AI/ML'],
    visualVariant: 'farming',
    summary:
      'An agricultural intelligence project leveraging machine learning on soil and environmental parameters to assist with informed crop selection and smarter farming decisions.',
    problem:
      'Choosing suitable crops without analyzing relevant soil nutrients and climatic variables increases uncertainty for growers and reduces planning efficiency.',
    approach:
      'Applied Python data preprocessing, exploratory analysis, and Scikit-learn classification workflows to map agronomic input parameters to structured crop recommendations.',
    keyFeatures: [
      'Structured preprocessing pipeline for soil and climate feature inputs.',
      'Model experimentation and comparison using Scikit-learn, NumPy, and Pandas.',
      'Exploratory plots built with Matplotlib and Seaborn to understand feature relationships.',
      'Clean web-ready interface concept for entering parameters and viewing guidance.',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/chahat777/cropsense-ai',
    liveDemoUrl: null, // EDITABLE: add verified live demo URL
    statusNote: 'Source code linked to GitHub. Add a verified live demo link in src/data/portfolioData.ts when ready.',
  },
];

export const cloudHighlights = {
  points: '5945+',
  pointsLabel: 'Google Cloud Skill Points',
  pointsNote: 'As stated on Chahat Kumar’s supplied resume',
  program: 'Google Cloud Arcade',
  focusAreas: [
    {
      title: 'BigQuery & SQL',
      description:
        'Hands-on practice querying structured datasets, running analytical SQL operations, and working with cloud-scale data warehousing concepts.',
      tag: 'Data Analytics',
    },
    {
      title: 'Cloud Healthcare API',
      description:
        'Completed guided cloud lab exposure exploring structured healthcare data standards and managed API workflows on Google Cloud.',
      tag: 'Domain APIs',
    },
    {
      title: 'Google Cloud Arcade',
      description:
        'Sustained skill-building across hands-on cloud quests, lab challenges, and applied GCP service fundamentals.',
      tag: 'Hands-on Labs',
    },
    {
      title: 'Generative AI Learning',
      description:
        'Explored Google Cloud Generative AI learning tracks focused on modern foundation model workflows and responsible application patterns.',
      tag: 'GenAI',
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    iconKey: 'code',
    description: 'Core languages for algorithmic problem solving, scripting, and application logic.',
    skills: ['Python', 'C++', 'Java', 'JavaScript'],
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    iconKey: 'brain',
    description: 'Data preparation, exploratory analysis, visualization, and predictive modeling.',
    skills: [
      'Machine Learning',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Data Preprocessing',
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    iconKey: 'layout',
    description: 'Responsive, accessible, component-driven web interfaces.',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend',
    iconKey: 'server',
    description: 'Server-side web frameworks and structured API architecture.',
    skills: ['Django'],
  },
  {
    id: 'mobile',
    category: 'Mobile',
    iconKey: 'smartphone',
    description: 'Cross-platform mobile application development.',
    skills: ['Flutter'],
  },
  {
    id: 'databases',
    category: 'Databases & Data',
    iconKey: 'database',
    description: 'Relational databases and cloud-scale analytical SQL querying.',
    skills: ['MySQL', 'SQLite', 'BigQuery', 'SQL'],
  },
  {
    id: 'cloud',
    category: 'Cloud',
    iconKey: 'cloud',
    description: 'Cloud fundamentals, managed APIs, and hands-on GCP labs.',
    skills: ['Google Cloud Platform', 'BigQuery', 'Cloud Healthcare API', 'Google Cloud Arcade'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    iconKey: 'wrench',
    description: 'Version control, API inspection, and daily engineering environments.',
    skills: ['Git', 'VS Code', 'IntelliJ IDEA', 'Postman'],
  },
];

export const achievementsList: AchievementItem[] = [
  {
    id: 'hackathon-wins',
    title: '3× Hackathon Wins',
    issuer: 'National & Inter-College Hackathons',
    category: 'Award',
    description:
      'Recognized across three competitive hackathon victories for building functional prototypes and delivering strong technical solutions under pressure.',
    featured: true,
  },
  {
    id: 'unstop-2026',
    title: 'Unstop Talent Awards 2026',
    issuer: 'Unstop',
    category: 'Award',
    description:
      'Recognized in the Unstop Talent Awards 2026 for active engagement and performance across competitive engineering and career challenges.',
    featured: true,
  },
  {
    id: 'gcp-genai',
    title: 'Google Cloud & Generative AI Learning',
    issuer: 'Google Cloud',
    category: 'Cloud & AI',
    description:
      'Hands-on learning achievements spanning Google Cloud Arcade (5945+ skill points), BigQuery, Cloud Healthcare API, and Generative AI.',
    featured: true,
  },
  {
    id: 'jpmorgan-sim',
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co.',
    category: 'Simulation',
    description:
      'Completed practical software engineering simulation tasks reflecting real-world enterprise engineering workflows.',
  },
  {
    id: 'goldman-sim',
    title: 'Virtual Experience Program',
    issuer: 'Goldman Sachs',
    category: 'Simulation',
    description:
      'Completed structured technical problem-solving tasks designed around industry engineering and security awareness practices.',
  },
  {
    id: 'kaggle-certs',
    title: 'Python & Data Certifications',
    issuer: 'Kaggle',
    category: 'Certification',
    description:
      'Earned foundational certifications validating practical Python programming and data handling skills.',
  },
  {
    id: 'hackerrank-cert',
    title: 'HackerRank Certification',
    issuer: 'HackerRank',
    category: 'Certification',
    description:
      'Validated core programming and problem-solving competency through timed HackerRank skill assessment.',
  },
  {
    id: 'iit-bhu',
    title: 'IIT BHU Codefest Participation',
    issuer: 'IIT (BHU) Varanasi',
    category: 'Competition',
    description:
      'Participated in IIT BHU Codefest, competing alongside student developers on algorithmic and engineering challenges.',
  },
  {
    id: 'nvidia-community',
    title: 'NVIDIA Community Member',
    issuer: 'NVIDIA',
    category: 'Community',
    description:
      'Active community member staying engaged with accelerated computing, AI developer resources, and modern ML ecosystems.',
  },
];
