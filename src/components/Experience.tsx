import Reveal from './Reveal';
import portfolio from '../data/portfolio.generated';

const Experience = () => (
  <section id="experience" className="section-frame section-experience">
    <div className="section-label"><span>05</span><span>Experience</span></div>
    <div className="timeline-heading">
      <div><p className="eyebrow">The path so far</p><h2>Learning by<br /><em>making.</em></h2></div>
      <p>Hands-on product work across Java services, React interfaces, and cloud-backed systems.</p>
    </div>
    <div className="timeline">
      {portfolio.experience.map((item, index) => <Reveal key={item.company} delay={index * 100}><article className="timeline-item"><span className="timeline-dot" /><span className="timeline-date">{item.period}</span><div><h3>{item.role}</h3><p className="experience-company">{item.company} · {item.location}</p><ul className="experience-details">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article></Reveal>)}
    </div>
  </section>
);

export default Experience;
