# 🚀 Deployment Guide - Shreyang Portfolio

## Overview
This guide will help you deploy your MERN stack portfolio website using:
- **Frontend (React)**: Vercel
- **Backend (Node.js)**: Render

## 📋 Prerequisites
- GitHub account
- Vercel account (free)
- Render account (free)

## 🔧 Step 1: Prepare Your Repository

### 1.1 Push to GitHub
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - Portfolio website ready for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shreyang-portfolio.git
git push -u origin main
```

## 🖥️ Step 2: Deploy Backend to Render

### 2.1 Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with your GitHub account
3. Connect your GitHub repository

### 2.2 Deploy Backend Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: `shreyang-portfolio-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 2.3 Environment Variables
Add these environment variables in Render dashboard:
```
NODE_ENV=production
PORT=10000
```

### 2.4 Get Backend URL
After deployment, you'll get a URL like:
`https://shreyang-portfolio-backend.onrender.com`

## 🌐 Step 3: Deploy Frontend to Vercel

### 3.1 Update API Configuration
1. Open `frontend/src/config/api.js`
2. Replace the placeholder URL with your actual Render backend URL:
```javascript
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://YOUR_ACTUAL_RENDER_URL.onrender.com'
  : 'http://localhost:5000';
```

### 3.2 Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Click "New Project"
4. Import your GitHub repository
5. Configure the project:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### 3.3 Environment Variables (Optional)
Add these in Vercel dashboard if needed:
```
REACT_APP_API_URL=https://YOUR_RENDER_URL.onrender.com
```

## 🔄 Step 4: Update CORS Settings

### 4.1 Update Backend CORS
1. Go to your Render backend service
2. Update the CORS settings in `backend/server.js`:
```javascript
app.use(cors({
  origin: [
    'https://YOUR_VERCEL_URL.vercel.app',
    'https://www.YOUR_VERCEL_URL.vercel.app'
  ],
  credentials: true
}));
```

### 4.2 Redeploy Backend
After updating CORS, redeploy your backend service.

## ✅ Step 5: Test Your Deployment

### 5.1 Test Backend
Visit your Render URL: `https://your-backend.onrender.com`
You should see: `{"message":"Shreyang Meghwal Portfolio API"}`

### 5.2 Test Frontend
Visit your Vercel URL and test:
- All sections load properly
- Contact form works
- YouTube videos load
- Responsive design works

## 🎯 Step 6: Custom Domain (Optional)

### 6.1 Vercel Custom Domain
1. Go to your Vercel project dashboard
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### 6.2 Update CORS for Custom Domain
Update your backend CORS to include your custom domain.

## 📊 Monitoring & Maintenance

### Performance Monitoring
- **Vercel**: Built-in analytics and performance monitoring
- **Render**: Service logs and uptime monitoring

### Updates
1. Make changes to your code
2. Push to GitHub
3. Both Vercel and Render will auto-deploy

## 🆘 Troubleshooting

### Common Issues

#### Backend Not Starting
- Check Render logs for errors
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

#### CORS Errors
- Update CORS origins in backend
- Ensure frontend URL is correct
- Redeploy backend after changes

#### Frontend Build Fails
- Check Vercel build logs
- Ensure all dependencies are installed
- Verify build command is correct

#### Contact Form Not Working
- Check network tab in browser dev tools
- Verify backend URL in frontend config
- Check backend logs for errors

## 💰 Cost Breakdown
- **Vercel**: Free tier (perfect for portfolio sites)
- **Render**: Free tier (with some limitations)
- **Total Cost**: $0/month

## 🔗 Useful Links
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

## 🎉 Congratulations!
Your portfolio website is now live and accessible worldwide!

**Next Steps:**
1. Share your portfolio URL
2. Add Google Analytics (optional)
3. Set up email notifications for contact form
4. Consider adding a blog section
5. Optimize for SEO
