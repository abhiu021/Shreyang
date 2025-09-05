import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import './Portfolio.css';

const Portfolio = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const portfolioItems = [
    {
      id: 1,
      title: "Creative Process",
      description: "A glimpse into the artistic journey and creative workflow that brings stories to life.",
      youtubeId: "I8ncEemjqEo",
      tags: ["Creative Process", "Behind the Scenes", "Artistic"],
      views: "2.4K",
      duration: "0:30",
      link: "https://youtube.com/shorts/I8ncEemjqEo?si=gd1filUonzF4mBsC"
    },
    {
      id: 2,
      title: "Urban Narratives",
      description: "Capturing the essence of city life through compelling visual storytelling and authentic moments.",
      youtubeId: "XIwdgDgwptQ",
      tags: ["Urban", "Storytelling", "City Life"],
      views: "1.8K",
      duration: "0:30",
      link: "https://youtube.com/shorts/XIwdgDgwptQ?si=RLFFCMR_5zMKy0ci"
    },
    {
      id: 3,
      title: "Life Moments",
      description: "Intimate glimpses into everyday experiences that make life beautiful and meaningful.",
      youtubeId: "rof2uL-PWzQ",
      tags: ["Lifestyle", "Intimate", "Human Stories"],
      views: "3.1K",
      duration: "0:30",
      link: "https://youtube.com/shorts/rof2uL-PWzQ?si=_lEvQfYuvcNhjGN5"
    },
    {
      id: 4,
      title: "Storytelling Journey",
      description: "A deeper dive into the art of visual storytelling and narrative creation.",
      youtubeId: "pjBkjM1PziU",
      tags: ["Storytelling", "Narrative", "Visual Art"],
      views: "5.2K",
      duration: "4:20",
      link: "https://youtu.be/pjBkjM1PziU?si=6HcWbkdrZKPyk4bg"
    },
    {
      id: 5,
      title: "Creative Vision",
      description: "Exploring unique perspectives and creative approaches to visual content creation.",
      youtubeId: "i0c1S4RK2t0",
      tags: ["Creative Vision", "Perspective", "Innovation"],
      views: "1.5K",
      duration: "0:30",
      link: "https://youtube.com/shorts/i0c1S4RK2t0?si=kSDXre3wh2VNdVBv"
    },
    {
      id: 6,
      title: "Artistic Expression",
      description: "Showcasing the power of visual storytelling through artistic and creative expression.",
      youtubeId: "TEYVpcFDCuE",
      tags: ["Artistic", "Expression", "Visual Poetry"],
      views: "2.9K",
      duration: "0:30",
      link: "https://youtube.com/shorts/TEYVpcFDCuE?si=yJoLLU0UCYJUSWP7"
    }
  ];

  const getThumbnailGradient = (id) => {
    const gradients = [
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
    ];
    return gradients[(id - 1) % gradients.length];
  };

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">
        {/* Section Header */}
        <motion.div 
          className="section-header"
          {...fadeInUp}
        >
          <h2 className="section-title">My Work</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            A collection of stories that capture life's most beautiful moments
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div 
          className="portfolio-grid"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="portfolio-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Thumbnail */}
              <div className="portfolio-thumbnail">
                <div className="thumbnail-image">
                  <img 
                    src={`https://img.youtube.com/vi/${item.youtubeId}/maxresdefault.jpg`}
                    alt={item.title}
                    className="youtube-thumbnail"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="thumbnail-fallback"
                    style={{ background: getThumbnailGradient(item.id) }}
                  >
                    <span className="fallback-text">{item.title}</span>
                  </div>
                  <div className="thumbnail-overlay">
                    <div className="play-button">
                      <FaPlay />
                    </div>
                    <div className="video-stats">
                      <span className="views">{item.views} views</span>
                      <span className="duration">{item.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="portfolio-content">
                <h3 className="portfolio-title">{item.title}</h3>
                <p className="portfolio-description">{item.description}</p>
                
                {/* Tags */}
                <div className="portfolio-tags">
                  {item.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="portfolio-actions">
                  <a 
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn watch-btn"
                  >
                    <FaEye />
                    <span>Watch</span>
                  </a>
                  <a 
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn link-btn"
                  >
                    <FaExternalLinkAlt />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="portfolio-footer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button className="view-all-btn">
            <span>View All Stories</span>
            <FaExternalLinkAlt />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
