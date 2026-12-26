export const profile = {
  name: 'Dipsan Paudel',
  initials: 'DP',
  role: 'Computer Science Student & Aspiring Full-Stack Developer',
  headline: 'Building Digital Experiences Through Code.',
  shortIntro:
    'B.Sc. CSIT student from Nepal passionate about crafting clean web applications and exploring artificial intelligence and machine learning.',
  location: 'Nepal',
  email: 'paudeldipsan166.email@example.com', // TODO: Replace with your real email
  cvUrl: '/Dipsan_Paudel_CV.pdf', 
  availability: 'Open to internships & freelance projects',
  bio: [
    "I'm Dipsan Paudel, a B.Sc. CSIT student based in Nepal who loves turning ideas into fast, reliable, and user-friendly software.",
    'My journey into programming started with curiosity about how websites and everyday apps work behind the scenes. Learning fundamentals in C, C++, and Java built my problem-solving mindset, and discovering modern web development showed me how to bring those ideas to life in the browser.',
    'Right now, I focus on full-stack JavaScript development while exploring Artificial Intelligence and Machine Learning—aiming to build thoughtful products that solve real problems.',
  ],
  socials: {
    github: 'https://github.com/paudeldipsan166-stack',
    linkedin: 'https://www.linkedin.com/in/dipsan-paudel-7b62b2302/',
    instagram: 'https://www.instagram.com/paudeldipsan_07/',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories = [
  {
    title: 'Frontend',
    description: 'Building responsive, accessible interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    description: 'Creating APIs and server-side logic.',
    skills: ['Node.js'],
  },
  {
    title: 'Programming',
    description: 'Core computer science and problem solving.',
    skills: ['C', 'C++'],
  },
  {
    title: 'Database',
    description: 'Designing and querying structured and flexible data.',
    skills: ['MySQL'],
  },
  {
    title: 'Tools',
    description: 'Daily workflow, version control, and collaboration.',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
]

export const currentlyLearning = [
  'React Ecosystem & Framer Motion',
  'Full-Stack MERN Architecture',
  'Artificial Intelligence & Machine Learning',
  'REST API Design & Authentication',
]

// To add a new project later, just copy one object below and update its fields
export const projects = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    description:
      'A modern, responsive developer portfolio featuring a pull-cord dark/light theme switcher, smooth Framer Motion choreography, reusable React components, and a validated EmailJS contact form.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    githubUrl: 'https://github.com/paudeldipsan166-stack/portfolio',
    liveUrl: 'https://dipsanpaudel.com.np',
    image: '',
    featured: true,
    accent: 'from-indigo-500/20 via-sky-500/15 to-transparent',
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    description:
      'A console-based hospital administration program built in C to manage patient records, doctor assignments, appointments, and structured file handling efficiently.',
    tech: ['C Programming'],
    githubUrl: 'https://github.com/paudeldipsan166-stack/Hospital-Mangement-System',
    image: '',
    featured: false,
    accent: 'from-amber-500/20 via-orange-500/15 to-transparent',
  },
]

export const education = [
  {
    id: 'bsc-csit',
    degree: 'B.Sc. CSIT (Computer Science & Information Technology)',
    institution: 'Asian School of Management and Technology',
    location: 'Kathmandu, Nepal',
    period: '2082 – Present',
    description:
      'Studying core computer science foundations including data structures & algorithms, database management systems, operating systems, computer networks, and software engineering.',
  },
  {
    id: 'higher-secondary',
    degree: '+2 Science (Higher Secondary Education)',
    institution: 'Southwestern State College',
    location: 'Kathmandu, Nepal',
    period: '2080 – 2082',
    description:
      'Built strong analytical fundamentals in mathematics, physics, and computer science that prepared me for my undergraduate CSIT degree. Involved in the robotics club and built projects for school exhibitions.',
  },
]