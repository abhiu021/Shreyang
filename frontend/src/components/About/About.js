import React from 'react';
import { motion } from 'framer-motion';
import { FaVideo, FaPenFancy, FaHandshake, FaQuoteLeft } from 'react-icons/fa';
import './About.css';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay: 0.2 }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay: 0.4 }
  };

  const highlights = [
    {
      icon: FaVideo,
      title: "Short-form Videos",
      description: "Creating compelling visual narratives that capture life's most beautiful moments in bite-sized stories."
    },
    {
      icon: FaPenFancy,
      title: "Story Writing",
      description: "Crafting authentic narratives that resonate with hearts and inspire minds through the power of words."
    },
    {
      icon: FaHandshake,
      title: "Collaborations",
      description: "Partnering with brands and creators to bring unique stories to life through creative storytelling."
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Section Header */}
        <motion.div 
          className="section-header"
          {...fadeInUp}
        >
          <h2 className="section-title">About Me</h2>
          <div className="section-divider"></div>
        </motion.div>

        <div className="about-content">
          {/* Photo and Main Content */}
          <div className="about-main">
            {/* Photo */}
            <motion.div 
              className="about-photo-container"
              {...fadeInLeft}
            >
              <div className="about-photo">
                <div className="photo-placeholder">
                  <span className="photo-text">Shreyang Meghwal</span>
                  <span className="photo-subtext">Storyteller & Content Creator</span>
                </div>
                <div className="photo-overlay"></div>
              </div>
              <div className="photo-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-dot"></div>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div 
              className="about-bio"
              {...fadeInRight}
            >
              <h3 className="bio-title">The Story Behind the Stories</h3>
              
              <div className="bio-text">
                <p>
                  I believe that every moment holds a story waiting to be told. From the quiet whispers of dawn to the 
                  bustling energy of city streets, I find myself constantly inspired by the raw, unfiltered beauty of 
                  everyday life.
                </p>
                
                <p>
                  My journey as a storyteller began with a simple realization: the most powerful narratives aren't 
                  found in grand epics, but in the small, intimate moments that make us human. Whether it's the 
                  way sunlight dances through a window, the laughter shared between friends, or the quiet courage 
                  of someone pursuing their dreams—these are the stories that truly matter.
                </p>

                <p>
                  Through my lens and words, I transform these moments into visual and written poetry, creating 
                  content that doesn't just entertain, but connects, inspires, and reminds us of the magic that 
                  exists in our ordinary days.
                </p>
              </div>

              {/* Pull Quote */}
              <motion.div 
                className="pull-quote"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <FaQuoteLeft className="quote-icon" />
                <blockquote>
                  "Everyday life is the best script."
                </blockquote>
                <cite>— Shreyang Meghwal</cite>
              </motion.div>
            </motion.div>
          </div>

          {/* Highlights */}
          <motion.div 
            className="about-highlights"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h3 className="highlights-title">What I Do Best</h3>
            <div className="highlights-grid">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="highlight-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="highlight-icon">
                    <highlight.icon />
                  </div>
                  <h4 className="highlight-title">{highlight.title}</h4>
                  <p className="highlight-description">{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
