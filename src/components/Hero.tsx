import { ArrowDownRight, Mail } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useScrollEffect';
import profile from '../data/profile.generated';

const Hero = () => {
  const { scrollToElement } = useSmoothScroll();

  return (
    <section id="home" className="hero section-frame">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Full-stack engineer · Hyderabad, India</p>
        <h1>Building useful things <span>for real people.</span></h1>
        <p className="hero-intro">{profile.heroIntro}</p>
        <div className="hero-actions">
          <button className="button button-dark" onClick={() => scrollToElement('projects', 84)}>View my work <ArrowDownRight size={17} /></button>
          <button className="button button-quiet" onClick={() => scrollToElement('contact', 84)}>Contact me <Mail size={16} /></button>
        </div>
        <div className="hero-status">
          <span>Currently open to</span>
          <strong>Frontend & full-stack roles</strong>
        </div>
      </div>
      <figure className="hero-portrait">
        <img src={profile.portrait} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/hero-profile.png'; }} alt="Nampally Harish in a Google Cloud hoodie" width="626" height="780" loading="eager" />
        <figcaption><span>Nampally Harish</span><span>Hyderabad, India</span></figcaption>
      </figure>
      <button className="scroll-cue" onClick={() => scrollToElement('about', 84)}><span>Scroll to explore</span><ArrowDownRight size={17} /></button>
    </section>
  );
};

export default Hero;
