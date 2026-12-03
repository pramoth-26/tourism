import React from 'react';
import logoImg from '../assets/places/logo.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '14px' }}>
              <img src={logoImg} alt="Arasi Air Travels" className="brand-logo" />
              <div className="brand-text">
                <span className="brand-name" style={{ color: 'var(--text-primary)' }}>
                  Arasi Air Travels
                </span>
                <span className="brand-tag">Ramanathapuram & Rameswaram</span>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '380px' }}>
              Arasi Air Travels (Uchippuli, Ramanathapuram) — trusted Rameswaram tourism, Pamban Bridge &amp; temple tours, flight tickets, visa &amp; passport, travel insurance, cruises, and hotel bookings.
            </p>
          </div>

          <div className="footer-links">
            <strong style={{ marginBottom: '6px' }}>Explore</strong>
            <a href="#home">Home</a>
            <a href="#tours">All Destinations</a>
            <a href="#services">Travel Services</a>
            <a href="#gallery">Travel Gallery</a>
            <a href="#packages">Tour Packages</a>
          </div>

          <div className="footer-links">
            <strong style={{ marginBottom: '6px' }}>Company</strong>
            <a href="#maps">District Map</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact & Booking</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Arasi Air Travels & Tourism. All rights reserved.</span>
          <a href="#home" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
