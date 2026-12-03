import React, { useMemo, useState } from 'react';
import {
  ArrowRightIcon,
  GridIcon,
  HeartIcon,
  ListIcon,
  MapPinIcon,
  SearchIcon,
} from './Icons';

const CATEGORY_LABELS = {
  all: 'All Places',
  'Religious Place': '🕉️ Religious',
  'Historic Place': '🏛️ Historic',
  Memorial: '🏅 Memorials',
  Beaches: '🏖️ Beaches',
  Boating: '🛥️ Boating',
  Sanctuaries: '🦜 Sanctuaries',
  Museum: '🐚 Museums',
  Theertham: '💧 22 Theerthams',
};

function Tours({
  data,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  setSelectedTour,
  savedIds,
  onToggleSave,
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(12);

  const categoryCounts = useMemo(() => {
    const counts = { all: data.tours.length };
    data.tours.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }, [data.tours]);

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = data.tours.filter((tour) => {
      const matchesSearch =
        !q ||
        tour.name.toLowerCase().includes(q) ||
        tour.location.toLowerCase().includes(q) ||
        tour.description.toLowerCase().includes(q);

      const matchesCategory =
        categoryFilter === 'all' || tour.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [data.tours, searchQuery, categoryFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || categoryFilter !== 'all';

  const displayedTours = hasActiveFilters
    ? filteredTours
    : filteredTours.slice(0, visibleCount);

  const handleReset = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSortBy('featured');
    setVisibleCount(12);
  };

  return (
    <section id="tours" className="tours-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Curated Explorer</span>
            <h2 className="section-title">Temples, Beaches & Sacred Waters</h2>
            <p className="section-subtitle">
              Filter by category, budget, or rating — and save your favorites to build a custom trip itinerary.
            </p>
          </div>
        </div>

        <div className="tours-toolbar">
          <div className="tours-controls-row">
            <div className="input-with-icon">
              <span className="input-icon">
                <SearchIcon size={16} />
              </span>
              <input
                type="text"
                className="control-input"
                placeholder="Search by temple, beach, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="control-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort tours"
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating">Sort: Highest Rated</option>
            </select>

            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                <GridIcon size={16} />
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List view"
              >
                <ListIcon size={16} />
              </button>
            </div>
          </div>

          <div className="category-pills-row">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
              const count = categoryCounts[key] || 0;
              if (key !== 'all' && count === 0) return null;
              return (
                <button
                  key={key}
                  type="button"
                  className={`cat-pill ${categoryFilter === key ? 'active' : ''}`}
                  onClick={() => setCategoryFilter(key)}
                >
                  <span>{label}</span>
                  <span className="cat-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="tours-meta-bar">
          <span>
            Showing <strong>{displayedTours.length}</strong> of{' '}
            <strong>{filteredTours.length}</strong> destinations
          </span>
          {hasActiveFilters && (
            <button type="button" className="clear-filters-btn" onClick={handleReset}>
              Clear Filters ×
            </button>
          )}
        </div>

        {filteredTours.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 20px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '8px' }}>
              No destinations match your filters
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Try clearing your search or selecting another category.
            </p>
            <button type="button" className="btn-primary" onClick={handleReset}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className={`tours-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
            {displayedTours.map((tour) => {
              const isSaved = savedIds.includes(tour.id);
              return (
                <article
                  key={tour.id}
                  className="tour-card"
                  onClick={() => setSelectedTour(tour)}
                >
                  <div className="tour-media">
                    <img src={tour.image} alt={tour.name} loading="lazy" />
                    <div className="tour-media-top">
                      <span className="tour-rating-pill">★ {tour.rating}</span>
                      <button
                        type="button"
                        className={`save-heart-btn ${isSaved ? 'saved' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(tour.id);
                        }}
                        title={isSaved ? 'Remove from itinerary' : 'Save to itinerary'}
                        aria-label="Save to itinerary"
                      >
                        <HeartIcon size={16} filled={isSaved} />
                      </button>
                    </div>
                  </div>

                  <div className="tour-body">
                    <div className="tour-meta-top">
                      <span className="tour-cat-tag">{tour.category}</span>
                      <span className="tour-duration-text">⏱ {tour.duration}</span>
                    </div>
                    <h3 className="tour-title">{tour.name}</h3>
                    <p className="tour-loc">
                      <MapPinIcon size={14} />
                      <span>{tour.location}</span>
                    </p>
                    <p className="tour-desc">{tour.description}</p>

                    <div className="tour-highlights-row">
                      {tour.highlights.slice(0, 3).map((h, i) => (
                        <span key={i} className="highlight-chip">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="tour-card-footer">
                      <span className="explore-btn-text">
                        Explore Details <ArrowRightIcon size={15} />
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {isSaved ? 'Saved ✓' : 'Tap to view'}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!hasActiveFilters && visibleCount < filteredTours.length && (
          <div className="load-more-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setVisibleCount((prev) => prev + 12)}
            >
              Load More Places ({filteredTours.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Tours;
