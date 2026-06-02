# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require Bearer token in header:
```
Authorization: Bearer {token}
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "userId123",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

**Errors:**
- 400: User already exists
- 500: Server error

---

### Login User
**POST** `/auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "userId123",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

**Errors:**
- 400: Invalid credentials
- 500: Server error

---

### Verify Token
**GET** `/auth/verify`

**Headers:** Requires authentication

**Response (200):**
```json
{
  "valid": true,
  "userId": "userId123"
}
```

**Errors:**
- 401: No token provided
- 401: Invalid token

---

### Logout User
**POST** `/auth/logout`

**Headers:** Requires authentication

**Response (200):**
```json
{
  "message": "Logout successful"
}
```

---

## Resume Endpoints

### Create Resume
**POST** `/resume/create`

**Headers:** Requires authentication

**Request:**
```json
{
  "title": "My Resume",
  "template": "modern"
}
```

**Response (201):**
```json
{
  "message": "Resume created",
  "resume": {
    "_id": "resumeId123",
    "userId": "userId123",
    "title": "My Resume",
    "template": "modern",
    "personalInfo": {},
    "education": [],
    "experience": [],
    "skills": [],
    "projects": [],
    "certifications": [],
    "atsScore": {
      "score": 0,
      "suggestions": [],
      "missingKeywords": []
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Get All Resumes
**GET** `/resume/list`

**Headers:** Requires authentication

**Response (200):**
```json
{
  "resumes": [
    {
      "_id": "resumeId123",
      "title": "My Resume",
      "template": "modern",
      "atsScore": {
        "score": 75
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Resume
**GET** `/resume/:id`

**Headers:** Requires authentication

**Response (200):**
```json
{
  "resume": {
    "_id": "resumeId123",
    "userId": "userId123",
    "title": "My Resume",
    "personalInfo": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "location": "San Francisco, CA",
      "summary": "Senior Developer...",
      "linkedin": "https://linkedin.com/in/johndoe",
      "portfolio": "https://johndoe.com"
    },
    "education": [
      {
        "institution": "MIT",
        "degree": "B.S.",
        "field": "Computer Science",
        "startDate": "2015",
        "endDate": "2019",
        "gpa": "3.8"
      }
    ],
    "experience": [
      {
        "company": "Tech Corp",
        "position": "Senior Developer",
        "startDate": "2020",
        "endDate": "Present",
        "description": "Led team of 5 developers...",
        "achievements": ["Built APIs", "Managed team"],
        "currentlyWorking": true
      }
    ],
    "skills": [
      {
        "category": "Languages",
        "skills": ["JavaScript", "Python", "Java"]
      }
    ]
  }
}
```

**Errors:**
- 404: Resume not found
- 401: Unauthorized

---

### Update Resume
**PUT** `/resume/:id`

**Headers:** Requires authentication

**Request:**
```json
{
  "personalInfo": {
    "fullName": "John Doe Updated",
    "email": "john.updated@example.com"
  },
  "education": [
    {
      "institution": "MIT",
      "degree": "B.S.",
      "field": "Computer Science"
    }
  ],
  "experience": [],
  "skills": [],
  "projects": [],
  "certifications": []
}
```

**Response (200):**
```json
{
  "message": "Resume updated",
  "resume": { /* updated resume object */ }
}
```

**Note:** Previous version is automatically saved to versions array

---

### Delete Resume
**DELETE** `/resume/:id`

**Headers:** Requires authentication

**Response (200):**
```json
{
  "message": "Resume deleted"
}
```

**Errors:**
- 404: Resume not found
- 401: Unauthorized

---

### Download PDF
**GET** `/resume/:id/download`

**Headers:** Requires authentication

**Response:** Binary PDF file

**File naming:** `{fullName}-{timestamp}.pdf`

**Errors:**
- 404: Resume not found
- 500: PDF generation error

---

## ATS Endpoints

### Calculate ATS Score
**POST** `/ats/score`

**Headers:** Requires authentication

**Request:**
```json
{
  "resumeId": "resumeId123",
  "jobDescription": "We are looking for a Senior Developer with 5+ years of experience in JavaScript, React, and Node.js..."
}
```

**Response (200):**
```json
{
  "message": "ATS score calculated",
  "atsScore": {
    "score": 78,
    "suggestions": [
      "Include more relevant keywords from the job description",
      "Add a professional summary to increase ATS score"
    ],
    "missingKeywords": ["kubernetes", "docker", "microservices"],
    "breakdown": {
      "keywords": 24,
      "completeness": 20,
      "formatting": 18,
      "skills": 12,
      "experience": 14
    },
    "lastScored": "2024-01-01T00:00:00.000Z"
  }
}
```

**Score Breakdown:**
- Keywords (0-30): Job description keyword matches
- Completeness (0-20): Required sections presence
- Formatting (0-20): Structure and organization
- Skills (0-15): Technical skills relevance
- Experience (0-15): Work experience details

---

### Get Improvement Suggestions
**POST** `/ats/suggestions`

**Headers:** Requires authentication

**Request:**
```json
{
  "resumeId": "resumeId123"
}
```

**Response (200):**
```json
{
  "improvements": [
    "Add a professional summary to increase ATS score",
    "Complete all sections of your resume",
    "Add more technical skills relevant to the job",
    "Expand your experience descriptions with more details",
    "Add achievements/bullet points to your experience"
  ]
}
```

---

### Analyze Keywords
**POST** `/ats/analyze-keywords`

**Headers:** Requires authentication

**Request:**
```json
{
  "resumeId": "resumeId123",
  "jobDescription": "We are looking for a Senior Developer..."
}
```

**Response (200):**
```json
{
  "keywordAnalysis": {
    "totalKeywordsInJob": 45,
    "matchedKeywords": 28,
    "matchPercentage": "62.22",
    "missingKeywords": [
      "kubernetes",
      "docker",
      "microservices",
      "ci/cd",
      "devops"
    ],
    "suggestions": [
      "Try to incorporate the skill/keyword 'kubernetes' in your resume",
      "Try to incorporate the skill/keyword 'docker' in your resume"
    ]
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input",
  "errors": [
    {
      "param": "email",
      "msg": "Invalid email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 404 Not Found
```json
{
  "message": "Resume not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": "Error details..."
}
```

---

## Resume Data Schema

### Personal Info
```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "summary": "string",
  "linkedin": "string",
  "portfolio": "string"
}
```

### Education Array
```json
{
  "institution": "string",
  "degree": "string",
  "field": "string",
  "startDate": "string",
  "endDate": "string",
  "gpa": "string",
  "description": "string"
}
```

### Experience Array
```json
{
  "company": "string",
  "position": "string",
  "startDate": "string",
  "endDate": "string",
  "description": "string",
  "currentlyWorking": "boolean",
  "achievements": ["string"]
}
```

### Skills Array
```json
{
  "category": "string",
  "skills": ["string"]
}
```

### Projects Array
```json
{
  "name": "string",
  "description": "string",
  "technologies": ["string"],
  "link": "string",
  "startDate": "string",
  "endDate": "string"
}
```

### Certifications Array
```json
{
  "name": "string",
  "issuer": "string",
  "issueDate": "string",
  "expirationDate": "string",
  "credentialId": "string",
  "credentialUrl": "string"
}
```

---

## Rate Limiting (Recommended for Production)

Currently no rate limiting is implemented. For production, add:
- 100 requests per hour per user
- 1000 requests per hour per IP

---

## CORS Configuration

Current settings:
- Origin: `http://localhost:5000`
- Methods: GET, POST, PUT, DELETE
- Credentials: Allowed

---

## Example Usage

### Complete Workflow Example

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
# Returns: { token: "...", user: {...} }

# 2. Create Resume
curl -X POST http://localhost:5000/api/resume/create \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Resume",
    "template": "modern"
  }'
# Returns: { resume: {...} }

# 3. Get Resumes
curl -X GET http://localhost:5000/api/resume/list \
  -H "Authorization: Bearer TOKEN"

# 4. Update Resume
curl -X PUT http://localhost:5000/api/resume/RESUME_ID \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "personalInfo": { ... },
    "education": [ ... ]
  }'

# 5. Check ATS Score
curl -X POST http://localhost:5000/api/ats/score \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "resumeId": "RESUME_ID",
    "jobDescription": "..."
  }'

# 6. Download PDF
curl -X GET http://localhost:5000/api/resume/RESUME_ID/download \
  -H "Authorization: Bearer TOKEN" \
  -o resume.pdf
```

---

## Pagination (Future Enhancement)

Not currently implemented. Consider adding:
```
GET /api/resume/list?page=1&limit=10
```

---

## Filtering (Future Enhancement)

Not currently implemented. Consider adding:
```
GET /api/resume/list?template=modern&sortBy=updatedAt
```

---

**API Version:** 1.0  
**Last Updated:** 2024-01-01  
**Status:** Production Ready
