# SkillPath – Personalized Learning Tracker

SkillPath is a full-stack web application that helps self-learners, students, and developers visually track their skill-building goals. Think of it as a hybrid of a learning journal and a public portfolio.

## 🔍 Use Case

Perfect for:
- 🎓 Students building technical portfolios
- 🔁 Career switchers mapping learning progress
- 📖 Self-learners preparing for interviews
- 💼 Developers showcasing growth to recruiters

---

## 🧠 Features

- 🔐 **Authentication:** JWT-based login with optional Google OAuth
- 🎯 **Custom Learning Goals:** Define trackable skill journeys
- 📚 **Modular Resource Linking:** Add videos, GitHub links, articles
- 📈 **Visual Progress Tracker:** Charts + timelines
- 🌐 **Public Profile Pages:** Showcase completed skills
- 🧠 **Smart Filters:** Tag-based sorting (backend, devops, etc.)
- 🚀 **CI/CD:** GitHub Actions, deployed via Vercel (frontend) + Render (backend)
- 🐳 **Docker-Ready:** Local development with Docker Compose

---

## 📦 Folder Structure

```bash
skillpath/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── config/
│   └── app.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
├── .github/workflows/
│   └── ci-cd.yml
├── Dockerfile
├── docker-compose.yml
└── README.md
