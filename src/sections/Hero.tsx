import Icon from '../components/Icon';
import { services, type Card } from '../data/site';

/** Our services orbit the JPTrader core: the first three (what we build) inside, the rest outside. */
const inner = services.slice(0, 3);
const outer = services.slice(3);

/** Each node fills the ring and is rotated by its angle, so the pill lands on the ring's edge; the pill counter-rotates to stay upright. */
function Ring({ items, className, start = 0 }: { items: Card[]; className: string; start?: number }) {
  return (
    <div className={`orbit__ring ${className}`}>
      {items.map((s, i) => (
        <div key={s.title} className="orbit__node" style={{ ['--a' as string]: `${start + (360 / items.length) * i}deg`, ['--d' as string]: `${0.9 + i * 0.18}s` }}>
          <i>
            <span>
              <Icon name={s.icon} size={16} />
              {s.short ?? s.title}
            </span>
          </i>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="aurora aurora--a" />
        <span className="aurora aurora--b" />
        <span className="hero__grid" />
        <span className="hero__vignette" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light">Software · Mobile · QA · DevOps · AI · Security</p>
          <h1 id="hero-title">
            Building Smart Applications. <span className="grad">Powering Digital Growth.</span>
          </h1>
          <p className="hero__lead">
            JPTrader designs, builds, deploys and maintains web and mobile applications, backed by QA
            and DevOps solutions, and integrates AI agents that automate your everyday processes —
            with application security as a focus on every project.
          </p>
          <div className="hero__cta">
            <a href="#services" className="btn btn--primary">
              Explore Our Services <Icon name="arrow" size={18} />
            </a>
            <a href="#contact" className="btn btn--ghost">Start Your Project</a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="orbit">
            <span className="orbit__halo" />
            <Ring items={outer} className="orbit__ring--outer" start={-45} />
            <Ring items={inner} className="orbit__ring--inner" start={-90} />
            <div className="orbit__core">
              <img src="/logo-mark-dark.svg" alt="" className="orbit__mark" width={120} height={120} />
              <small>idea → launch → support</small>
            </div>
          </div>
          <p className="mock__note">Every solution we provide, in one orbit.</p>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About section"><span /></a>
    </section>
  );
}
