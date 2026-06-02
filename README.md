# ResumeFlow — Modern Resume Builder

A full-stack resume builder application built with Vanilla JavaScript, Node.js, Express, MongoDB, JWT authentication, password hashing, and PDF resume generation.

## Features

- Secure user registration and login
- JWT authentication with token persistence
- MongoDB persistence for users and resumes
- Fully protected resume CRUD endpoints
- Multi-step resume builder with autosave
- Resume preview and PDF download
- ATS score simulator and resume suggestions
- Glassmorphism UI with dark mode
- Forgot password demo flow
- Profile photo upload
- Resume analytics dashboard

## Folder structure

- `client/` — frontend assets
- `server/`
  - `config/` — database configuration
  - `controllers/` — request handlers
  - `models/` — MongoDB schemas
  - `middleware/` — auth and validation middleware
  - `routes/` — API endpoints
  - `utils/` — helper functions

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start MongoDB locally or configure a cloud URI.
4. Run the app:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5000`

## Environment variables

Create a `.env` file with:

```env
MONGO_URI=mongodb://127.0.0.1:27017/resume-builder
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

## Deployment

### Render

1. Connect your repository.
2. Set `Build Command` to `npm install`.
3. Set `Start Command` to `npm start`.
4. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`

### Vercel

1. Connect your repository.
2. In Project Settings, add environment variables.
3. Set `Build Command` to `npm install`.
4. Set `Start Command` to `npm start`.

## API Endpoints

### Authentication
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Log in and receive a JWT
- `GET /api/auth/verify` — Validate current JWT
- `POST /api/auth/forgot-password` — Request a password reset token
- `POST /api/auth/reset-password` — Reset password with token
- `PUT /api/auth/profile` — Update user profile image

### Resume Management
- `POST /api/resume/create` — Create a new resume
- `GET /api/resume/list` — Fetch all resumes for the user
- `GET /api/resume/:id` — Fetch a single resume
- `PUT /api/resume/:id` — Update resume data
- `DELETE /api/resume/:id` — Delete a resume
- `GET /api/resume/:id/download` — Generate and download PDF

## Notes

- The client is served from `client/index.html`.
- Token is stored in `localStorage`.
- Resume views and downloads are protected by JWT.
- Password reset is implemented as a demo token flow.

---

## 📊 Resume Data Structure

### Personal Information
- Full Name, Email, Phone
- Location, LinkedIn, Portfolio
- Professional Summary

### Education
- Institution, Degree, Field of Study
- Start/End Dates, GPA
- Description

### Work Experience
- Company, Position
- Start/End Dates (Current Position option)
- Job Description, Achievements

### Skills
- Skill Category (Languages, Frameworks, Tools, etc.)
- Individual Skills

### Projects
- Project Name, Description
- Technologies Used
- Project Link, Start/End Dates

### Certifications
- Certification Name, Issuer
- Issue/Expiration Dates
- Credential ID and URL

---

## 💡 Usage Tips

### Creating a Resume
1. Register or login to your account
2. Click "New Resume" in the sidebar
3. Fill in your information step by step
4. Use "Next" button to progress through steps
5. Click "Save Resume" when complete

### Optimizing for ATS
1. Open your resume
2. Click "Check ATS Score"
3. Paste the job description
4. Click "Analyze Resume"
5. Review suggestions and missing keywords
6. Update your resume with recommended changes
7. Re-analyze to see improved score

### Exporting Resume
1. View your resume in editor
2. Click "Preview" to see formatted version
3. Select desired template
4. Click "Download PDF" to save
5. Choose location and save

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify database credentials

### CORS Errors
- Ensure frontend and backend URLs match in CORS settings
- Check .env CORS_ORIGIN value
- Clear browser cache and reload

### JWT Token Issues
- Clear localStorage and login again
- Check token expiration (set to 7 days)
- Verify JWT_SECRET in .env

### PDF Download Issues
- Check file permissions in public folder
- Ensure pdfkit is installed: `npm install pdfkit`
- Verify disk space available

---

## 🔄 Future Enhancements

- [ ] Email verification for registration
- [ ] Password reset functionality
- [ ] Social media login (Google, GitHub)
- [ ] AI-powered content suggestions
- [ ] Resume sharing with public link
- [ ] Analytics dashboard
- [ ] Resume templates marketplace
- [ ] Collaboration features
- [ ] Mobile app
- [ ] Resume scoring history
- [ ] Job matching algorithm
- [ ] LinkedIn integration

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📞 Support

For issues and questions, please create an issue in the repository or contact support.

---

**Made with ❤️ to help you build better resumes!**
