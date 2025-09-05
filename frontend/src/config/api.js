// API Configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://shreyang-portfolio-backend.onrender.com'  // Replace with your actual Render URL
  : 'http://localhost:5000';

export default API_BASE_URL;
