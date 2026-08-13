import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SlideUp from '../components/SlideUp';

type Project = {
  title: string;
  type: 'Full Stack' | 'AI / ML';
  year: string;
  description: string;
  tags: string[];
  code: string;
  liveDemo?: string;
};

const projects: Project[] = [
  {
    title: 'Online Grocery Store',
    type: 'Full Stack',
    year: '2025',
    description:
      'The application enables users to browse products, manage their shopping cart, and place orders seamlessly. MongoDB is used for efficient product and order management, while React provides a responsive and interactive user interface. The project enhanced my skills in full-stack development, REST APIs, database integration, and responsive web design.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    code: 'https://github.com/dhanashree-dodiya07/MERN---Online-Grocery-Store-Frontend'
  },
  {
    title: 'CardioX',
    type: 'AI / ML',
    year: '2026',
    description:
      'This project is developed using the Random Forest Classifier, a powerful ML algorithm that combines multiple decision trees. By analyzing various health parameters, the model predicts heart related risks with improved precision and reduced over fitting.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Numpy', 'Flask/Next.js'],
    code: 'https://github.com/dhanashree-dodiya07/CardioX',
    liveDemo: 'https://cardioprediction.vercel.app/'
  },
  {
    title: 'Weather Forecast',
    type: 'Full Stack',
    year: '2026',
    description:
      'A responsive Weather Forecast web application that provides real-time weather updates with detailed day-wise forecasts. Users can search for any city, save favorite locations, and quickly access weather information anytime.',
    tags: ['React', 'Vite', 'TypeScript', 'MongoDB'],
    code: 'https://github.com/dhanashree-dodiya07/weatherDash'
  },
  {
    title: 'AI-Image Generator',
    type: 'AI / ML',
    year: '2026',
    description:
      'AI Image Generator is a full-stack web application that creates high-quality images from text prompts using deep learning models. Built with React, FastAPI (Python), and MongoDB, it provides secure JWT-based user authentication. It leverages Diffusers, Transformers, PyTorch, and Pillow for efficient AI image generation and processing. The application features a responsive interface with image history management for an enhanced user experience.',
    tags: ['React', 'Python', 'FastAPI', 'MongoDB'],
    code: 'https://github.com/dhanashree-dodiya07/AI-Image-Generator'
  },
  {
    title: 'Expense Tracker',
    type: 'Full Stack',
    year: '2026',
    description:
      'Smart Expense Tracker is a full-stack personal finance management application designed to track income, expenses, budgets, and savings. It provides secure user authentication and an intuitive dashboard for managing financial data. The application offers interactive charts and detailed financial reports to help users analyze spending habits.',
    tags: ['React', 'Typescript', 'Vite', 'Tailwind CSS', 'Supabase'],
    code: 'https://github.com/dhanashree-dodiya07/expense-tracker'
  },
  {
    title: 'Secure Vault',
    type: 'Full Stack',
    year: '2026',
    description:
      'SecureVault is a Flask-based password manager with MongoDB that provides encrypted credential storage, two-factor authentication, and analytics for secure password management.',
    tags: ['Python', 'pymongo', 'pyperclip', 'Bootstrap', 'Flask'],
    code: 'https://github.com/dhanashree-dodiya07/SecureVault'
  },
];

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? 'project-card featured' : 'project-card'}>
      <div className="project-top">
        <span className={project.type === 'AI / ML' ? 'project-type ai' : 'project-type'}>{project.type}</span>
        <span className="project-year">{project.year}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tag-row">
        {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      <div className="card-actions">
        <a className="small-button" href={project.code} target="_blank" rel="noreferrer">
          <ArrowUpRight size={12} /> Code
        </a>
        {project.liveDemo && project.liveDemo !== 'https://dummy-demo-link.com' && (
          <a className="small-button demo" href={project.liveDemo} target="_blank" rel="noreferrer">
            <ArrowUpRight size={12} /> Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

function SectionHeading({ number, title, centered = false }: { number: string; title: string; centered?: boolean }) {
  return <div className={centered ? 'section-heading centered' : 'section-heading'}><span>{number}</span><h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>{title}</h2></div>;
}

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'Full Stack' | 'AI / ML'>('All');
  const visible = filter === 'All' ? projects : projects.filter(project => project.type === filter);
  
  return (
    <main className="page-main">
      <section className="page-intro">
        <SlideUp>
          <SectionHeading number="PORTFOLIO" title="My Projects" />
        </SlideUp>
        <SlideUp delay={0.1}>
          <div className="filter-row">
            {(['All', 'Full Stack', 'AI / ML'] as const).map((item, index) => (
              <button 
                className={filter === item ? 'filter active' : 'filter'} 
                key={item} 
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </SlideUp>
      </section>
      <div className="projects-grid">
        {visible.map((project, index) => (
          <SlideUp key={project.title} delay={0.2 + index * 0.06}>
            <ProjectCard project={project} />
          </SlideUp>
        ))}
      </div>
      <SlideUp delay={0.4}>
        <div className="work-together">
          <strong>Want to work together?</strong>
          <p>I'm open to freelance projects, full-time roles, and interesting collaborations.</p>
          <a className="gradient-button" href="/contact">Get in touch <ArrowUpRight size={14} /></a>
        </div>
      </SlideUp>
    </main>
  );
}
