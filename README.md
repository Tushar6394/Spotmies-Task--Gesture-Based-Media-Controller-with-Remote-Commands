# 🎵 Spotmies Gesture-Based Media Controller

> **"Control your media with gestures and remote commands!"**

[![React Native](https://img.shields.io/badge/React_Native-0.83.1-61dafb?style=for-the-badge&logo=react)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-Enabled-000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![Redux](https://img.shields.io/badge/Redux-State_Management-764abc?style=for-the-badge&logo=redux)](https://redux.js.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Optional-47A248?style=for-the-badge&logo=mongodb)](https://mongodb.com/)

---

## 🎯 **Project Overview**

A cross-platform React Native app for playing audio/video files, controlled by custom gestures and remote commands via a REST API. The backend is a Node.js/Express server with a command queue (in-memory or MongoDB).

---

## 🚀 **Key Features**

| Feature | Description |
|---------|-------------|
| 🎬 **Media Playback** | Play audio/video files in-app |
| ✋ **Gesture Controls** | Swipe, pinch, and more for media actions |
| 🔄 **Remote Commands** | Control playback via REST API |
| 🗃️ **Redux State** | Manage media state and command queue |
| 📡 **API Integration** | Syncs with backend for remote commands |
| 📱 **Android APK** | Build and run on Android devices |
| 🗄️ **MongoDB (Optional)** | Persistent command queue |

---

## 📚 **Core Features**

### 📱 **Mobile App (React Native)**
- Play/pause/skip audio and video
- Custom gestures (swipe, pinch) for media control
- Redux for state management
- Polls backend for remote commands

### 🖥️ **Backend Server (Node.js/Express)**
- REST API: `/play`, `/pause`, `/skip`, `/queue`
- In-memory or MongoDB command queue
- Pushes commands to mobile app (polling)

---

## 🏗️ **Architecture Overview**

```
┌─────────────────────────────┐
│   📱 React Native App       │
│ ┌─────────────────────────┐ │
│ │ MediaPlayer Component   │ │
│ │ GestureHandlerComponent │ │
│ │ Redux Store             │ │
│ └─────────────────────────┘ │
└─────────────▲───────────────┘
              │ Polls
┌─────────────┴───────────────┐
│   🚀 Node.js/Express Server │
│ ┌─────────────────────────┐ │
│ │ /play /pause /skip      │ │
│ │ /queue (command queue)  │ │
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

---

## 📁 **Project Structure**

```
Spotmies-Task--Gesture-Based-Media-Controller-with-Remote-Commands/
├── .github/
│   └── copilot-instructions.md
├── mobile/
│   ├── app/
│   │   ├── App.js
│   │   └── src/
│   │       ├── api/
│   │       │   ├── queue.js
│   │       │   └── useRemoteCommands.js
│   │       ├── components/
│   │       │   ├── GestureHandlerComponent.js
│   │       │   └── MediaPlayer.js
│   │       └── redux/
│   │           ├── actions.js
│   │           ├── reducer.js
│   │           └── store.js
│   └── README.md
├── server/
│   ├── controllers/
│   │   ├── pauseController.js
│   │   ├── playController.js
│   │   ├── queueController.js
│   │   └── skipController.js
│   ├── routes/
│   │   ├── pause.js
│   │   ├── play.js
│   │   ├── queue.js
│   │   └── skip.js
│   ├── utils/
│   ├── index.js
│   └── README.md
├── API_DOC.md
├── GESTURE_MAPPING.md
└── README.md
```

---

## ✨ **Gesture Mapping**

| Gesture         | Action         |
|----------------|---------------|
| Swipe Left     | Previous Track |
| Swipe Right    | Next Track     |
| Swipe Up       | Volume Up      |
| Swipe Down     | Volume Down    |
| Pinch In/Out   | Play/Pause     |

---

## 🔑 **API Reference**

### **/play**
- `POST /play` — Play media
  - Payload: `{ "trackId": "<url or id>" }`

### **/pause**
- `POST /pause` — Pause media
  - Payload: `{}`

### **/skip**
- `POST /skip` — Skip track
  - Payload: `{ "direction": "next" | "prev" }`

### **/queue**
- `GET /queue` — Get command queue
- `POST /queue` — Add command to queue

---

## 🚀 **Quick Start Guide**

### **Prerequisites**
- Node.js (v20+)
- npm
- Android Studio (for APK build)
- (Optional) MongoDB

### **Setup**

```bash
# 1. Clone the repository
git clone https://github.com/Tushar6394/Spotmies-Task--Gesture-Based-Media-Controller-with-Remote-Commands.git
cd Spotmies-Task--Gesture-Based-Media-Controller-with-Remote-Commands

# 2. Install server dependencies
cd server
npm install

# 3. Start the backend server
node index.js

# 4. Install mobile dependencies
cd ../mobile/app
npm install

# 5. Run the app on Android (emulator/device)
npx react-native run-android
```

---

## 🛠️ **Environment Variables**

- For MongoDB, set `MONGODB_URI` in the server (if using persistent queue)

---

## 🤝 **Contributing**

Contributions are welcome! Please fork the repo, create a feature branch, and submit a pull request.

---

## 👨‍💻 **About the Developer**

**Tushar** — Full Stack Developer & Mobile Enthusiast

---

## 📄 **License**

This project is licensed under the **MIT License**.

---

<div align="center">

### **Built with ❤️ for seamless media control by Tushar**

</div>
