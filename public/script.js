const socket = io();

// Elements
const loginScreen = document.getElementById("loginScreen");
const chatScreen = document.getElementById("chatScreen");
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username");
const roomInput = document.getElementById("roomId");

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messagesContainer = document.getElementById("messagesContainer");

const roomDisplay = document.getElementById("roomDisplay");
const currentUser = document.getElementById("currentUser");

const typingIndicator = document.getElementById("typingIndicator");

let username = "";
let roomId = "";

// Join Chat
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  username = usernameInput.value.trim();
  roomId = roomInput.value.trim();

  if (!username || !roomId) return;

  socket.emit("join-room", { username, roomId });

  loginScreen.classList.remove("active");
  chatScreen.classList.add("active");

  roomDisplay.textContent = roomId;
  currentUser.textContent = username;
});

// Send Message
function sendMessage() {
  const message = messageInput.value.trim();
  if (!message) return;

  socket.emit("send-message", message);
  messageInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// Receive Message
socket.on("receive-message", (data) => {
  addMessage(data);
});

// Add Message UI
function addMessage({ username: user, message, timestamp, senderId }) {
  const bubble = document.createElement("div");

  bubble.classList.add("message-bubble");

  // ✅ FIX: correct check
  if (senderId === socket.id) {
    bubble.classList.add("own");
  }

  const time = new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  bubble.innerHTML = `
    <div class="message-avatar ${senderId === socket.id ? "own" : "other"}">
      ${user.charAt(0).toUpperCase()}
    </div>

    <div class="message-content">
      <div class="message-header">
        <span class="message-username">${user}</span>
      </div>

      <div class="message-text">${message}</div>
      <div class="message-time">${time}</div>
    </div>
  `;

  messagesContainer.appendChild(bubble);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Typing Indicator
let typingTimeout;

messageInput.addEventListener("input", () => {
  socket.emit("typing", true);

  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    socket.emit("typing", false);
  }, 1000);
});

socket.on("typing-update", ({ typingUsers }) => {
  if (typingUsers.length > 0) {
    typingIndicator.textContent = `${typingUsers.join(", ")} is typing...`;
  } else {
    typingIndicator.textContent = "";
  }
});

// User Join/Leave Notifications
socket.on("user-joined", ({ username }) => {
  systemMessage(`${username} joined the chat`);
});

socket.on("user-left", ({ username }) => {
  systemMessage(`${username} left the chat`);
});

// System Message
function systemMessage(text) {
  const div = document.createElement("div");
  div.style.textAlign = "center";
  div.style.color = "gray";
  div.style.fontSize = "0.8rem";
  div.style.margin = "10px";

  div.textContent = text;
  messagesContainer.appendChild(div);
}