# 🚀 NeoChat - Real-Time Chat Application

**NeoChat** is a modern, high-performance real-time chat application built using Node.js, Express, and Socket.io. The project features a sleek **Glassmorphism** design with smooth animations, providing a premium user experience for private and group conversations.

---

## ✨ Key Features

- **Real-Time Messaging:** Instant message delivery powered by WebSockets (Socket.io).
- **Room-Based Connectivity:** Users can join specific rooms using unique IDs for private group chats.
- **Smart Emoji Avatars:** A custom hashing algorithm assigns a unique emoji to every user based on their username.
- **Live User List:** A dynamic sidebar that updates in real-time to show who is currently active in the room.
- **Modern UI/UX:** - Glassmorphism effects with backdrop filters.
  - Animated gradient backgrounds and floating particles.
  - Fully responsive layout for mobile and desktop.
- **Typing Indicators:** Real-time feedback when other users are typing a message.
- **System Notifications:** Automatic alerts when users join or leave a chat room.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Advanced Gradients & Keyframe Animations), Vanilla JavaScript.
- **Backend:** Node.js, Express.js.
- **Real-Time Engine:** Socket.io.
- **Design:** Glassmorphism UI with Poppins Google Fonts.

---

## 📂 Project Structure

```text
TalkingBuzz/
├── public/
│   ├── index.html    # Entry/Login Page
│   ├── chat.html     # Real-time Chat Interface
│   ├── style.css     # Global Styles & Animations
│   └── script.js    # Client-side Socket Logic
├── server.js         # Backend Server & Socket Events
├── package.json      # Dependencies & Scripts
└── README.md         # Project Documentation