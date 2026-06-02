# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
```bash
# If MongoDB is installed locally:
mongod

# Or use MongoDB Atlas:
# Update MONGODB_URI in .env with your connection string
```

### Step 3: Start the Server
```bash
npm run dev
```

### Step 4: Open in Browser
Navigate to: `http://localhost:5000`

---

## First Time User Walkthrough

### 1. Register Account
- Click "Register"
- Enter your name, email, and password
- Click "Register" button

### 2. Create Your First Resume
- Click "New Resume" button in the sidebar
- Fill in your personal information
- Click "Next" to continue

### 3. Complete All Sections
- **Step 2**: Add your education background
- **Step 3**: Add work experience
- **Step 4**: List your skills
- **Step 5**: Add your projects (optional)
- **Step 6**: Add certifications (optional)

### 4. Save Your Resume
- After completing all sections, click "Save Resume"
- Your resume is now saved!

### 5. Preview Your Resume
- Click "Preview" button
- Choose your preferred template
- Review how your resume looks

### 6. Check ATS Score
- Click "Check ATS Score"
- Paste a job description
- Click "Analyze Resume"
- Review your score and suggestions

### 7. Download PDF
- Click "Download PDF" to save your resume

---

## Common Tasks

### How to Edit an Existing Resume
1. Click on the resume name in the sidebar
2. Make your changes
3. Click "Save Resume"

### How to Delete a Resume
1. Hover over resume name in sidebar
2. Click the trash icon (🗑️)
3. Confirm deletion

### How to Switch Templates
1. Click "Preview"
2. Select a different template from dropdown
3. Download or go back to edit

### How to Improve ATS Score
1. Open "Check ATS Score" section
2. Paste the job description you're applying for
3. Review the suggestions
4. Add missing keywords to your resume
5. Re-analyze to see improvements

---

## Tips for Best Results

### Resume Content
- Use action verbs (Led, Managed, Developed, Implemented, etc.)
- Include specific metrics and achievements
- Use industry-specific keywords
- Keep descriptions concise but detailed

### ATS Optimization
- Avoid graphics and images
- Use standard formatting
- Include all required sections
- Use clear headings
- Match job description keywords

### Document Export
- Always save before downloading
- PDF preserves formatting best
- Keep file names descriptive
- Store copies in safe location

---

## Troubleshooting Quick Fixes

### Server Won't Start
```bash
# Check if port 5000 is in use
# Try different port in .env:
PORT=3001

# Or kill the process using port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Can't Login
- Clear browser cache
- Ensure MongoDB is running
- Check your email and password

### Resume Won't Save
- Ensure all required fields are filled
- Check browser console for errors
- Try refreshing the page

### PDF Download Issues
- Ensure sufficient disk space
- Check file permissions
- Try a different browser

---

## Environment Configuration

Edit `.env` file to customize:

```env
# Server Port
PORT=5000

# Database (MongoDB)
MONGODB_URI=mongodb://localhost:27017/resume-builder

# JWT Token Secret (change in production!)
JWT_SECRET=your-secret-key-change-this

# Frontend URL (for CORS)
CORS_ORIGIN=http://localhost:5000
```

---

## Production Deployment

### Before Going Live
1. Change JWT_SECRET to a strong random string
2. Use MongoDB Atlas or managed database
3. Set NODE_ENV=production
4. Enable HTTPS
5. Setup proper error logging
6. Configure backup strategy

### Deploy to Heroku
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set MONGODB_URI=your-mongodb-uri

# Deploy
git push heroku main
```

---

## Support & Resources

- **MongoDB Docs**: https://docs.mongodb.com
- **Express.js Docs**: https://expressjs.com
- **MDN Web Docs**: https://developer.mozilla.org

---

**Happy Resume Building! 📄✨**
