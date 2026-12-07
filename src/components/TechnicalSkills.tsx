import ScrollReveal from './ScrollReveal';
import portfolio from '../data/portfolio.generated';

const TechnicalSkills = () => (
  <section id="skills" className="section-frame section-skills">
    <div className="section-label"><span>02</span><span>Toolkit</span></div>
    <ScrollReveal direction="left"><div className="skills-intro"><p className="eyebrow">The tools behind the work</p><h2>A practical<br /><em>toolkit.</em></h2><p>I choose technology for the problem at hand — not the other way around.</p></div></ScrollReveal>
    <div className="skill-list">{portfolio.skills.map((group, index) => <ScrollReveal key={group.title} direction="right" delay={index * 60}><div className="skill-row"><h3>{group.title}</h3><div>{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div></ScrollReveal>)}</div>
  </section>
);

export default TechnicalSkills;
