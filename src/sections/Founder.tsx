import Icon from '../components/Icon';
import Section from '../components/Section';
import { founder } from '../data/site';

export default function Founder() {
  return (
    <Section id="founder" eyebrow="Who you work with" title={founder.heading}>
      <div className="about">
        <div>
          <p>{founder.intro}</p>
          <p>
            Every engagement starts read-only and in writing: we agree scope, access and deliverables before
            anything changes in your systems.
          </p>
        </div>
        <ul className="ticks" aria-label="Hands-on experience">
          {founder.skills.map((s) => (
            <li key={s}><Icon name="check" size={16} />{s}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
