import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaInstagram, 
  FaYoutube, 
  FaLinkedin, 
  FaTwitter,
  FaArrowRight,
  FaPlay
} from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, delay: 0.2 }
  };

  const socialLinks = [
    { icon: FaInstagram, url: '#', label: 'Instagram' },
    { icon: FaYoutube, url: '#', label: 'YouTube' },
    { icon: FaLinkedin, url: '#', label: 'LinkedIn' },
    { icon: FaTwitter, url: '#', label: 'Twitter' }
  ];

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="gradient-overlay"></div>
        <div className="animated-bg">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial="initial"
          animate="animate"
        >
          {/* Label */}
          <motion.div 
            className="hero-label"
            {...fadeInUp}
          >
            <span className="label-text">Storyteller & Content Creator</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            className="hero-title"
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Shreyang Meghwal
          </motion.h1>

          {/* Tagline */}
          <motion.div 
            className="hero-tagline"
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="tagline-text">I turn life into stories.</span>
          </motion.div>

          {/* Subheadline */}
          <motion.p 
            className="hero-subheadline"
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Crafting compelling narratives that resonate with hearts and minds
          </motion.p>

          {/* Bio Line */}
          <motion.p 
            className="hero-bio"
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            From everyday moments to extraordinary adventures, I capture the essence of human experiences 
            through powerful storytelling across digital platforms.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="hero-buttons"
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button className="btn btn-primary">
              <FaPlay className="btn-icon" />
              <span>Watch My Work</span>
            </button>
            <button className="btn btn-secondary">
              <span>Let's Collaborate</span>
              <FaArrowRight className="btn-icon-right" />
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            className="hero-social"
            {...fadeInLeft}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="social-label">Connect with me</span>
            <div className="social-icons">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="social-icon"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span className="scroll-text">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
