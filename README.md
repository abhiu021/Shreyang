# Shreyang Meghwal - Portfolio Website

A modern, minimal landing page for Shreyang Meghwal - Storyteller & Content Creator, built with the MERN stack.

## 🚀 Features

- **Modern Hero Section** with animated background effects
- **Bold Typography** with gradient text effects
- **Smooth Animations** using Framer Motion
- **Social Media Integration** with hover effects
- **Responsive Design** optimized for all devices
- **Dark Theme** with subtle gradients and glassmorphism effects

## 🛠️ Tech Stack

### Frontend
- React 18
- Framer Motion (for animations)
- React Icons
- Modern CSS with custom properties

### Backend
- Node.js
- Express.js
- MongoDB (ready for integration)
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (optional, for future features)

### Setup Instructions

1. **Clone the repository**
```bash
cd Shreyang
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

## 🏃‍♂️ Running the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will run on http://localhost:5000

### Start the Frontend Development Server
In a new terminal window:
```bash
cd frontend
npm start
```
The frontend will run on http://localhost:3000

## 🎨 Hero Section Components

The Hero section includes:
- **Title**: "Shreyang Meghwal"
- **Role**: "Storyteller & Content Creator"
- **Tagline**: "I turn life into stories."
- **Subheadline**: Compelling narrative description
- **Bio**: Brief introduction about storytelling approach
- **CTA Buttons**: 
  - "Watch My Work" - Primary action button
  - "Let's Collaborate" - Secondary action button
- **Social Icons**: Instagram, YouTube, LinkedIn, Twitter
- **Animated Background**: Floating gradient shapes
- **Scroll Indicator**: Mouse animation

## 🎯 Design Features

- **Glassmorphism Effects**: Subtle blur and transparency
- **Gradient Animations**: Smooth color transitions
- **Hover States**: Interactive elements with smooth transitions
- **Typography**: Inter font with varying weights for hierarchy
- **Color Scheme**: Dark theme with purple/blue gradient accents

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px

## 🔧 Customization

### Update Social Links
Edit the social links in `frontend/src/components/Hero/Hero.js`:
```javascript
const socialLinks = [
  { icon: FaInstagram, url: 'YOUR_INSTAGRAM_URL', label: 'Instagram' },
  { icon: FaYoutube, url: 'YOUR_YOUTUBE_URL', label: 'YouTube' },
  // ... more links
];
```

### Modify Colors
Update the CSS variables in `frontend/src/index.css` and `Hero.css` to change the color scheme.

### Add MongoDB Connection
Uncomment and configure the MongoDB connection in `backend/server.js` if you want to add database functionality.

## 📝 API Endpoints

- `GET /` - API welcome message
- `POST /api/contact` - Contact form submission (ready for email integration)

## 🚀 Deployment

### Frontend Build
```bash
cd frontend
npm run build
```
This creates an optimized production build in the `frontend/build` folder.

### Backend Production
Set environment variables in `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## 📄 License

This project is open source and available for personal use.

## 👤 Author

**Shreyang Meghwal**
- Storyteller & Content Creator
- "I turn life into stories."

---

Built with ❤️ using React and Node.js
