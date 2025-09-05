import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, 
  FaInstagram, 
  FaPaperPlane, 
  FaUser, 
  FaComments,
  FaHeart,
  FaRocket
} from 'react-icons/fa';
import API_BASE_URL from '../../config/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ name: '', email: '', message: '' });
        alert('Thank you! Your message has been sent to Shreyang.');
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Sorry, there was an error sending your message. Please try again or contact me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    {
      id: 1,
      icon: FaEnvelope,
      title: "Email",
      link: "mailto:shreyang@example.com",
      description: "Drop me a line directly",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      id: 2,
      icon: FaInstagram,
      title: "Instagram",
      link: "https://instagram.com/shreyangmeghwal",
      description: "Follow my creative journey",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Section Header */}
        <motion.div 
          className="section-header"
          {...fadeInUp}
        >
          <h2 className="section-title">Let's Build Something</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Ready to turn your ideas into stories? Let's create something amazing together.
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="form-header">
              <div className="form-icon">
                <FaPaperPlane />
              </div>
              <h3 className="form-title">Send me a message</h3>
              <p className="form-subtitle">
                Tell me about your project, idea, or just say hello!
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your email"
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FaComments className="input-icon" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project..."
                    required
                    rows="5"
                    className="form-textarea"
                  ></textarea>
                </div>
              </div>

              <motion.button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <span className="loading-text">Sending...</span>
                ) : (
                  <>
                    <span>Send to Shreyang</span>
                    <FaPaperPlane className="button-icon" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Alternative Contact Methods */}
          <motion.div 
            className="contact-alternatives"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="alternatives-header">
              <h3 className="alternatives-title">Or reach out directly</h3>
              <p className="alternatives-subtitle">
                Prefer a different way to connect? No problem!
              </p>
            </div>

            <div className="contact-links">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div 
                    className="link-icon"
                    style={{ background: link.color }}
                  >
                    <link.icon />
                  </div>
                  <div className="link-content">
                    <h4 className="link-title">{link.title}</h4>
                    <p className="link-description">{link.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Decorative Elements */}
            <div className="contact-decoration">
              <div className="floating-element element-1">
                <FaHeart />
              </div>
              <div className="floating-element element-2">
                <FaRocket />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Accent */}
        <motion.div 
          className="contact-accent"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="accent-content">
            <FaHeart className="accent-icon" />
            <p className="accent-text">
              Every great story starts with a conversation
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
