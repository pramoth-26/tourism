import React, { useState } from 'react';
import { ArrowRightIcon, CloseIcon } from './Icons';

function Services({ data }) {
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    travelDate: '',
    notes: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `*Service Inquiry: ${selectedService.title}*%0A%0A*Name:* ${formData.name}%0A*Mobile:* ${formData.mobile}%0A*Preferred Date:* ${formData.travelDate || 'Flexible'}%0A*Details:* ${formData.notes || 'Please share options and pricing.'}`;
    window.open(`https://wa.me/918015223596?text=${msg}`, '_blank');
    setFormData({ name: '', mobile: '', travelDate: '', notes: '' });
    setSelectedService(null);
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Complete Travel Desk</span>
            <h2 className="section-title">Additional Services</h2>
            <p className="section-subtitle">
              From flight tickets and visa assistance to luxury cruises and resort stays — everything handled under one roof.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {data.services.map((service) => (
            <article
              key={service.id}
              className="service-card"
              onClick={() => setSelectedService(service)}
            >
              <div className="service-card-top">
                <div className="service-icon-badge">{service.icon}</div>
                <span className="tour-cat-tag">{service.tag}</span>
              </div>

              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>

              <div className="tour-highlights-row">
                {service.highlights.map((item, idx) => (
                  <span key={idx} className="highlight-chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="tour-card-footer">
                <span className="explore-btn-text">
                  Inquire Now <ArrowRightIcon size={15} />
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Instant WhatsApp
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div
            className="modal-panel"
            style={{ maxWidth: '520px', padding: '28px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedService(null)}
              aria-label="Close service inquiry"
            >
              <CloseIcon size={18} />
            </button>

            <span className="section-eyebrow">{selectedService.tag}</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                marginBottom: '6px',
              }}
            >
              {selectedService.icon} {selectedService.title}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              {selectedService.description}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label htmlFor="svc-name">Full Name *</label>
                <input
                  id="svc-name"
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
                  <label htmlFor="svc-mobile">Mobile Number *</label>
                  <input
                    id="svc-mobile"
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
                  <label htmlFor="svc-date">Travel Date</label>
                  <input
                    id="svc-date"
                    name="travelDate"
                    type="date"
                    className="field-input"
                    value={formData.travelDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="svc-notes">Requirements / Destination</label>
                <textarea
                  id="svc-notes"
                  name="notes"
                  rows="3"
                  className="field-textarea"
                  placeholder="Share route, number of travelers, or special requests..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Send Inquiry via WhatsApp 💬
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
