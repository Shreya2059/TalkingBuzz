const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Rooms data
const rooms = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // JOIN ROOM
  socket.on('join-room', ({ roomId, username }) => {
    socket.join(roomId);

    if (!rooms.has(roomId)) {
      rooms.set(roomId, {
        users: new Map()
      });
    }

    const room = rooms.get(roomId);
    room.users.set(socket.id, username);

    socket.roomId = roomId;
    socket.username = username;

    // Send users list
    io.to(roomId).emit('room-users', {
      users: Array.from(room.users.values())
    });
  });

  // SEND MESSAGE
  socket.on('send-message', (message) => {
    if (socket.roomId && message.trim()) {
      io.to(socket.roomId).emit('receive-message', {
        username: socket.username,
        message: message.trim(),
        senderId: socket.id
      });
    }
  });

  // DISCONNECT
  socket.on('disconnect', () => {
    const room = rooms.get(socket.roomId);
    if (!room) return;

    room.users.delete(socket.id);

    if (room.users.size === 0) {
      rooms.delete(socket.roomId);
    } else {
      io.to(socket.roomId).emit('room-users', {
        users: Array.from(room.users.values())
      });
    }
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});