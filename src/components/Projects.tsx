import { ArrowUpRight, Github } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

import projects from '../data/projects.generated';

const Projects = () => (
  <section id="projects" className="section-frame section-projects">
    <div className="section-label"><span>03</span><span>Selected work</span></div>
    <ScrollReveal direction="up"><div className="projects-heading"><div><p className="eyebrow">Things I’ve made</p><h2>Work with<br /><em>intent.</em></h2></div><p>Not a gallery of everything — just a few projects that show how I think, build, and refine.</p></div></ScrollReveal>
    <div className="project-list">{projects.map((project, index) => <ScrollReveal key={project.title} direction={index % 2 ? 'right' : 'left'} delay={index * 120}><article className={`project-row ${index % 2 ? 'project-reverse' : ''}`}><div className={`project-visual ${project.tone}`}><img className="project-cover" src={project.image} alt={`${project.title} interface concept`} loading="lazy" /><span className="project-number">{project.number}</span><span className="visual-caption">{project.type}</span></div><div className="project-info"><p className="project-kicker">{project.type}</p><h3>{project.title}</h3><p>{project.description}</p>{project.highlights.length > 0 && <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}<div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source</a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}</div></div></article></ScrollReveal>)}</div>
  </section>
);

export default Projects;
