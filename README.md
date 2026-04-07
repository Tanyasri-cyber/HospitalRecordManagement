# Digital Health Record Manager (HealthVault)

A professional, secure, and modern MERN stack application designed for patients to centralize their medical records and share them securely with healthcare providers.

## 🚀 Features

- **🔐 Secure Authentication**: JWT-based auth with refresh tokens and RBAC (Patient, Doctor, Admin).
- **📊 Medical Timeline**: Beautiful vertical interactive timeline of all health events.
- **📁 Record Management**: Upload and organize PDFs, images, and prescriptions (using Cloudinary).
- **🛡️ External Access Control**: Generate temporary, time-limited tokens for doctors to view records without an account.
- **✨ Modern UI/UX**: Premium dashboard with Glassmorphism, soft shadows, and Framer Motion animations.
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Cloudinary (Storage).
- **Security**: JWT, bcryptjs, Helmet, CORS, Input Sanitization.

## 📦 Getting Started

### 1. Clone & Setup Backend
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (use `.env.example` as a template):
```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 2. Setup Frontend
```bash
cd client
npm install
```

### 3. Run the Application
Start the server (from `server` folder):
```bash
npm run dev # requires nodemon or node server.js
```

Start the client (from `client` folder):
```bash
npm run dev
```

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login and receive JWT cookie
- `GET /api/auth/me` - Get current user profile

### Records
- `GET /api/records` - Get patient's timeline (Auth required)
- `POST /api/records` - Upload new record (FormData with 'file')
- `GET /api/records/shared/:token` - View records via sharing token

### Access
- `POST /api/access/generate` - Create a new sharing link
- `DELETE /api/access/revoke/:token` - Expire a link immediately

## 📄 License
This project is licensed under the MIT License.
