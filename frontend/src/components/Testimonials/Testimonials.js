import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const testimonials = [
    {
      id: 1,
      quote: "Shreyang has an incredible ability to capture the essence of a story and transform it into something truly magical. His storytelling approach is both authentic and compelling.",
      name: "Priya Sharma",
      role: "Brand Director, StoryCorp",
      avatar: "PS"
    },
    {
      id: 2,
      quote: "Working with Shreyang was a game-changer for our brand. His content creation skills and storytelling expertise helped us connect with our audience on a deeper level.",
      name: "Arjun Patel",
      role: "Founder, Urban Collective",
      avatar: "AP"
    },
    {
      id: 3,
      quote: "Shreyang's collaborative spirit and creative vision brought our project to life in ways we never imagined. His attention to detail and storytelling prowess is unmatched.",
      name: "Kavya Reddy",
      role: "Creative Producer, Digital Dreams",
      avatar: "KR"
    }
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        {/* Section Header */}
        <motion.div 
          className="section-header"
          {...fadeInUp}
        >
          <h2 className="section-title">Nice Words</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            What people say about working with me
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          className="testimonials-grid"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Quote Marks */}
              <div className="quote-marks">
                <FaQuoteLeft className="quote-left" />
                <FaQuoteRight className="quote-right" />
              </div>

              {/* Testimonial Content */}
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {testimonial.quote}
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="testimonial-author">
                <div className="author-avatar">
                  <span>{testimonial.avatar}</span>
                </div>
                <div className="author-details">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>

              {/* Card Decoration */}
              <div className="card-decoration">
                <div className="decoration-line"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Accent */}
        <motion.div 
          className="testimonials-accent"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="accent-icon">
            <FaQuoteLeft />
          </div>
          <p className="accent-text">Every story deserves to be told beautifully</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
