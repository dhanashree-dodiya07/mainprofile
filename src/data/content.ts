// Single source of truth for every piece of copy on the site.
// All text below comes from the original portfolio — nothing invented.

export type ProjectType = 'Full Stack' | 'AI / ML';

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  year: string;
  description: string;
  tags: string[];
  code: string;
  liveDemo?: string;
  featured?: boolean;
};

export const person = {
  name: 'Dhanashree Dodiya',
  first: 'Dhanashree',
  last: 'Dodiya',
  email: 'dhanashree.dodiya@gmail.com',
  github: 'https://github.com/dhanashree-dodiya07',
  githubLabel: 'github.com/dhanashree-dodiya07',
  linkedin: 'https://www.linkedin.com/in/dhanashree-dodiya',
  linkedinLabel: 'linkedin.com/in/dhanashree-dodiya',
  resume: '/DhanashreeD_Resume.pdf',
  availability: 'Available for opportunities',
  openTo: 'Open to full-time roles & freelance projects',
  tagline: 'AI/ML & Full Stack Developer · Building with purpose',
  responseNote: 'I typically respond within 24 hours.',
  location: 'Rajkot, Gujarat, India',
  languages: 'English · Hindi · Gujarati',
};

export const roles = ['AI/ML Enthusiast', 'Full Stack Developer'];

export const about = {
  // Editorial statement assembled from the first sentences of the original bio.
  statement:
    "Hi, I'm Dhanashree — a motivated and detail-oriented Web Developer, passionate about creating clean, visually appealing, and efficient web applications.",
  paragraphs: [
    "Hi, I'm Dhanashree — Motivated and detail-oriented Web Developer with hands-on experience building responsive and user-friendly web applications through academic projects. During my academic journey, I have developed projects such as an Online Grocery Store using the MERN stack and CardioX, an AI-powered cardiovascular risk prediction platform. These projects have strengthened my understanding of frontend development, database management, and the fundamentals of backend technologies while enhancing my problem-solving, debugging, and software development skills. I am experienced in designing applications that are responsive across multiple devices, ensuring seamless performance and an intuitive user experience.",
    'Skilled in modern web technologies including React.js, Next.js, Angular, Node.js, Express.js, MySQL, and MongoDB. I am passionate about creating clean, visually appealing, and efficient web applications. I am a quick learner who enjoys exploring new technologies, collaborating with teams, and continuously improving my technical and professional skills. My goal is to contribute to innovative software solutions while growing as a full-stack web developer and delivering high-quality digital experiences.',
  ],
  facts: [
    ['Focus', 'AI & machine learning'],
    ['Also', 'Full stack web development'],
    ['Stack', 'React.js, Next.js, Angular, Node.js, Express.js, MySQL, MongoDB'],
    ['Status', 'Open to full-time roles, freelance projects & collaborations'],
  ] as const,
};

export const skills: { label: string; items: string[] }[] = [
  { label: 'AI & Machine Learning', items: ['Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy'] },
  { label: 'Frontend Development', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Next.js', 'Angular'] },
  { label: 'Backend & Database', items: ['Node.js', 'Express.js', 'PHP (Basic)', 'MySQL', 'MongoDB'] },
  { label: 'Programming Languages', items: ['C', 'Java', 'JavaScript', 'TypeScript', 'Python'] },
  // From the stacks of her projects (see `projects` below).
  { label: 'Frameworks, Libraries & Tools', items: ['Tailwind CSS', 'Vite', 'Flask', 'FastAPI', 'PyTorch', 'Supabase', 'GitHub'] },
  { label: 'Soft Skills', items: ['Problem Solving', 'Communication Skills', 'Adaptability', 'Team Collaboration'] },
];

export const projects: Project[] = [
  {
    slug: 'cardiox',
    title: 'CardioX',
    type: 'AI / ML',
    year: '2026',
    description:
      'This project is developed using the Random Forest Classifier, a powerful ML algorithm that combines multiple decision trees. By analyzing various health parameters, the model predicts heart related risks with improved precision and reduced over fitting.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Numpy', 'Flask/Next.js'],
    code: 'https://github.com/dhanashree-dodiya07/CardioX',
    liveDemo: 'https://cardioprediction.vercel.app/',
    featured: true,
  },
  {
    slug: 'ai-image',
    title: 'AI-Image Generator',
    type: 'AI / ML',
    year: '2026',
    description:
      'AI Image Generator is a full-stack web application that creates high-quality images from text prompts using deep learning models. Built with React, FastAPI (Python), and MongoDB, it provides secure JWT-based user authentication. It leverages Diffusers, Transformers, PyTorch, and Pillow for efficient AI image generation and processing. The application features a responsive interface with image history management for an enhanced user experience.',
    tags: ['React', 'Python', 'FastAPI', 'MongoDB'],
    code: 'https://github.com/dhanashree-dodiya07/AI-Image-Generator',
  },
  {
    slug: 'grocery',
    title: 'Online Grocery Store',
    type: 'Full Stack',
    year: '2025',
    description:
      'The application enables users to browse products, manage their shopping cart, and place orders seamlessly. MongoDB is used for efficient product and order management, while React provides a responsive and interactive user interface. The project enhanced my skills in full-stack development, REST APIs, database integration, and responsive web design.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    code: 'https://github.com/dhanashree-dodiya07/MERN---Online-Grocery-Store-Frontend',
    featured: true,
  },
  {
    slug: 'weather',
    title: 'Weather Forecast',
    type: 'Full Stack',
    year: '2026',
    description:
      'A responsive Weather Forecast web application that provides real-time weather updates with detailed day-wise forecasts. Users can search for any city, save favorite locations, and quickly access weather information anytime.',
    tags: ['React', 'Vite', 'TypeScript', 'MongoDB'],
    code: 'https://github.com/dhanashree-dodiya07/weatherDash',
    featured: true,
  },
  {
    slug: 'expense',
    title: 'Expense Tracker',
    type: 'Full Stack',
    year: '2026',
    description:
      'Smart Expense Tracker is a full-stack personal finance management application designed to track income, expenses, budgets, and savings. It provides secure user authentication and an intuitive dashboard for managing financial data. The application offers interactive charts and detailed financial reports to help users analyze spending habits.',
    tags: ['React', 'Typescript', 'Vite', 'Tailwind CSS', 'Supabase'],
    code: 'https://github.com/dhanashree-dodiya07/expense-tracker',
  },
  {
    slug: 'securevault',
    title: 'Secure Vault',
    type: 'Full Stack',
    year: '2026',
    description:
      'SecureVault is a Flask-based password manager with MongoDB that provides encrypted credential storage, two-factor authentication, and analytics for secure password management.',
    tags: ['Python', 'pymongo', 'pyperclip', 'Bootstrap', 'Flask'],
    code: 'https://github.com/dhanashree-dodiya07/SecureVault',
  },
];

export const cta = {
  title: "Let's Build Something Together",
  body: "I'm open to full-time roles, freelance projects, and interesting collaborations. Drop me a line.",
  workTogether: 'Want to work together?',
  workTogetherBody: "I'm open to freelance projects, full-time roles, and interesting collaborations.",
  contactIntro: "Whether you have a project in mind, a role to fill, or just want to say hello — I'd love to hear from you.",
};

export type Milestone = {
  period: string;
  title: string;
  org: string;
  score?: string;
  current?: boolean;
};

// From the résumé's Education section.
export const education: Milestone[] = [
  {
    period: 'July 2024 — Present',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Darshan University — Institute of Engineering & Technology',
    current: true,
  },
  {
    period: '2021 — 2024',
    title: 'Diploma in Computer Engineering',
    org: 'Darshan University — Institute of Engineering & Technology',
    score: 'CGPA 8.62',
  },
  {
    period: '2017 — 2018',
    title: '10th Standard (GSEB)',
    org: 'Smt. S. K. Pathak School',
    score: 'Percentile 84.11',
  },
];

// Short highlights, each drawn from the bio above.
export const highlights = [
  {
    key: 'ai',
    title: 'AI & Machine Learning',
    text: 'Predictive models with Scikit-learn, Pandas and NumPy — like CardioX, a cardiovascular risk prediction platform.',
  },
  {
    key: 'fullstack',
    title: 'Full Stack Development',
    text: 'End-to-end web apps — React.js, Next.js and Angular interfaces connected to Node.js and Express.js services.',
  },
  {
    key: 'backend',
    title: 'Backend & Databases',
    text: 'REST APIs, authentication and data management with Node.js, Express.js, MySQL and MongoDB.',
  },
  {
    key: 'responsive',
    title: 'Responsive by Default',
    text: 'Applications that work across multiple devices, with seamless performance and an intuitive experience.',
  },
] as const;

export const strengths = ['Responsive, multi-device layouts', 'Clean & efficient web applications', 'Quick learner of new technologies', 'Team collaboration & communication'];
