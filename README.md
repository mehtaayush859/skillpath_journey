# SkillPath – Personalized Learning Tracker

[![Node.js](https://img.shields.io/badge/Backend-Express.js-green)]()
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Swagger](https://img.shields.io/badge/API-Documented-blue)](/api-docs)
[![Build](https://img.shields.io/badge/CI-GitHub%20Actions-blue)]()

## 🧠 Overview

SkillPath is a full-stack web application built to empower self-learners, students, and developers to structure, track, and showcase their learning journeys. It blends a roadmap planner, journal, and social learning network into one platform.

## 👥 Who Is It For?

- 📘 Students and lifelong learners  
- 🧑‍💻 Developers building new skills or portfolios  
- 🔄 Career switchers mapping technical upskilling  
- 💼 Recruiters looking to assess active learning  

## 🔧 Features

- 🔐 JWT & OAuth2 authentication  
- 🎯 Personalized skill goals (e.g., Learn Spring Boot)  
- 📚 Module breakdowns with resources, notes, and deadlines  
- 📈 Progress analytics, daily streaks, and completion stats  
- 🗓️ Reminder system and due dates  
- 📖 Journals and reflective notes per day/module  
- 🔖 Bookmark favorite modules  
- 👥 Friend system with requests and social learning  
- 💬 Comment threads on goals/modules  
- 📦 Export data to CSV or JSON (GDPR-friendly)  
- 🛡 Secure with helmet, sanitization, rate limiting  
- 🧾 Swagger UI docs at `/api-docs`  

---

### 🛠 Prerequisites

- Node.js v18+  
- MongoDB (local or Atlas connection)  
- (Optional) Docker for containerized setup  

---

### 🚀 Backend Setup

```bash
git clone https://github.com/yourusername/skillpath_journey.git
cd backend
npm install
🔐 Environment Variables
Create a .env file in the /backend directory:

env
Copy
Edit
MONGO_URI=mongodb+srv://<your-db-uri>
JWT_SECRET=your_jwt_secret
🧪 Running Locally
bash
Copy
Edit
npm run dev
Visit: http://localhost:5000/api-docs for Swagger docs.

🐳 Docker Compose (Optional)
bash
Copy
Edit
docker-compose up --build
📁 Project Structure
plaintext
Copy
Edit
skillpath/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── app.js
├── frontend/ (TBD)
│   └── ...
├── .github/workflows/ci-cd.yml
├── Dockerfile
├── docker-compose.yml
└── README.md
🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

Ensure you follow the existing code style and include relevant test coverage where applicable.

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

yaml
Copy
Edit

---

Would you like me to:
- Export this as a `.md` file you can directly drop into your repo?
- Or help you create a matching `/frontend/README.md` starter when you build the UI?

You're now running a **full-stack professional open-source project** 💼🚀 ​:contentReference[oaicite:0]{index=0}​
