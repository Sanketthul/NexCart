import React from "react";
import "./OurStoryPage.css";

const OurStoryPage = () => {
  return (
    <div className="about-wrapper">
      {/* Editorial Header */}
      <section className="about-hero">
        <div className="nex-container">
          <span className="about-subtitle">SINCE 2026</span>
          <h1 className="about-title">
            Crafting Comfort <br />
            <span>Through Design.</span>
          </h1>
        </div>
      </section>

      {/* Story Section - Split Layout */}
      <section className="story-section nex-container">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800"
            alt="Craftsmanship"
          />
          <div className="experience-badge">
            <strong>10+</strong>
            <span>Years of Design</span>
          </div>
        </div>

        <div className="story-content">
          <h2>Our Philosophy</h2>
          <p>
            NexCart was born out of a simple realization: the spaces we inhabit
            shape the lives we lead. We believe that furniture shouldn't just
            fill a room—it should provide a canvas for your daily rituals.
          </p>
          <p>
            From the hand-finished grain of our walnut tables to the ethically
            sourced velvet of our accent chairs, every piece in our collection
            is selected for its ability to stand the test of time, both in
            durability and style.
          </p>
          <div className="founder-sign">
            <p>Sanket Thul & Raj Thakur</p>
            <span>Founder of NexCart</span>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="values-section">
        <div className="nex-container">
          <div className="values-grid">
            <div className="value-item">
              <h3>Ethically Sourced</h3>
              <p>
                We partner with local artisans who prioritize sustainable
                materials and fair labor practices.
              </p>
            </div>
            <div className="value-item">
              <h3>Modern Aesthetics</h3>
              <p>
                Our designs are rooted in minimalism, focusing on clean lines
                and functional beauty.
              </p>
            </div>
            <div className="value-item">
              <h3>Global Quality</h3>
              <p>
                Every product undergoes a rigorous quality check to ensure it
                meets international standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStoryPage;
