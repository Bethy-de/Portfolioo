// All content comes from the resume. Edit here to update the site.
export const profile = {
  name: 'Bethlehem Degsew',
  role: 'Software Engineering Student · Web Developer · AI & Machine Learning Enthusiast',
  email: 'bethydegsew@gmail.com',
  phone: '+251 975130895',
  location: 'Bahir Dar, Ethiopia',
  github: 'https://github.com/Bethy-de',
  linkedin: 'https://www.linkedin.com/in/bethelhem-degsew-76a273370/',
  resume: '/Bethlehem_Degsew_Resume.pdf',
}

export const skillGroups = [
  { title: 'Programming Languages', icon: 'Code2', items: ['Python', 'JavaScript', 'Java', 'C++', 'PHP'] },
  { title: 'Frontend Development', icon: 'LayoutTemplate', items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend Development', icon: 'Server', items: ['PHP', 'Prepared statements', 'CRUD operations'] },
  { title: 'Database Technologies', icon: 'Database', items: ['SQL', 'MySQL'] },
  { title: 'Data Science & Machine Learning', icon: 'BrainCircuit', items: ['Python', 'Data analysis', 'Data preprocessing', 'Exploratory data analysis', 'Model development'] },
  { title: 'Development Tools', icon: 'Wrench', items: ['Git & GitHub', 'Figma', 'Jira', 'JMeter', 'XAMPP'] },
]

export const projects = [
  {
    id: 'habesha',
    name: 'Habesha Catering',
    kind: '24-hour hackathon · Team project',
    badge: '2nd place',
    date: 'Apr 23–24, 2026',
    description:
      'A catering service web application built in a 24-hour hackathon. Responsive interfaces, developed in a team, delivered as a working solution that placed second.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    github: null,
    demo: null,
    visual: 'catering',
  },
  {
    id: 'movienest',
    name: 'Movie Nest',
    kind: 'ALX graduation project · Individual',
    badge: null,
    date: '',
    description:
      'A web application to search and manage movie information, with movie poster upload and prepared statements for secure database operations.',
    tags: ['Movie management', 'Poster upload', 'Prepared statements'],
    github: null,
    demo: 'https://movie-nestalx-capstone-project.vercel.app/',
    visual: 'nest',
  },
  {
    id: 'moviedb',
    name: 'Movie Database',
    kind: 'Web design course · Team of three',
    badge: null,
    date: '',
    description:
      'A team project with a UI/UX designer, a frontend developer and a backend developer. Movie data lives in MySQL, with full CRUD (add, edit, delete, search) behind an admin login.',
    tags: ['MySQL', 'CRUD', 'Admin login', 'UI/UX + Frontend + Backend'],
    github: null,
    demo: 'https://movie-database-flax.vercel.app/',
    visual: 'db',
  },
]

export const timeline = [
  { org: 'Bahir Dar University', title: 'BSc in Software Engineering', period: '03/2023 – Present', note: 'Bahir Dar, Ethiopia', url: 'https://www.bdu.edu.et/', current: true },
  { org: '10 Academy', title: 'Machine Learning Engineering & Data Engineering', period: 'May 2026 – Aug 2026', note: 'Python, data analysis, machine learning algorithms, model development and AI-driven problem-solving.', url: 'https://tenx.10academy.org/' },
  { org: 'ALX Ethiopia', title: 'Frontend Website Development', period: '08/2025 – 01/2026', note: 'Interactive, accessible, user-friendly web projects.', url: 'https://www.alxafrica.com/' },
  { org: 'Udacity', title: 'Data Analysis Fundamentals', period: '09/2025', note: 'Data exploration and interpretation; visualizing and drawing insights from structured datasets.', url: 'https://www.udacity.com/' },
  { org: 'ALX Ethiopia', title: 'Professional Development Skills for the Digital Age', period: '05/2025 – 08/2025', note: 'Communication, collaboration and adaptability.', url: 'https://www.alxafrica.com/' },
]

const alx = 'https://savanna.alxafrica.com/rails/active_storage/blobs/redirect/'
export const certificates = [
  { name: 'Data Analysis Fundamentals', issuer: 'Udacity', url: 'https://www.udacity.com/certificate/e/4c87042a-89aa-11f0-b7da-031d0ce3e68d' },
  { name: 'Machine Learning & Data Engineering', issuer: '10 Academy', url: 'https://drive.google.com/file/d/19Qt2tL9OVLGTRICfB2ZgYu575C-x-OIs/view?usp=sharing' },
  { name: 'Front-End Website Development', issuer: 'ALX Ethiopia', url: alx + 'eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBMkd6TkE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--949873fe3af71becd2f153fd2530670d4e17f547/69-front-end-web-development-certificate-bethelhem-degsew.png' },
  { name: 'Professional Development Skills for the Digital Age', issuer: 'ALX Ethiopia', url: alx + 'eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBK0M4TEE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--347aaa2308c4ce02264a4081ade9b220fc61759f/89-professional-foundations-certificate-bethelhem-degsew.png' },
  { name: 'WISE Hackathon Competition', issuer: null, url: 'https://drive.google.com/file/d/1H2J0q9Uw_oD7bKy-kcPOvpHEUmRlIvp6/view?usp=sharing' },
  { name: 'AI Health Hackathon', issuer: null, url: 'https://drive.google.com/file/d/1H6nfhaP4l9IVggoF_LoeJX7_WFPJTVAY/view?usp=sharing' },
]

export const achievements = [
  { title: 'Second place', detail: 'Habesha Catering: built a working catering web app with a team in a 24-hour hackathon (April 2026).', highlight: true },
  { title: 'WISE Hackathon Competition', detail: 'Hackathon certificate listed on my resume.' },
  { title: 'AI Health Hackathon', detail: 'Hackathon certificate listed on my resume.' },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
