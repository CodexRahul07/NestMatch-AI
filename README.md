# 🏠 NestMatch AI – AI Powered Roommate Finder

NestMatch AI is a full-stack roommate matching platform built using the **MERN Stack** and **Google Gemini AI**. The application helps users discover compatible roommates based on lifestyle preferences, location, and personal requirements with AI-powered compatibility insights.

---

## 🚀 Features

- 🔐 Secure User Authentication using JWT
- 👤 User Registration & Profile Management
- 🤖 AI-Based Roommate Compatibility Matching
- ✨ Google Gemini AI Match Explanations
- 📊 Preference-Based Matching Algorithm
- 🎨 Responsive UI built with Tailwind CSS
- 🌐 RESTful API Integration
- 🗄️ MongoDB Database Management

---

## 📸 Screenshots

### 🏠 Home Page

![Home Page](docs/screenshots/home.png)

---

### 🔐 Login Page

![Login Page](docs/screenshots/login.png)

---

### 🤖 AI Roommate Matches

![AI Matches](docs/screenshots/matches.png)

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

### AI Integration

- Google Gemini API

---

## 📂 Project Structure

```text
NestMatch-AI
│
├── client
│   ├── src
│   ├── components
│   ├── pages
│   ├── services
│   └── assets
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   └── config
│
├── docs
│   └── screenshots
│       ├── home.png
│       ├── login.png
│       └── matches.png
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/pratikshreyanshu/NestMatch-AI.git
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `server` folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

---

## 🤖 AI Matching System

NestMatch AI evaluates roommate compatibility using multiple lifestyle factors:

- 📍 City / Location
- 💰 Budget Preference
- 🍽️ Food Preference
- 🚭 Smoking Preference
- 🐶 Pet Preference
- 🌙 Sleep Schedule
- 🧹 Cleanliness Level

Google Gemini AI generates a personalized explanation for each recommended match.

---

## 🔮 Future Enhancements

- 💬 Real-time Chat
- 🏡 Property Listing System
- 🔔 Match Request Notifications
- 📍 Location-Based Search
- 📱 Mobile Responsive Improvements
- 🧠 Advanced AI Recommendation Engine

---

## 👥 Contributors

- **Rahul Kumar** — GitHub: https://github.com/CodexRahul07
- **Shreyanshu Pratik** — GitHub: https://github.com/pratikshreyanshu
- **Vineet Kashyap**
- **Akash Kumar**

---

## 📄 License

This project is developed for educational and portfolio purposes.
