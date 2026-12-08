import './CommunitiesSection.css';

const COMMUNITIES = [
  {
    id: 'club-1',
    name: 'Community Partner 01',
    logo: '/assets/communities/club-1.png',
  },
  {
    id: 'club-2',
    name: 'Community Partner 02',
    logo: '/assets/communities/club-2.png',
  },
];

export function CommunitiesSection() {
  return (
    <section
      id="communities"
      className="communities-section"
      aria-labelledby="communities-title"
    >
      <div className="container communities-section__container">
        <header className="communities-section__header">
          <p className="communities-section__eyebrow">
            09 / COMMUNITIES <span>— POWERED BY</span>
          </p>
          <h2 id="communities-title" className="communities-section__heading">
            OUR <em>COMMUNITIES.</em>
          </h2>
        </header>

        <div className="communities-section__grid">
          {COMMUNITIES.map((club) => (
            <div key={club.id} className="communities-section__card">
              <img
                src={club.logo}
                alt={club.name}
                className="communities-section__logo"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
