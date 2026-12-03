import React, { useMemo, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

function Gallery({ data }) {
  const [activeCat, setActiveCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(data.gallery.map((g) => g.category));
    return ['All', ...Array.from(cats)];
  }, [data.gallery]);

  const filtered = useMemo(() => {
    if (activeCat === 'All') return data.gallery;
    return data.gallery.filter((g) => g.category === activeCat);
  }, [data.gallery, activeCat]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % filtered.length);
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Visual Chronicles</span>
            <h2 className="section-title">Travel Gallery</h2>
            <p className="section-subtitle">
              Captured moments from Rameswaram’s corridors, coastal bridges, and marine sanctuaries.
            </p>
          </div>
        </div>

        <div className="gallery-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${activeCat === cat ? 'active' : ''}`}
              onClick={() => {
                setActiveCat(cat);
                setLightboxIdx(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-masonry">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => setLightboxIdx(idx)}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-card-overlay">
                <span className="gallery-card-cat">{item.category}</span>
                <h3>{item.title}</h3>
                <p>📍 {item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div className="lightbox-overlay" onClick={() => setLightboxIdx(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
            >
              <CloseIcon size={18} />
            </button>

            <button
              type="button"
              className="lightbox-nav prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <ChevronLeftIcon size={20} />
            </button>

            <img
              src={filtered[lightboxIdx].image}
              alt={filtered[lightboxIdx].title}
              className="lightbox-img"
            />

            <button
              type="button"
              className="lightbox-nav next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRightIcon size={20} />
            </button>

            <div className="lightbox-caption">
              <h3>{filtered[lightboxIdx].title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.9rem' }}>
                {filtered[lightboxIdx].category} • {filtered[lightboxIdx].location} ({lightboxIdx + 1} / {filtered.length})
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
