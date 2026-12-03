import React, { useState } from 'react';
import heroVideo from '../assets/places/tourism.mp4';
import heroPoster from '../assets/places/cover.jpg';
import { ArrowRightIcon, SearchIcon } from './Icons';

const QUICK_CHIPS = [
  { label: '🕉️ Sacred Temples', category: 'Religious Place' },
  { label: '💧 22 Theerthams', category: 'Theertham' },
  { label: '🏖️ Pristine Beaches', category: 'Beaches' },
  { label: '🛥️ Island Boating', category: 'Boating' },
  { label: '🦜 Bird Sanctuaries', category: 'Sanctuaries' },
];

function Home({ data, onQuickSearch, onSelectCategory }) {
  const [heroQuery, setHeroQuery] = useState('');

  const scrollToTours = () => {
    document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(heroQuery);
    scrollToTours();
  };

  const handleChipClick = (category) => {
    onSelectCategory(category);
    scrollToTours();
  };

  return (
    <div id="home">
      <section className="hero-section">
        <div className="hero-media">
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            poster={heroPoster}
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
        <div className="hero-scrim" />
        <div className="hero-ambient-glow" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            Sacred Heritage • Ramanathapuram & Rameswaram
          </div>

          <h1 className="hero-title">
            Discover the <span>Divine Shores</span> of Rameswaram
          </h1>

          <p className="hero-subtitle">
            {data.subtitle}. Curated pilgrimages, 22 sacred Theertham rituals, coral island boating, and timeless coastal heritage.
          </p>

          <form className="hero-search-bar" onSubmit={handleHeroSubmit}>
            <SearchIcon size={18} />
            <input
              type="text"
              className="hero-search-input"
              placeholder="Search temples, beaches, Dhanushkodi, Pamban..."
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
            />
            <button type="submit" className="hero-search-btn">
              Explore Tours
            </button>
          </form>

          <div className="hero-quick-chips">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.category}
                type="button"
                className="hero-chip"
                onClick={() => handleChipClick(chip.category)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="hero-stats-grid">
            <div className="hero-stat-card">
              <div className="hero-stat-value">{data.statistics.totalTours}+</div>
              <div className="hero-stat-label">Curated Destinations</div>
            </div>
            <div className="hero-stat-card">
              <div className="hero-stat-value">{data.statistics.happyCustomers}</div>
              <div className="hero-stat-label">Happy Pilgrims</div>
            </div>
            <div className="hero-stat-card">
              <div className="hero-stat-value">{data.statistics.yearsExperience}+</div>
              <div className="hero-stat-label">Years of Heritage</div>
            </div>
            <div className="hero-stat-card">
              <div className="hero-stat-value">24/7</div>
              <div className="hero-stat-label">Concierge Support</div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Signature Regions</span>
              <h2 className="section-title">Discover Ramanathapuram</h2>
              <p className="section-subtitle">
                From the engineering marvel of Pamban Bridge to the sacred sands of Dhanushkodi.
              </p>
            </div>
            <a href="#tours" className="btn-outline">
              View All {data.tours.length} Places <ArrowRightIcon size={15} />
            </a>
          </div>

          <div className="featured-bento">
            {data.destinations.map((dest) => (
              <div
                key={dest.id}
                className="dest-highlight-card"
                onClick={() => {
                  onQuickSearch(dest.name.split(' ')[0]);
                  scrollToTours();
                }}
              >
                <img src={dest.image} alt={dest.name} />
                <div className="dest-highlight-overlay">
                  <span className="dest-pill">{dest.tours} Curated Tours</span>
                  <div>
                    <h3>{dest.name}</h3>
                    <p>{dest.description}</p>
                    <span className="dest-explore-link">
                      Explore Region <ArrowRightIcon size={14} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
