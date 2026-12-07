import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import portfolio from '../data/portfolio.generated';

const Education = () => (
  <section id="education" className="section-frame section-education">
    <div className="section-label"><span>05</span><span>Education & credentials</span></div>
    <div className="education-layout">
      <div><p className="eyebrow">The foundation</p><h2>Always a<br /><em>student.</em></h2><p className="education-intro">Computer science education, industry-recognized certifications, and continued learning across cloud and applied AI.</p></div>
      <div className="education-records">
        {portfolio.education.map((item, index) => <Reveal key={item.degree} delay={index * 100}><article className="education-record"><span className="education-period">{item.period}</span><div><h3>{item.degree}</h3><p>{item.institution}</p><small>{item.location}</small></div></article></Reveal>)}
        <div className="credentials-block">
          <h3>Certifications & achievement</h3>
          <div className="credentials-grid">
            {portfolio.credentials.map((item, index) => <Reveal key={item.name} delay={index * 50}><article className="credential-card"><span>{item.kind === 'achievement' ? 'Achievement' : item.issuer}</span><h4>{item.name}</h4><p>{item.description}</p></article></Reveal>)}
          </div>
        </div>
        <Reveal><a className="resume-link" href="/Nampally_Harish_Resume.pdf" target="_blank" rel="noreferrer">View full resume <ArrowUpRight size={15} /></a></Reveal>
      </div>
    </div>
  </section>
);

export default Education;
