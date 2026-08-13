import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import profilePhoto from '../assets/images/My_Profile_Photo.png';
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
  }
  
];

const skills = [
  ['FRONTEND DEVELOPMENT', 'HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Next.js', 'Angular'],
  ['BACKEND & DATABASE', 'Node.js', 'Express.js', 'PHP (Basic)', 'MySQL', 'MongoDB'],
  ['PROGRAMMING LANGUAGES', 'C', 'Java', 'Javascript', 'Python'],
  ['AI & MACHINE LEARNING', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy'],
  ['DESIGN & UI/UX', 'Web Design', 'Design Thinking', 'Wireframing', 'Figma'],
  ['SOFT SKILLS', 'Problem Solving', 'Communication Skills', 'Adaptability', 'Team Collaboration'],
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
  return <div className={centered ? 'section-heading centered' : 'section-heading'}><span>{number}</span><h2>{title}</h2></div>;
}

export default function Home() {
  const roles = ['Full Stack Developer', 'Web Designer', 'AI/ML Enthusiastic', 'UI/UX Designer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    
    if (!isDeleting && typedRole === currentRole) {
      const pause = window.setTimeout(() => setIsDeleting(true), 2000);
      return () => window.clearTimeout(pause);
    }
    
    if (isDeleting && typedRole === '') {
      const pause = window.setTimeout(() => {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }, 500);
      return () => window.clearTimeout(pause);
    }
    
    const timer = window.setTimeout(() => {
      const nextText = isDeleting ? typedRole.slice(0, -1) : currentRole.slice(0, typedRole.length + 1);
      setTypedRole(nextText);
    }, isDeleting ? 30 : 100);
    
    return () => window.clearTimeout(timer);
  }, [isDeleting, typedRole, currentRoleIndex, roles]);

  const goToHomeSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section className="hero section-narrow">
        <SlideUp>
          <div className="availability"><span /> Available for opportunities</div>
        </SlideUp>
        <SlideUp delay={0.1}>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: '1.1' }}>
            <span style={{ 
              background: 'linear-gradient(90deg, #1a1a2e 0%, #6638d7 50%, #a855f7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Dhanashree</span>
            <br />
            <span style={{ 
              background: 'linear-gradient(90deg, #1a1a2e 0%, #6638d7 50%, #a855f7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginLeft: '0.5em'
            }}>Dodiya</span>
          </h1>
        </SlideUp>
        <SlideUp delay={0.2}>
          <p className="hero-role" aria-label={roles.join(', ')}>{typedRole}<span className="typewriter-caret" aria-hidden="true" /></p>
        </SlideUp>
        <SlideUp delay={0.3}>
          <div className="hero-actions">
            <button className="gradient-button" onClick={() => goToHomeSection('featured-projects')}>View My Work <ArrowUpRight size={14} /></button>
            <a className="outline-button" href="/Dhanashree_Resume_(2).pdf" download="Dhanashree_Resume.pdf">Download Resume <ArrowUpRight size={14} /></a>
          </div>
        </SlideUp>
        <span className="scroll-label"></span>
      </section>

      <section id="about" className="content-section about-section">
        <SlideUp>
          <SectionHeading number="01 / ABOUT" title="About Me" />
        </SlideUp>
        <SlideUp delay={0.1}>
          <div className="about-grid">
            <div>
              <p>Hi, I'm Dhanashree — Motivated and detail-oriented Web Developer with hands-on experience building responsive and user-friendly web applications through academic projects. During my academic journey, I have developed projects such as an Online Grocery Store using the MERN stack and CardioX, an AI-powered cardiovascular risk prediction platform. These projects have strengthened my understanding of frontend development, database management, and the fundamentals of backend technologies while enhancing my problem-solving, debugging, and software development skills. I am experienced in designing applications that are responsive across multiple devices, ensuring seamless performance and an intuitive user experience.</p>
              <p>Skilled in modern web technologies including React.js, Next.js, Angular, Node.js, Express.js, MySQL, and MongoDB. I am passionate about creating clean, visually appealing, and efficient web applications. My knowledge of UI/UX design principles, wireframing, and Figma enables me to build interfaces that are both functional and user-friendly. I am a quick learner who enjoys exploring new technologies, collaborating with teams, and continuously improving my technical and professional skills. My goal is to contribute to innovative software solutions while growing as a full-stack web developer and delivering high-quality digital experiences.</p>
            </div>
            <div className="portrait-card"><img src={profilePhoto} alt="Dhanashree Dodiya" loading="lazy" width={300} height={360} /></div>
          </div>
        </SlideUp>
      </section>

      <section id="skills" className="content-section skills-section">
        <SlideUp>
          <SectionHeading number="02 / SKILLS" title="Skills & Technologies" />
        </SlideUp>
        <div className="skills-grid">{skills.map(([label, ...items], index) => (
          <SlideUp key={label} delay={0.1 + index * 0.06}>
            <div className="skill-card"><span className="skill-label">{label}</span><div className="tag-row">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>
          </SlideUp>
        ))}</div>
      </section>

      <section id="featured-projects" className="content-section featured-section">
        <SlideUp>
          <SectionHeading number="03 / PROJECTS" title="Featured Projects" />
        </SlideUp>
        <div className="featured-grid">
          {projects.slice(0, 3).map((project, index) => (
            <SlideUp key={project.title} delay={0.1 + index * 0.08}>
              <ProjectCard project={project} featured={index === 0} />
            </SlideUp>
          ))}
        </div>
        <SlideUp delay={0.3}>
          <a className="text-link" href="/projects">View all projects <ArrowUpRight size={13} /></a>
        </SlideUp>
      </section>

      <section className="build-section">
        <SlideUp>
          <SectionHeading number="04 / CONTACT" title="Let's Build Something Together" centered />
        </SlideUp>
        <SlideUp delay={0.1}>
          <p>I'm open to full-time roles, freelance projects, and interesting collaborations. Drop me a line.</p>
        </SlideUp>
        <SlideUp delay={0.2}>
          <a className="gradient-button" href="/contact">Send me an email</a>
        </SlideUp>
      </section>
    </main>
  );
}
