import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaVideo, 
  FaPenFancy, 
  FaHandshake, 
  FaArrowRight,
  FaLightbulb,
  FaUsers,
  FaRocket,
  FaHeart,
  FaStar,
  FaGlobe
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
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

  const services = [
    {
      id: 1,
      icon: FaVideo,
      title: "Content Creation",
      promise: "Transform your vision into compelling visual stories that resonate with your audience.",
      bullets: [
        "Cinematic short-form videos that capture attention",
        "Authentic storytelling that builds genuine connections",
        "Platform-optimized content for maximum engagement"
      ],
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      id: 2,
      icon: FaPenFancy,
      title: "Story & Script Writing",
      promise: "Craft narratives that move hearts and inspire action through powerful storytelling.",
      bullets: [
        "Emotionally-driven scripts that tell your story",
        "Brand voice development and messaging strategy",
        "Creative concepts that stand out in crowded spaces"
      ],
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      id: 3,
      icon: FaHandshake,
      title: "Collaborations",
      promise: "Partner with brands and creators to bring unique stories to life through creative collaboration.",
      bullets: [
        "Strategic brand partnerships and sponsored content",
        "Cross-platform collaborations with fellow creators",
        "Custom storytelling solutions for your brand"
      ],
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        {/* Section Header */}
        <motion.div 
          className="section-header"
          {...fadeInUp}
        >
          <h2 className="section-title">What I Do</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Turning ideas into stories that connect, inspire, and drive results
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="services-grid"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Card Header */}
              <div className="service-header">
                <div 
                  className="service-icon"
                  style={{ background: service.color }}
                >
                  <service.icon />
                </div>
                <h3 className="service-title">{service.title}</h3>
              </div>

              {/* Service Promise */}
              <div className="service-promise">
                <p>{service.promise}</p>
              </div>

              {/* Supporting Bullets */}
              <div className="service-bullets">
                {service.bullets.map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="bullet-item">
                    <div className="bullet-icon">
                      <FaStar />
                    </div>
                    <span className="bullet-text">{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Card Decoration */}
              <div className="card-decoration">
                <div 
                  className="decoration-line"
                  style={{ background: service.color }}
                ></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="services-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="cta-content">
            <div className="cta-icon">
              <FaLightbulb />
            </div>
            <h3 className="cta-title">Ready to Create Something Amazing?</h3>
            <p className="cta-description">
              Let's turn your ideas into stories that inspire and connect with your audience
            </p>
            <button className="cta-button">
              <span>Pitch me your idea</span>
              <FaArrowRight className="arrow-icon" />
              <span className="cta-highlight">Let's Collaborate</span>
            </button>
          </div>
          
          {/* CTA Background Elements */}
          <div className="cta-background">
            <div className="floating-icon icon-1">
              <FaUsers />
            </div>
            <div className="floating-icon icon-2">
              <FaRocket />
            </div>
            <div className="floating-icon icon-3">
              <FaHeart />
            </div>
            <div className="floating-icon icon-4">
              <FaGlobe />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
