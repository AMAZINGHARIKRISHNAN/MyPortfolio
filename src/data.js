// Structure only: ids, images, tech tags, links and dates.
// Sentences (descriptions, roles, bullet points) live in i18n.jsx, once per
// language. Titles of projects and credentials stay here in English; add a
// Japanese title in i18n.jsx only when it should differ.

export const EMAIL = 'harikrish18342@gmail.com'
export const GITHUB = 'https://github.com/AMAZINGHARIKRISHNAN'
export const LINKEDIN = 'https://www.linkedin.com/in/hari-krishnan-p-1854a51b2/'
export const projects = [
  {
    id: 'regs-qa',
    title: 'Internal Regulations QA System',
    category: 'web',
    work: true,
    image: '/assets/images/projects/regs-qa.webp',
    tech: ['rag', 'llm', 'langchain'],
    github: '#',
    live: '#',
  },
  {
    id: 't-atlas',
    title: 'T-ATLAS',
    category: 'web',
    work: true,
    image: '/assets/images/projects/t-atlas.webp',
    tech: ['web', 'poc'],
    github: '#',
    live: '#',
  },
  {
    id: 'eyenavi',
    title: 'EyeNaviGo (Android)',
    category: 'mobile',
    work: true,
    image: '/assets/images/projects/eyenavi.webp',
    tech: ['kotlin', 'jetpack-compose', 'yolov11', 'camerax', 'litert'],
    github: 'https://github.com/AMAZINGHARIKRISHNAN/EyenaviAndroid',
    live: '#',
  },
  {
    id: 'digixcare',
    title: 'Digi-X-Care',
    category: 'mobile',
    image: '/assets/images/projects/digixcare.webp',
    tech: ['flutter', 'flask', 'clip', 'biogpt', 'llama'],
    github: 'https://github.com/AMAZINGHARIKRISHNAN/finalyrproject',
    live: '#',
  },
  {
    id: 'nutrimate',
    title: 'Nutrimate',
    category: 'web',
    fit: 'contain',
    image: '/assets/images/projects/nutrimate.webp',
    tech: ['python', 'streamlit', 'groq', 'deep-learning'],
    github: 'https://github.com/AMAZINGHARIKRISHNAN/Nutrimate',
    live: 'https://nutri-mate.streamlit.app/',
  },
  {
    id: 'myvaravuselavu',
    title: 'MyVaravuSelavu',
    category: 'web',
    fit: 'contain',
    image: '/assets/images/projects/myvaravuselavu.webp',
    tech: ['react', 'firebase', 'gemini', 'vite', 'tailwindcss'],
    github: 'https://github.com/AMAZINGHARIKRISHNAN/myvaravuselavu',
    live: '#',
  },
  {
    id: 'adminxpert',
    title: "The Nest's AdminXpert",
    category: 'web',
    image: '/assets/images/projects/adminxpert.webp',
    tech: ['react', 'firebase', 'css3'],
    github: '#',
    live: '#',
  },
  {
    id: 'examcell',
    title: 'MSEC ExamCell',
    category: 'web',
    image: '/assets/images/projects/examcell.webp',
    tech: ['html5', 'css3', 'javascript', 'firebase'],
    github: '#',
    live: '#',
  },
  {
    id: 'empoweringvoters',
    title: 'EmpoweringVoters',
    category: 'web',
    image: '/assets/images/projects/empoweringvoters.webp',
    tech: ['react', 'node.js', 'mysql'],
    github: '#',
    live: '#',
  },
  {
    id: 'nestsecurity',
    title: 'TheNestSecurity',
    category: 'mobile',
    image: '/assets/images/projects/nestsecurity.webp',
    fit: 'contain',
    tech: ['flutter', 'firebase'],
    github: '#',
    live: '#',
  },
  {
    id: 'serviceregister',
    title: 'Service Register',
    category: 'web',
    image: '/assets/images/projects/serviceregister.webp',
    fit: 'contain',
    tech: ['html5', 'css3', 'javascript'],
    github: '#',
    live: '#',
  },
  {
    id: 'medscan',
    title: 'MedScan Master',
    category: 'web',
    image: '/assets/images/projects/medscan.webp',
    fit: 'contain',
    tech: ['python', 'react', 'firebase'],
    github: '#',
    live: '#',
  },
]

// role, place, period and points for each company are in i18n.jsx → experience.items
export const experience = [
  { company: 'Thirdwave Corporation', current: true },
  { company: 'The Nest School' },
  { company: 'Eagle-Tech IT Solutions' },
]

// the detail line for each school is in i18n.jsx → experience.edu
export const education = [
  { school: 'Meenakshi Sundararajan Engineering College', period: '2021 — 2025' },
  { school: 'Lalchand Milapchand Dadha Sr. Sec. School', period: '2019 — 2021' },
  { school: 'Jawahar Vidyalaya', period: '2018 — 2019' },
]

// Credentials: array order is display order.
// date is 'YYYY-MM' (formatted per language); url is an optional verify link.
// A Japanese title can be added in i18n.jsx → ja.credentials.titles[id].
export const achievements = [
  {
    id: 'mcadroit-23',
    image: '/assets/images/achievements/achievement-1.webp',
    title: '1st place — Technical Quiz',
    issuer: "McADROIT'23 · Easwari Engineering College",
    date: '2023-02',
  },
  {
    id: 'geekitrix-23',
    image: '/assets/images/achievements/achievement-2.webp',
    title: '3rd place — Innosquad Challengers',
    issuer: "Geekitrix · St. Joseph's College of Engineering",
    date: '2023-09',
  },
  {
    id: 'xplore-23',
    image: '/assets/images/achievements/achievement-3.webp',
    title: '2nd place — Hackwarts',
    issuer: "Xplore'23 · Loyola-ICAM College of Engineering and Technology",
    date: '2023-09',
  },
  {
    id: 'flair-23',
    image: '/assets/images/achievements/achievement-4.webp',
    title: '3rd place — Constellations',
    issuer: "FLAIR'23 · Loyola-ICAM College of Engineering and Technology",
    date: '2023-09',
  },
  {
    id: 'ecube-24',
    image: '/assets/images/achievements/achievement-5.webp',
    title: '2nd prize — E-Cube project presentation',
    issuer: 'Meenakshi Sundararajan Engineering College',
    date: '2024-03',
  },
  {
    id: 'ubertech-22',
    image: '/assets/images/achievements/achievement-6.webp',
    title: '3rd prize — Coders Elite',
    issuer: "Ubertech'22 · SRM Institute of Science and Technology",
    date: '2022-10',
  },
  {
    id: 'award-adminxpert',
    image: '/assets/images/achievements/achievement-7.webp',
    title: 'Award of Project — AdminXpert',
    issuer: 'MSEC Innovate and Create Committee',
    date: '2024-04',
  },
  {
    id: 'award-attendance',
    image: '/assets/images/achievements/achievement-8.webp',
    title: 'Award of Project — Attendance & Leave Management',
    issuer: 'MSEC Innovate and Create Committee',
    date: '2024-04',
  },
]

export const certifications = [
  {
    id: 'udemy-ai-infra',
    image: '/assets/images/certifications/certification-8.webp',
    title: 'The Complete Guide to AI Infrastructure: Zero to Hero',
    issuer: 'Udemy · School of AI',
    date: '2026-07',
    url: 'https://www.udemy.com/certificate/UC-abb8c8e8-6fd8-4e3c-8e9b-ecae47b52386/',
  },
  {
    id: 'nse-blockchain',
    image: '/assets/images/certifications/certification-1.webp',
    title: 'Industry Readiness Program on Blockchain',
    issuer: 'NSE Academy · Naan Mudhalvan',
    date: '2023-08',
  },
  {
    id: 'primates-fullstack',
    image: '/assets/images/certifications/certification-2.webp',
    title: 'Full Stack Development Boot Camp',
    issuer: 'Primates Development',
    date: '2023-05',
  },
  {
    id: 'ibm-ml-genai',
    image: '/assets/images/certifications/certification-3.webp',
    title: 'Machine Learning to Generative AI',
    issuer: 'IBM SkillsBuild · TNSDC',
    date: '2024-04',
  },
  {
    id: 'ibm-nlp-cv',
    image: '/assets/images/certifications/certification-4.webp',
    title: 'Natural Language Processing and Computer Vision',
    issuer: 'IBM SkillsBuild',
    date: '2024-04',
  },
  {
    id: 'nptel-c',
    image: '/assets/images/certifications/certification-5.webp',
    title: 'Problem Solving through Programming in C',
    issuer: 'NPTEL · IIT Kharagpur',
    date: '2024-04',
  },
  {
    id: 'codingblocks-ml',
    image: '/assets/images/certifications/certification-6.webp',
    title: 'Machine Learning Workshop',
    issuer: 'Coding Blocks',
  },
  {
    id: 'postman-api',
    image: '/assets/images/certifications/certification-7.webp',
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: '2024-07',
  },
]
