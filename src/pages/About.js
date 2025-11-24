import React from 'react';
import './About.css';

import teamImage from '../assets/images/team.jpg';
import restaurantImage from '../assets/images/restaurant3.jpg';
import deliveryImage from '../assets/images/delivery.jpg';
import cookingImage from '../assets/images/cooking.jpg';

// About page images
const aboutImages = {
  // Assigning the imported variables directly to the keys
  team: teamImage, 
  restaurant: restaurantImage,
  delivery: deliveryImage,
  cooking: cookingImage 
};

const teamMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Passionate about connecting people with great food."
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Ensuring smooth delivery operations across the city."
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Spreading the word about amazing food experiences."
  },
  {
    id: 4,
    name: "David Kim",
    role: "Technology Lead",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Building the platform that makes it all possible."
  }
];

const values = [
  {
    icon: "🚀",
    title: "Fast Delivery",
    description: "Get your food delivered in 30 minutes or less, guaranteed."
  },
  {
    icon: "🍕",
    title: "Quality Food",
    description: "Only the best restaurants and freshest ingredients."
  },
  {
    icon: "💝",
    title: "Customer First",
    description: "Your satisfaction is our top priority."
  },
  {
    icon: "🌱",
    title: "Sustainable",
    description: "Eco-friendly packaging and responsible practices."
  }
];

function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1>About FoodExpress</h1>
            <p className="hero-subtitle">Delivering happiness one meal at a time since 2024</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                FoodExpress was born from a simple idea: everyone deserves quick access 
                to delicious, quality food from their favorite local restaurants. 
              </p>
              <p>
                What started as a small delivery service in 2024 has grown into a platform 
                connecting food lovers with the best culinary experiences in their neighborhood. 
                We believe that great food brings people together, and we're committed 
                to making that experience as seamless and enjoyable as possible.
              </p>
              <p>
                Today, we partner with over 50 local restaurants and have served more than 
                10,000 happy customers across multiple cities.
              </p>
            </div>
            <div className="story-image">
              <img src={aboutImages.restaurant} alt="Our Restaurant Partners" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To revolutionize food delivery by providing fast, reliable service 
                while supporting local restaurants and delighting customers with 
                exceptional culinary experiences.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                To become the most trusted food delivery platform, known for 
                quality, speed, and customer satisfaction in every community we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat">
              <h3>50+</h3>
              <p>Restaurant Partners</p>
            </div>
            <div className="stat">
              <h3>10,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Cities Served</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Passionate individuals dedicated to delivering exceptional food experiences
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience FoodExpress?</h2>
            <p>Join thousands of satisfied customers and discover amazing food in your area.</p>
            <button className="cta-button">Order Now</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;