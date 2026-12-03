import { TOPIC_EVENT } from '../components/ContactForm';
import Icon from '../components/Icon';
import Section from '../components/Section';
import { offers } from '../data/site';

export default function Offers() {
  return (
    <Section
      id="offers"
      tone="tint"
      eyebrow="Start here"
      title="Two fixed-scope offers, a clear result"
      intro="Free 30-minute call first. If it is a fit, you get a fixed quote within 24 hours: no hourly billing, no surprises."
    >
      <div className="offers">
        {offers.map((o) => (
          <article key={o.id} className="card offer" aria-labelledby={`offer-${o.id}`}>
            <span className="card__icon"><Icon name={o.icon} /></span>
            <h3 id={`offer-${o.id}`}>{o.title}</h3>
            <p className="offer__pitch">{o.pitch}</p>
            <p className="offer__for"><strong>For:</strong> {o.forWho}</p>
            <h4>What we do</h4>
            <ul className="ticks">
              {o.includes.map((x) => (
                <li key={x}><Icon name="check" size={16} />{x}</li>
              ))}
            </ul>
            <h4>What you get</h4>
            <ul className="ticks">
              {o.youGet.map((x) => (
                <li key={x}><Icon name="check" size={16} />{x}</li>
              ))}
            </ul>
            <div className="offer__foot">
              <span className="offer__price">Fixed quote within 24 hours</span>
              <a
                href="#contact"
                className="btn btn--primary"
                onClick={() => window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: o.topic }))}
              >
                Book a free call <Icon name="arrow" size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
