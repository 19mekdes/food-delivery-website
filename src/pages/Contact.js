import React, { useState } from 'react';
import './Contact.css';

const contactImages = {
  contact: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  support: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
};

const faqs = [
  {
    question: "How long does delivery take?",
    answer: "Delivery typically takes 25-45 minutes depending on your location and restaurant preparation time."
  },
  {
    question: "What areas do you deliver to?",
    answer: "We currently deliver to 15+ cities and continuously expanding our coverage area."
  },
  {
    question: "Can I schedule an order for later?",
    answer: "Yes! You can schedule orders up to 24 hours in advance during checkout."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept credit/debit cards, PayPal, and various mobile payment options."
  }
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [activeFAQ, setActiveFAQ] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          </div>
        </div>
      </section>

      {/* Contact Main Section */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <p className="form-description">
                Have questions or feedback? Fill out the form below and our team will get back to you shortly.
              </p>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us how we can help you..."
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-section">
              <div className="contact-info-card">
                <h3>Get in Touch</h3>
                <p>We're here to help and answer any questions you might have.</p>
                
                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="method-icon">📧</div>
                    <div className="method-info">
                      <h4>Email Us</h4>
                      <p>Mekdi@foodexpress.com</p>
                      <span>We'll reply within 24 hours</span>
                    </div>
                  </div>
                  
                  <div className="contact-method">
                    <div className="method-icon">📞</div>
                    <div className="method-info">
                      <h4>Call Us</h4>
                      <p>+251 980 536 095</p>
                      <span>Mon-Sun, 8:00 AM - 11:00 PM</span>
                    </div>
                  </div>
                  
                  <div className="contact-method">
                    <div className="method-icon">📍</div>
                    <div className="method-info">
                      <h4>Visit Us</h4>
                      <p>123 Food Street</p>
                      <p>Bahir Dar, NY 10001</p>
                      <span>Come say hello at our office</span>
                    </div>
                  </div>
                  
                  <div className="contact-method">
                    <div className="method-icon">💬</div>
                    <div className="method-info">
                      <h4>Live Chat</h4>
                      <p>Available 24/7</p>
                      <span>Get instant help from our team</span>
                    </div>
                  </div>
                </div>
                
                <div className="social-contact">
                  <h4>Follow Us</h4>
                  <div className="social-links">
                    <span>Facebook</span>
                    <span>Instagram</span>
                    <span>Twitter</span>
                    <span>LinkedIn</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Quick answers to common questions</p>
          
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3>{faq.question}</h3>
                  <span className="faq-toggle">
                    {activeFAQ === index ? '−' : '+'}
                  </span>
                </div>
                {activeFAQ === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Banner */}
      <section className="support-banner">
        <div className="container">
          <div className="support-content">
            <div className="support-text">
              <h2>Need Immediate Help?</h2>
              <p>Our customer support team is available 24/7 to assist you with any issues or questions.</p>
              <div className="support-buttons">
                <button className="support-btn primary">Live Chat Now</button>
                <button className="support-btn secondary">Call Support</button>
              </div>
            </div>
            <div className="support-image">
              <img src={contactImages.support} alt="Customer Support" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;