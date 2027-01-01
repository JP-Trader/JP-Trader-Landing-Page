import Section from '../components/Section';

const projects = [
  {
    name: 'Creepooling',
    description: 'A carpooling app where drivers offer spare seats and passengers find rides by route, date and group size.',
    preview: '/creepooling.jpg',
    url: 'https://creepooling.jptrader.in/',
    action: 'Explore Creepooling',
  },
  {
    name: 'Rewin Marketing',
    description: 'An online shop for handmade soaps and farm produce. Customers can browse products, pay by UPI and track their orders.',
    preview: '/rewinmarketing.jpg',
    url: 'https://rewinmarketing.jptrader.in/',
    action: 'Visit Rewin Marketing',
  },
];

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="What we’ve built">
      <div className="projects">
        {projects.map(({ name, description, preview, url, action }) => (
          <article className="card project" key={name}>
            <img src={preview} alt="" width={1060} height={510} loading="lazy" />
            <h3>{name}</h3>
            <p>{description}</p>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {action} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
