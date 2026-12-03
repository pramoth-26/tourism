import React, { useState } from 'react';

function Contact({ data }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const [copiedKey, setCopiedKey] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopy = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `*New Tour Inquiry*%0A%0A*Name:* ${formData.name}%0A*Mobile:* ${formData.mobile}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}`;
    window.open(
      `https://wa.me/918015223596?text=${whatsappMessage}`,
      '_blank'
    );
    setFormData({ name: '', mobile: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">24/7 Concierge</span>
            <h2 className="section-title">{data.contact.title}</h2>
            <p className="section-subtitle">{data.contact.subtitle}</p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-cards-stack">
            <div className="contact-info-card">
              <div>
                <h4>Email</h4>
                <p>{data.contact.email}</p>
              </div>
              <button
                type="button"
                className="copy-chip-btn"
                onClick={() => handleCopy('email', data.contact.email)}
              >
                {copiedKey === 'email' ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            <div className="contact-info-card">
              <div>
                <h4>Phone & WhatsApp</h4>
                <p>{data.contact.phone}</p>
              </div>
              <button
                type="button"
                className="copy-chip-btn"
                onClick={() => handleCopy('phone', data.contact.phone)}
              >
                {copiedKey === 'phone' ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            <div className="contact-info-card">
              <div>
                <h4>Office Address</h4>
                <p>{data.contact.address}</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div>
                <h4>Business Hours</h4>
                <p>{data.contact.hours.weekday}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginTop: '4px' }}>
                  {data.contact.hours.weekend}
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Send a Direct Inquiry</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="c-name">Your Name</label>
                  <input
                    id="c-name"
                    type="text"
                    name="name"
                    placeholder="Full name"
                    className="field-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="c-mobile">Mobile Number</label>
                  <input
                    id="c-mobile"
                    type="tel"
                    name="mobile"
                    placeholder="+91 98765 43210"
                    className="field-input"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  name="subject"
                  placeholder="Pilgrimage dates, car rental, or custom package"
                  className="field-input"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your group size, preferred dates, and places you want to visit..."
                  className="field-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Send via WhatsApp 💬
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
