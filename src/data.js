// Keep résumé facts and verified destinations in one place.
export const profile = {
  name: 'Mohamed Riyaz I',
  roles: ['Full Stack Developer', 'AI Enthusiast', 'Computer Science Engineering Student'],
  email: 'mohamedriyazi335@gmail.com',
  phone: '+91 98949 32660',
  linkedin: 'https://www.linkedin.com/in/mohamed-riyaz-i-b09337341',
  github: '',
  resume: import.meta.env.BASE_URL + 'Mohamed_Riyaz_Resume.pdf',
  portrait: import.meta.env.BASE_URL + 'portrait.webp',
  summary: 'I build responsive web applications, connect them to robust APIs, and explore how AI can solve practical problems.',
  about: [
    'I’m a Computer Science Engineering student at R.M.K Engineering College. Across three internships, I’ve built production web features, integrated REST APIs, and worked through the full machine learning workflow, from cleaning raw data to evaluating models.',
    'I enjoy projects that connect those skills. That’s what led me to build a tool for comparing shipping routes by fuel use and emissions, and to work on a campus portal that makes everyday student services easier to access.',
  ],
}

export const skills = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'PHP', 'SQL'] },
  { label: 'Frameworks', items: ['React', 'Node.js', 'Django', 'FastAPI', 'Tailwind CSS'] },
  { label: 'Tools & cloud', items: ['Git', 'GitHub', 'AWS', 'Google Cloud', 'MySQL', 'Linux'] },
  { label: 'Ways of working', items: ['Leadership', 'Critical Thinking', 'Problem Solving', 'Time Management'] },
]

export const experience = [
  {
    title: 'Full Stack Engineer Intern',
    place: 'Auriseg',
    date: 'May 2026 – Present',
    current: true,
    details: [
      'Build and maintain production web applications for client and internal projects.',
      'Develop responsive interfaces and REST API integrations for core feature releases.',
      'Collaborate through Git-based workflows and code reviews.',
    ],
  },
  {
    title: 'Data Science Intern',
    place: 'EntryKode IT Solutions · Chennai',
    date: 'June 2025',
    details: [
      'Cleaned, preprocessed, and analyzed real-world datasets with Python, Pandas, and NumPy.',
      'Built foundational machine learning models, from data ingestion to evaluation.',
    ],
  },
  {
    title: 'Web Development Intern',
    place: 'VaultofCodes.in · Remote',
    date: '2025',
    details: [
      'Built responsive interfaces with HTML, CSS, and JavaScript, plus dynamic React components.',
      'Collaborated in a team using Git and GitHub.',
    ],
  },
]

export const education = {
  title: 'B.E. Computer Science & Engineering',
  place: 'R.M.K Engineering College',
  grade: '8.4 / 10.0',
  coursework: ['Data Structures', 'Learning Algorithms', 'Computational Theory'],
}

export const projects = [
  {
    id: 'shipping',
    category: 'Applied AI · Maritime',
    title: 'Shipping Route Optimization',
    fullTitle: 'AI-Based Shipping Route Fuel Optimization & Emissions Reduction Platform',
    summary: 'An AI-powered platform that compares maritime routes to help reduce fuel consumption and CO₂ emissions.',
    tech: ['Python', 'FastAPI', 'React', 'Machine Learning', 'SeaRoute API', 'Weather APIs', 'NumPy', 'Pandas'],
    details: [
      'Integrated live weather and vessel parameters such as type, cargo, and engine power to forecast fuel use.',
      'Compared direct, northern, and southern routes with automated emissions estimates and PDF reports.',
    ],
    live: '',
    github: '',
  },
  {
    id: 'campus',
    category: 'Full stack · Education',
    title: 'RMKEC Campus Portal',
    fullTitle: 'RMKEC Campus Portal – Student Management Web Application',
    summary: 'A centralized student management platform for college services and campus operations.',
    status: 'In progress',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    details: [
      'Implementing On-Duty and Outpass workflows for requests, approvals, and status tracking.',
      'Building attendance management and integrating bus location tracking.',
    ],
    live: '',
    github: '',
  },
]

export const credentials = [
  { issuer: 'NPTEL', items: ['Soft Skill Development', 'The Joy of Computing Using Python', 'Introduction to IoT'] },
  { issuer: 'Infosys SpringBoard', items: ['Programming in Java', 'ReactJS', 'Introduction to Artificial Intelligence'] },
  {
    issuer: 'Other credentials',
    items: [
      'Deloitte — Data Analytics Job Simulation',
      'MongoDB Basics for Students',
      'UpPath Academy — Agentic Automation Developer Associate Training',
    ],
  },
]
