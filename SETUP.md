# Installation & Setup Instructions

## Prerequisites Required
- **Node.js** (v14+) - Download from https://nodejs.org
- **npm** (Comes with Node.js)

---

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd "c:\Users\aradh\OneDrive\Documents\resume analyzer"
```

### Step 2: Install All Dependencies
```bash
npm install
```
This will install:
- express
- dotenv
- jsonwebtoken
- bcryptjs
- cors
- multer
- pdfkit
- express-validator
- nodemon (dev)

### Step 3: Configure Local Storage
This app stores data in local JSON files under `data/`.

### Step 4: Configure Environment (.env)

The `.env` file is already created. Verify it contains:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-this-in-production
CORS_ORIGIN=http://localhost:5000
```

### Step 5: Start the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

You should see:
```
Server running on port 5000
MongoDB connected
```

### Step 6: Open Application
1. Open browser
2. Navigate to: `http://localhost:5000`
3. Register a new account
4. Start building resumes!

---

## Project Structure Overview

```
resume-builder/
├── public/                          # Frontend files
│   ├── index.html                  # Main HTML page
│   ├── style.css                   # All styling
│   └── script.js                   # Frontend JavaScript
│
├── models/                          # Database models
│   ├── User.js                     # User schema
│   └── Resume.js                   # Resume schema
│
├── controllers/                     # Business logic
│   ├── authController.js           # Auth operations
│   ├── resumeController.js         # Resume CRUD + PDF
│   └── atsController.js            # ATS scoring
│
├── routes/                          # API routes
│   ├── auth.js                     # /api/auth/*
│   ├── resume.js                   # /api/resume/*
│   └── ats.js                      # /api/ats/*
│
├── middleware/                      # Custom middleware
│   ├── auth.js                     # JWT verification
│   └── validation.js               # Input validation
│
├── utils/                           # Utilities
│   └── atsScoring.js               # ATS algorithm
│
├── server.js                        # Entry point
├── package.json                     # Dependencies
├── .env                            # Configuration
├── .gitignore                      # Git ignore rules
├── README.md                       # Full documentation
├── QUICKSTART.md                   # Quick reference
└── SETUP.md                        # This file
```

---

## Verify Installation

Test that everything is working:

1. **Check Node.js**
   ```bash
   node --version
   ```

2. **Check npm**
   ```bash
   npm --version
   ```

3. **Check MongoDB**
   ```bash
   mongod --version
   ```

4. **Check Dependencies**
   ```bash
   npm list
   ```

5. **Start Server**
   ```bash
   npm run dev
   ```

6. **Test API**
   - Open browser console
   - Run: `fetch('http://localhost:5000/api/auth/verify')`
   - Should show CORS error (expected, means server is running)

---

## Common Issues & Solutions

### Issue: Port 5000 Already in Use
**Solution:**
```bash
# Find what's using port 5000
netstat -ano | findstr :5000

# Change port in .env
PORT=3001

# Restart server
npm run dev
```

### Issue: MongoDB Connection Error
**Solutions:**
1. Ensure MongoDB is running:
   ```bash
   mongod
   ```
2. Check connection string in `.env`
3. Verify MongoDB service is started (Windows: Services app)

### Issue: npm install Fails
**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -r node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Cannot Find Module 'express'
**Solution:**
```bash
# Reinstall specific package
npm install express

# Or reinstall all
npm install
```

### Issue: CORS Errors in Browser
**Solution:**
1. Ensure backend is running on port 5000
2. Check CORS_ORIGIN in `.env` matches frontend URL
3. Clear browser cache and reload

---

## Next Steps After Installation

1. **Read Documentation**
   - Open `README.md` for full features
   - Open `QUICKSTART.md` for quick reference

2. **Test Features**
   - Create account
   - Build a sample resume
   - Try ATS scoring with sample job description
   - Download PDF

3. **Customize**
   - Modify styling in `public/style.css`
   - Adjust JWT_SECRET in `.env`
   - Configure CORS_ORIGIN for production

4. **Deploy**
   - See README.md "Production Deployment" section
   - Recommended: Heroku, Vercel, or AWS

---

## Development Workflow

### During Development
- Use `npm run dev` (auto-reload on file changes)
- Check browser console for errors
- Check terminal for server errors
- Keep MongoDB running

### Before Deployment
- Change JWT_SECRET
- Set NODE_ENV=production
- Update database URL
- Setup HTTPS
- Configure logging

---

## API Testing

Test endpoints using curl or Postman:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Resumes (with token)
curl -X GET http://localhost:5000/api/resume/list \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Database Verification

Verify MongoDB is working:

```bash
# Using MongoDB Compass (GUI)
# Default: mongodb://localhost:27017

# Using mongosh (CLI)
mongosh
show databases
use resume-builder
db.users.find()
```

---

## Performance Tips

1. **Database Indexing**
   - MongoDB automatically indexes _id
   - Consider indexing frequently queried fields

2. **Caching**
   - Browser caches resume previews
   - Consider adding Redis for sessions

3. **File Size**
   - PDFs are generated on-demand
   - Consider caching PDF files

4. **Frontend Optimization**
   - Load resume data on-demand
   - Lazy load images
   - Minimize CSS/JS

---

## Security Checklist

- [ ] Change JWT_SECRET to strong random value
- [ ] Use HTTPS in production
- [ ] Setup MongoDB authentication
- [ ] Enable CORS only for your domain
- [ ] Setup rate limiting
- [ ] Configure firewall rules
- [ ] Regular database backups
- [ ] Monitor error logs
- [ ] Update dependencies regularly

---

## Support Resources

- **Node.js Docs**: https://nodejs.org/docs
- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **JWT**: https://jwt.io
- **MDN**: https://developer.mozilla.org

---

**Installation Complete! 🎉**

Run `npm run dev` and start building amazing resumes!
