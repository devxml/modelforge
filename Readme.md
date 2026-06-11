# 🔮 ModelForge

ModelForge is an AI-powered platform that generates consistent character/model images across different scenes, outfits, moods, and environments.

The platform allows users to upload multiple reference views of a character and then uses AI models to generate high-quality scene variations while maintaining visual consistency.

---


![Dashboard](assets/screenshots/dashboard.png)


# ✨ Features

- 🔐 Secure JWT Authentication
- 🍪 HTTP-only Cookie Based Sessions
- 📸 Upload 4 Character Reference Views
  - Front View
  - Back View
  - Left View
  - Right View
- ☁️ Cloudinary Image Storage
- 🤖 AI Prompt Optimization using Google Gemini
- 🎨 AI Image Generation using Cloudflare AI API
- 🧠 Character Consistency Pipeline
- ⚡ Parallel Image Processing
- 📜 Generation History Tracking
- 🛡️ Protected API Routes & Middleware

---

## 📸 Screenshots

### Login Page
![Login Page](assets/screenshots/loginpage.png)

### Model Upload
![Model Upload](assets/screenshots/modeluploadpage.png)

### Prompt Creation
![Prompt Page](assets/screenshots/promptpage.png)

### Generation Result
![Generation Result](assets/screenshots/generationresult.png)

---


# 🏗️ Tech Stack

## Frontend
- Next.js 14
- TypeScript
- Tailwind CSS
- Axios

## Backend
- Node.js
- Express.js
- TypeScript
- JWT Authentication
- bcryptjs
- multer
- cookie-parser
- cors

## Database
- MongoDB
- Mongoose

## AI & APIs
- Google Gemini Flash
- Cloudflare AI API

## File Storage
- Cloudinary

---

# 🧠 How It Works

## Step 1 — Authentication
Users can register and log in securely using JWT authentication stored inside HTTP-only cookies.

---

## Step 2 — Character Creation
Users upload 4 reference images of the same character/model from different angles.

These images are:
- validated
- uploaded to Cloudinary
- stored in MongoDB

This creates a reusable AI character identity.

---

## Step 3 — Prompt Engineering
Users enter scene details such as:
- niche
- outfit
- mood
- lighting
- location
- camera angle

Google Gemini transforms the user input into an optimized AI image generation prompt.

---

## Step 4 — AI Image Generation
The optimized prompt and character reference images are sent to the Cloudflare AI API to generate consistent AI scenes.

---

## Step 5 — Storage & History
Generated images are uploaded to Cloudinary and saved in MongoDB for generation history tracking.

---

# ⚙️ Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GEMINI_API_KEY=your_gemini_api_key

CLOUDFLARE_API_KEY=your_cloudflare_api_key

FRONTEND_URL=http://localhost:3000
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/yourusername/modelforge.git
cd modelforge
```

---

## Install Dependencies

### Frontend

```bash
cd frontend
npm install
```

### Backend

```bash
cd backend
npm install
```

---

# ▶️ Run Development Servers

## Frontend

```bash
npm run dev
```

Runs on:
```bash
http://localhost:3000
```

---

## Backend

```bash
npm run dev
```

Runs on
```bash
http://localhost:5000
```

# 🔐 Security Features

- Password hashing with bcryptjs
- HTTP-only cookie authentication
- Protected routes using middleware
- Secure CORS configuration
- File upload validation
- JWT verification middleware

---

# 👨‍💻 Author

Dev Verma