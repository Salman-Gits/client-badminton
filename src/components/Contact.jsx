import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-wrapper glass-panel">
          
          <div className="contact-info">
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-subtitle">Ready to join the court? Contact us today to book your slot or inquire about coaching.</p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Call Us</h4>
                  <p>B.Sivakumar - 9840777003</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Veleaswaran Nagar Main road, Mangadu, Chennai - 600122</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/919840777003" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-whatsapp"
            >
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
          </div>
          
          <div className="contact-visual">
            <img 
              src="https://kg-website-three.vercel.app/static/media/logofull.2b729ad81948d2d4e34e.jpeg" 
              alt="KG Shuttle Court Logo" 
              className="contact-logo"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
