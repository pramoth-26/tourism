import React, { useEffect, useRef, useState } from 'react';
import { CloseIcon, SearchIcon } from './Icons';

function SearchModal({ onClose, tours, onSelectTour }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, []);

  const q = query.trim().toLowerCase();
  const matches = tours
    .filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    )
    .slice(0, 10);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="search-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-input-wrap">
          <SearchIcon size={18} />
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="Search temples, beaches, theerthams, boating..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            style={{ color: 'var(--text-primary)', height: '32px', padding: '0 8px' }}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="search-results-list">
          {matches.length === 0 ? (
            <p style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matching places found for "{query}".
            </p>
          ) : (
            matches.map((tour) => (
              <div
                key={tour.id}
                className="search-result-row"
                onClick={() => {
                  onSelectTour(tour);
                  onClose();
                }}
              >
                <img src={tour.image} alt={tour.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{tour.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {tour.category} • {tour.location}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchModal;
