import React from 'react';
import { CloseIcon, TrashIcon } from './Icons';

function parsePrice(priceStr) {
  if (!priceStr || priceStr.toLowerCase() === 'free') return 0;
  const num = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
}

function ItineraryDrawer({
  isOpen,
  onClose,
  savedTours,
  onRemoveTour,
  onClearAll,
  onSelectTour,
}) {
  if (!isOpen) return null;

  const estimatedTotal = savedTours.reduce(
    (sum, tour) => sum + parsePrice(tour.price),
    0
  );

  const handleSendWhatsApp = () => {
    const listText = savedTours
      .map((t, i) => `${i + 1}. ${t.name} (${t.location}) - ${t.price}`)
      .join('%0A');
    const msg = `*Custom Trip Itinerary Request*%0A%0AI would like to plan a trip covering these places:%0A${listText}%0A%0A*Estimated Entry/Tour Cost:* ₹${estimatedTotal.toLocaleString('en-IN')}`;
    window.open(`https://wa.me/918015223596?text=${msg}`, '_blank');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
              Your Trip Itinerary
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {savedTours.length} {savedTours.length === 1 ? 'place' : 'places'} saved
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            style={{ color: 'var(--text-primary)' }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {savedTours.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '10px' }}>🧭</p>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                No places saved yet
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                Tap the heart icon on any temple, beach, or attraction to build your custom Ramanathapuram itinerary.
              </p>
            </div>
          ) : (
            savedTours.map((tour) => (
              <div key={tour.id} className="itinerary-item">
                <img
                  src={tour.image}
                  alt={tour.name}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    onSelectTour(tour);
                    onClose();
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    style={{
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      onSelectTour(tour);
                      onClose();
                    }}
                  >
                    {tour.name}
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {tour.location}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {tour.price} • {tour.duration}
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onRemoveTour(tour.id)}
                  title="Remove"
                  style={{ color: 'var(--text-muted)', padding: '0 8px', height: '34px' }}
                >
                  <TrashIcon size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        {savedTours.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Estimated Total:</span>
              <strong style={{ color: 'var(--accent-gold)', fontSize: '1.1rem' }}>
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </strong>
            </div>
            <button type="button" className="btn-primary" onClick={handleSendWhatsApp}>
              Send Itinerary via WhatsApp
            </button>
            <button type="button" className="btn-outline" onClick={onClearAll}>
              Clear All
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default ItineraryDrawer;
