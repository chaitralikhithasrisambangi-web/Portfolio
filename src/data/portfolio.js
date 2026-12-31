export const PROFILE = {
  fullName: 'Chaitra Likhitha Sri Sambangi',
  displayFirstName: 'CHAITRA',
  brandMark: 'CHAITRA',
  titles: [
    'Computer Science and Engineering Student',
    'Aspiring Software Engineer',
  ],
  heroIntro:
    'Passionate about technology, programming and building meaningful digital experiences. Always curious to learn, explore and create.',
  heroEyebrow: 'WELCOME TO MY WINTER WORLD',
  // User's original uploaded photograph (kept completely unaltered)
  photoUrl: '/images/profile.jpg',
  // Original uploaded resume PDF saved at public/resume/chaitra_resume.pdf (never modified)
  resumeUrl: '/resume/chaitra_resume.pdf',
  aboutEyebrow: 'BEHIND THE SCREEN',
  aboutHeading: "HELLO, I'M CHAITRA",
  aboutParagraphs: [
    "I'm Chaitra Likhitha Sri Sambangi, a Computer Science and Engineering student with a strong interest in software development, programming and emerging technologies.",
    'I am a quick learner and hardworking individual who enjoys exploring new tools, solving problems and building practical, user-friendly applications.',
    'I am continuously focused on improving my technical and problem-solving abilities while preparing for opportunities to grow as a software engineer.',
  ],
  social: {
    linkedin: 'https://linkedin.com/in/sambangi-chaitra-likhitha-sri-4b09b0385',
    github: 'https://github.com/chaitralikhithasrisambangi-web',
    email: 'chaitralikhithasrisambangi@gmail.com',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Sri Vasavi Institute of Engineering and Technology, Nandamuru',
    period: '2023–2027',
    tag: 'Undergraduate',
  },
  {
    degree: 'Intermediate',
    institution: 'Narayana Junior College, Gudivada',
    period: '2021–2023',
    tag: 'Higher Secondary',
  },
  {
    degree: 'SSC',
    institution: 'Viswa Vignan High School, Gudivada',
    period: '2020–2021',
    tag: 'Secondary School',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Programming',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
    ],
  },
  {
    title: 'Web Technologies',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    title: 'Professional Skills',
    items: [
      { name: 'Communication', icon: 'message' },
      { name: 'Leadership', icon: 'spark' },
      { name: 'Problem Solving', icon: 'compass' },
    ],
  },
  {
    title: 'Productivity Tools',
    items: [
      { name: 'MS Excel', icon: 'grid' },
      { name: 'MS Word', icon: 'file' },
      { name: 'PowerPoint', icon: 'slides' },
    ],
  },
];

export const PROJECTS = [
  {
    title: 'Deepfake Detection and Media Verification System',
    description:
      'A system designed to identify potentially manipulated or AI-generated images using multiple analysis techniques.',
    image: '/images/project-deepfake.jpg',
    badge: 'ML & Media Verification',
    features: [
      'Image upload',
      'Vision Transformer (ViT) analysis',
      'FFT spectral analysis',
      'Facial landmark analysis',
      'Grad-CAM visualization',
      'SHA-256 fingerprint',
      'PDF verification report',
    ],
    tags: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'SQLite'],
    liveUrl: 'https://mini-project.vikaspuppala197.workers.dev/#hero',
    githubUrl: null,
  },
  {
    title: 'Voice-Based Multilingual Digital Eyesight Screening System',
    description:
      'A voice-guided multilingual website concept for preliminary eyesight screening.',
    note: 'Important: This is a preliminary screening tool, not a medical diagnosis system.',
    image: '/images/project-eyesight.jpg',
    badge: 'Accessibility & Voice',
    features: [
      'Multilingual support: English, Telugu, Hindi and Tamil',
      'Voice-guided screening instructions',
      'Interactive eyesight screening',
      'Accessible user experience',
      'Preliminary screening feedback and guidance',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Voice Guidance', 'Accessibility'],
    liveUrl: 'https://Eyetesting.vercel.app',
    githubUrl: null,
  },
];

export const EXPERIENCES = [
  {
    role: 'Data Science with AI (ML & DL)',
    organization: 'Datavalley India Pvt. Ltd.',
    collaboration: 'In collaboration with APSCHE',
    mode: 'Online S-T Internship',
    duration: '11 May 2026 – 10 July 2026',
  },
  {
    role: 'Java Full Stack Developer',
    organization: 'EduSkills',
    mode: 'Virtual Internship',
    duration: '10-week Virtual Internship',
  },
  {
    role: 'Cloud Virtual Internship',
    organization: 'AWS Academy',
    organizationLabel: 'Curriculum',
    mode: 'Cloud Virtual Internship',
    duration: 'July–September 2024 • 10 weeks',
  },
];

export const CERTIFICATES = [
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
    category: 'NPTEL',
    fileUrl: null,
  },
  {
    title: 'Large Language Models',
    issuer: 'NPTEL',
    category: 'NPTEL',
    fileUrl: null,
  },
  {
    title: 'Data Science',
    issuer: 'App Genesis Soft Solutions Private Limited',
    category: 'Certificate',
    fileUrl: null,
  },
  {
    title: 'Java Full Stack Developer',
    issuer: 'EduSkills',
    category: 'Internship',
    fileUrl: null,
  },
  {
    title: 'Android Developer',
    issuer: 'EduSkills',
    category: 'Internship',
    fileUrl: null,
  },
];
