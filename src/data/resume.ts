export const personal = {
  name: 'Nikhil Reddy Modugu',
  firstName: 'Nikhil Reddy',
  lastName: 'Modugu',
  title: 'Full-Stack & AI Application Developer',
  bio: 'CS undergrad at GITAM University building full-stack web apps and AI-powered tools with React, Node.js, FastAPI, and LangChain.',
  email: 'nikhilreddymodugu123@gmail.com',
  phone: '+91 9491369352',
  location: 'Bangalore, India',
  github: 'https://github.com/Nikhilreddy1011',
  linkedin: 'https://www.linkedin.com/in/nikhil-reddy-modugu',
}

export interface Stat {
  value: string
  label: string
}

export const stats: Stat[] = [
  { value: '8.67', label: 'University CGPA' },
  { value: '7+', label: 'Certifications' },
  { value: '3', label: 'Projects Built' },
  { value: '1', label: 'Internship' },
]

export interface SkillGroup {
  category: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend',
    skills: ['Java', 'Python', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Auth'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'AI & Data',
    skills: ['LangChain', 'LLM Integration', 'AI APIs'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Render'],
  },
]

export interface Experience {
  role: string
  company: string
  location: string
  startDate: string
  endDate: string
  bullets: string[]
  stack: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Infosys Springboard Virtual Internship 6.0',
    location: 'Remote',
    startDate: '2025',
    endDate: '2025',
    bullets: [
      'Built QuizGen, an AI-powered full-stack quiz generation platform handling dynamic topic-based quiz creation end-to-end.',
      'Integrated LangChain with large language models to stream structured quiz content in real time, reducing manual content creation to zero.',
      'Secured the app with JWT-based authentication and validated all REST API contracts via Postman before handoff.',
    ],
    stack: ['React.js', 'FastAPI', 'LangChain', 'JWT', 'REST APIs'],
  },
]

export interface Project {
  name: string
  description: string
  stack: string[]
  github: string
  live?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'QuizGen — AI-Powered Quiz Hub',
    description:
      'Full-stack platform that generates structured, topic-based quizzes in real time via a LangChain + LLM pipeline. Users get a scored quiz in seconds instead of waiting for manually authored content.',
    stack: ['React.js', 'FastAPI', 'LangChain', 'JWT', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/Nikhilreddy1011',
    featured: true,
  },
  {
    name: 'GITAM Academic Tracker',
    description:
      'Centralised student dashboard to manage attendance, SGPA, tasks, and study plans. React + Node/Express + MongoDB, deployed on Render with JWT-protected accounts.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/Nikhilreddy1011',
  },
  {
    name: 'CookCraft — AI Recipe Generator',
    description:
      'Enter the ingredients you have; get AI-generated recipes tailored by spice level and cooking style. Includes a community submission system with admin moderation before publishing.',
    stack: ['React.js', 'Node.js', 'FastAPI', 'MongoDB', 'AI APIs'],
    github: 'https://github.com/Nikhilreddy1011',
  },
]

export interface Education {
  institution: string
  degree: string
  grade: string
  gradeLabel: string
  location: string
  startYear: string
  endYear: string
}

export const education: Education[] = [
  {
    institution: 'Gitam University',
    degree: 'B.Tech — Computer Science & Engineering',
    grade: '8.67',
    gradeLabel: 'CGPA',
    location: 'Bangalore, India',
    startYear: '2023',
    endYear: 'present',
  },
  {
    institution: 'Pragathi Junior College',
    degree: 'Class XII',
    grade: '94.4%',
    gradeLabel: 'Score',
    location: 'Nalgonda, Telangana',
    startYear: '2021',
    endYear: '2023',
  },
  {
    institution: 'Ekalavya Foundation School',
    degree: 'Class X',
    grade: '10.0',
    gradeLabel: 'CGPA',
    location: 'Nalgonda, Telangana',
    startYear: '2020',
    endYear: '2021',
  },
]

export interface Certification {
  name: string
  issuer: string
}

export const certifications: Certification[] = [
  { name: 'Core Java Programming Course', issuer: 'Infosys Springboard' },
  { name: 'Python Programming Fundamentals', issuer: 'Infosys Springboard' },
  { name: 'Database Management System (MySQL)', issuer: 'Infosys Springboard' },
  { name: 'Web Technologies (HTML, CSS, JavaScript)', issuer: 'Infosys Springboard' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco Network Academy' },
  { name: 'Object-Oriented Programming in Java', issuer: 'IBM (Coursera)' },
  { name: 'Git and GitHub Essentials', issuer: 'Google (Coursera)' },
]
