// Structure only: ids, images, tech tags, links and dates.
// All visible text (descriptions, roles, bullet points) lives in i18n.jsx,
// once per language, so there is a single place to edit each sentence.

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
    github: '#',
    live: '#',
  },
  {
    id: 'nutrimate',
    title: 'Nutrimate',
    category: 'web',
    fit: 'contain',
    image: '/assets/images/projects/nutrimate.webp',
    tech: ['python', 'streamlit', 'groq', 'deep-learning'],
    github: '#',
    live: '#',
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

// role, place and points for each company are in i18n.jsx → experience.items
export const experience = [
  { company: 'Thirdwave Corporation', period: '2025 — present', current: true },
  { company: 'The Nest School', period: 'jun 2023' },
  { company: 'Eagle-Tech IT Solutions', period: 'feb 2023' },
]

// the detail line for each school is in i18n.jsx → experience.edu
export const education = [
  { school: 'Meenakshi Sundararajan Engineering College', period: '2021 — 2025' },
  { school: 'Lalchand Milapchand Dadha Sr. Sec. School', period: '2019 — 2021' },
  { school: 'Jawahar Vidyalaya', period: '2018 — 2019' },
]

export const achievements = [
  '/assets/images/achievements/achievement-1.webp',
  '/assets/images/achievements/achievement-2.webp',
  '/assets/images/achievements/achievement-3.webp',
  '/assets/images/achievements/achievement-4.webp',
  '/assets/images/achievements/achievement-5.webp',
  '/assets/images/achievements/achievement-6.webp',
  '/assets/images/achievements/achievement-7.webp',
  '/assets/images/achievements/achievement-8.webp',
]

export const certifications = [
  '/assets/images/certifications/certification-8.webp',
  '/assets/images/certifications/certification-1.webp',
  '/assets/images/certifications/certification-2.webp',
  '/assets/images/certifications/certification-3.webp',
  '/assets/images/certifications/certification-4.webp',
  '/assets/images/certifications/certification-5.webp',
  '/assets/images/certifications/certification-6.webp',
  '/assets/images/certifications/certification-7.webp',
]
