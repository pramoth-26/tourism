import React, { useState } from 'react';
import { CloseIcon } from './Icons';

function parsePkgPrice(priceStr) {
  const num = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
}

function Packages({ data }) {
  const [travelers, setTravelers] = useState(2);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    date: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const unitPrice = parsePkgPrice(selectedPackage.price);
    const total = unitPrice * travelers;
    const msg = `*Package Booking Request*%0A%0A*Package:* ${selectedPackage.name}%0A*Duration:* ${selectedPackage.duration}%0A*Travelers:* ${travelers}%0A*Estimated Total:* ₹${total.toLocaleString('en-IN')}%0A*Preferred Date:* ${formData.date || 'Flexible'}%0A%0A*Name:* ${formData.name}%0A*Mobile:* ${formData.mobile}%0A*Email:* ${formData.email}`;
    window.open(`https://wa.me/918015223596?text=${msg}`, '_blank');
    setFormData({ name: '', mobile: '', email: '', date: '' });
    setSelectedPackage(null);
  };

  const handleEmailBooking = () => {
    const unitPrice = parsePkgPrice(selectedPackage.price);
    const total = unitPrice * travelers;
    const subject = `Package Booking: ${selectedPackage.name} (${travelers} Travelers)`;
    const body = `Package Booking Request\n\nPackage: ${selectedPackage.name}\nDuration: ${selectedPackage.duration}\nTravelers: ${travelers}\nEstimated Total: ₹${total.toLocaleString('en-IN')}\nPreferred Date: ${formData.date || 'Flexible'}\n\nCustomer Details:\nName: ${formData.name}\nMobile: ${formData.mobile}\nEmail: ${formData.email}`;
    window.location.href = `mailto:ksamsbnp1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="packages" className="packages-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">All-Inclusive Journeys</span>
            <h2 className="section-title">Tour Packages</h2>
            <p className="section-subtitle">
              Handcrafted itineraries with temple darshan, AC transport, and verified stays.
            </p>
          </div>

          <div className="traveler-calculator">
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Travelers:
            </span>
            <div className="counter-controls">
              <button
                type="button"
                className="counter-btn"
                onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                aria-label="Decrease travelers"
              >
                −
              </button>
              <strong style={{ minWidth: '24px', textAlign: 'center' }}>{travelers}</strong>
              <button
                type="button"
                className="counter-btn"
                onClick={() => setTravelers((t) => Math.min(20, t + 1))}
                aria-label="Increase travelers"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="packages-grid">
          {data.packages.map((pkg) => {
            const unitPrice = parsePkgPrice(pkg.price);
            const total = unitPrice * travelers;

            return (
              <div
                key={pkg.id}
                className={`package-card ${pkg.popular ? 'popular' : ''}`}
              >
                {pkg.popular && <div className="popular-ribbon">Most Popular</div>}

                <h3 className="package-name">{pkg.name}</h3>
                <p className="package-duration">{pkg.duration}</p>

                <div className="package-price-row">
                  <span className="package-price">{pkg.price}</span>
                  <span className="package-per">/ person</span>
                </div>
                <p className="package-total-est">
                  Est. ₹{total.toLocaleString('en-IN')} for {travelers}{' '}
                  {travelers === 1 ? 'traveler' : 'travelers'}
                </p>

                <ul className="package-features">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="check-badge">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={pkg.popular ? 'btn-primary' : 'btn-outline'}
                  style={{ width: '100%' }}
                  onClick={() => setSelectedPackage(pkg)}
                >
                  Select {pkg.name}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {selectedPackage && (
        <div className="modal-overlay" onClick={() => setSelectedPackage(null)}>
          <div
            className="modal-panel"
            style={{ maxWidth: '540px', padding: '28px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedPackage(null)}
            >
              <CloseIcon size={18} />
            </button>

            <span className="section-eyebrow">Package Reservation</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '6px' }}>
              Book {selectedPackage.name}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              {selectedPackage.duration} • {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'} • Est. ₹{(parsePkgPrice(selectedPackage.price) * travelers).toLocaleString('en-IN')}
            </p>

            <form onSubmit={handleWhatsAppBooking}>
              <div className="field-group">
                <label htmlFor="pkg-name">Full Name *</label>
                <input
                  id="pkg-name"
                  name="name"
                  type="text"
                  className="field-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="pkg-mobile">Mobile Number *</label>
                  <input
                    id="pkg-mobile"
                    name="mobile"
                    type="tel"
                    className="field-input"
                    placeholder="+91 98765 43210"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="pkg-date">Preferred Date</label>
                  <input
                    id="pkg-date"
                    name="date"
                    type="date"
                    className="field-input"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pkg-email">Email Address *</label>
                <input
                  id="pkg-email"
                  name="email"
                  type="email"
                  className="field-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '18px', flexWrap: 'wrap' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  Book via WhatsApp
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleEmailBooking}
                >
                  Send Email
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Packages;
