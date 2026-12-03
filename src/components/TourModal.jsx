import React from 'react';
import { CloseIcon, HeartIcon, MapPinIcon } from './Icons';

function TourModal({ selectedTour, setSelectedTour, isSaved, onToggleSave }) {
  if (!selectedTour) return null;

  return (
    <div className="modal-overlay" onClick={() => setSelectedTour(null)}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={() => setSelectedTour(null)}
          aria-label="Close details"
        >
          <CloseIcon size={18} />
        </button>

        <img
          src={selectedTour.image}
          alt={selectedTour.name}
          className="tour-modal-hero"
        />

        <div className="tour-modal-body">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <span className="tour-cat-tag">{selectedTour.category}</span>
            <button
              type="button"
              className="btn-outline"
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
              onClick={() => onToggleSave(selectedTour.id)}
            >
              <HeartIcon size={15} filled={isSaved} />
              {isSaved ? 'Saved in Itinerary' : 'Save to Itinerary'}
            </button>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 700,
              marginTop: '10px',
            }}
          >
            {selectedTour.name}
          </h2>
          <p className="tour-loc" style={{ marginTop: '4px' }}>
            <MapPinIcon size={15} />
            <span>{selectedTour.location}</span>
          </p>

          <div className="tour-modal-stats" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="modal-stat-box">
              <span>Duration</span>
              <strong>{selectedTour.duration}</strong>
            </div>
            <div className="modal-stat-box">
              <span>Visitor Rating</span>
              <strong>★ {selectedTour.rating} / 5.0</strong>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {selectedTour.description}
          </p>

          <div style={{ marginTop: '20px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
              Experience Highlights
            </h3>
            <div className="highlights-list">
              {selectedTour.highlights.map((item, idx) => (
                <span key={idx} className="highlight-chip">
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="#contact"
              className="btn-primary"
              onClick={() => setSelectedTour(null)}
            >
              Plan Visit / Book Now
            </a>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setSelectedTour(null)}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourModal;
