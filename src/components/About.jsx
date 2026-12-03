import React from 'react';

function About({ data }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title">{data.aboutUs.title}</h2>
            <p className="section-subtitle">{data.aboutUs.description}</p>
          </div>
        </div>

        <div className="about-top-grid">
          <div className="mission-card">
            <span className="section-eyebrow">Our Purpose</span>
            <h3>Our Mission</h3>
            <p>{data.aboutUs.mission}</p>
          </div>

          <div className="pillars-grid">
            {data.aboutUs.features.map((feature, idx) => (
              <div key={idx} className="pillar-card">
                <div className="pillar-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
