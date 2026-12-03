import React, { useState } from 'react';
import districtMapImg from '../assets/places/ramanathapuram-district-map.jpg';
import { ArrowRightIcon, CloseIcon } from './Icons';

function Maps({ data, onExploreDestination }) {
  const [mapZoomOpen, setMapZoomOpen] = useState(false);

  const handleExplore = (destName) => {
    onExploreDestination(destName.split(' ')[0]);
    document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="maps" className="maps-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Regional Guide</span>
            <h2 className="section-title">Popular Destinations & Map</h2>
            <p className="section-subtitle">
              Navigate Ramanathapuram district’s pilgrimage hubs, coastal islands, and heritage towns.
            </p>
          </div>
        </div>

        <div className="maps-layout">
          <div className="district-map-card">
            <img
              src={districtMapImg}
              alt="Ramanathapuram District Map"
              onClick={() => setMapZoomOpen(true)}
            />
            <div className="district-map-footer">
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>
                  Ramanathapuram District Map
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Click map to enlarge route & coastal geography
                </p>
              </div>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
                onClick={() => setMapZoomOpen(true)}
              >
                Enlarge Map
              </button>
            </div>
          </div>

          <div className="destinations-stack">
            {data.destinations.map((dest) => (
              <div key={dest.id} className="dest-row-card">
                <img src={dest.image} alt={dest.name} className="dest-row-img" />
                <div className="dest-row-info">
                  <div className="dest-row-top">
                    <h3>{dest.name}</h3>
                    <span className="tour-cat-tag">{dest.tours} Tours</span>
                  </div>
                  <div className="dest-coords">🧭 {dest.coordinates}</div>
                  <p>{dest.description}</p>
                  <button
                    type="button"
                    className="explore-btn-text"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    onClick={() => handleExplore(dest.name)}
                  >
                    Filter Tours Here <ArrowRightIcon size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {mapZoomOpen && (
        <div className="lightbox-overlay" onClick={() => setMapZoomOpen(false)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setMapZoomOpen(false)}
            >
              <CloseIcon size={18} />
            </button>
            <img
              src={districtMapImg}
              alt="Ramanathapuram District Map Fullscreen"
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Maps;
