# Burnshield

![Burnshield Logo](https://via.placeholder.com/150) <!-- Replace with your logo if you have one -->

Burnshield is a comprehensive burnout prevention and productivity monitoring tool. It combines real-time data tracking with intelligent assessment to help users maintain a healthy work-life balance and prevent professional exhaustion.

## 🚀 Features

- **Real-time Monitoring**: Tracks keystrokes per minute (KPM) and activity levels.
- **Webcam Integration**: Optional camera monitoring to detect fatigue markers (integrated via `WebcamMonitor`).
- **Personalized Assessments**: Interactive surveys to evaluate current stress levels.
- **Dashboard Analytics**: Visual representations of productivity and burnout trends.
- **Settings Customization**: Full control over privacy and monitoring parameters.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Zustand
- **Backend**: Node.js, Express, MongoDB
- **Authentication**: JWT-based secure login

## 📦 Project Structure

```bash
burnshield/
├── frontend/     # React frontend application
├── backend/      # Node.js backend API
└── .gitignore    # Git exclusion rules
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```

2. Install dependencies for the root:
   ```bash
   npm install
   ```

3. Install dependencies for frontend and backend:
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

### Running the App

1. Start the backend:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

## 🔒 Privacy & Ethics

Burnshield is designed with user privacy in mind. All camera data is processed locally where possible, and users have absolute control over which monitoring features are active.

---

Built with ❤️ to support mental health in the workplace.
