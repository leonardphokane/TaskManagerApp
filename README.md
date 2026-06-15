
# TaskManagerApp

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing tasks with authentication and CRUD functionality. Built with modular, classroom-ready scaffolds and Afro-futurist branding principles.

---

## 🚀 Features
- User registration and login with JWT authentication
- Secure backend with Express middleware
- Task management (Create, Read, Update, Delete)
- React frontend with Axios integration
- Token-based protected routes
- Modular structure for scalability and teaching

---

## 🛠 Tech Stack
- **Frontend**: React, Axios, React Router
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB
- **Auth**: JWT
- **Deployment Ready**: GitHub + cloud (Heroku, Vercel, or Azure)

---

## 📂 Project Structure
taskmanagerapp/
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── models/
│   └── middleware/
└── frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── api.js
│   └── App.js


---

## ⚙️ Setup Instructions

### Backend Setup
1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/taskmanagerapp.git
   cd taskmanagerapp/backend

cd backend
npm install
node server.js

```

Backend runs at http://localhost:5000

```

## Frontend Setup
```bash
cd ../frontend
npm install
npm start ```

Frontend runs at http://localhost:3000

```
---

## 🔑 Usage
Register a new user (POST /api/auth/register)

Login to get a JWT (POST /api/auth/login)

Use token to access tasks (/api/tasks)

Manage tasks via frontend UI (add, update, delete)

---

## 📸 Screenshots


### Dashboard
Dashboard: TaskForm + TaskList side‑by‑side
![Dashboard](docs/screenshots/TaskManagerApp-Dashboard.png)

### Login/Register
Login/Register: Secure JWT auth
![Login/Register](docs/screenshots/TaskManagerApp-LoginRegister.png)

### Register
![Register](docs/screenshots/TaskManagerApp-Register.png)

### Profile
Profile: Update username, email, avatar
![Profile](docs/screenshots/TaskManagerApp-Profile.png)


---

## 🌍 Deployment
Backend → Heroku / Azure App Service

Frontend → Vercel / Netlify

MongoDB → Atlas Cloud


---

## 👨🏽‍💻 Author
Leonard Phokane  
Freelance Full-Stack Developer & AI Engineer
Community educator and open-source advocate



---

## 🤝 Contributing
Pull requests welcome! For major changes, open an issue first to discuss.

---

## 📜 License
MIT License © 2026 Leonard Phokane

