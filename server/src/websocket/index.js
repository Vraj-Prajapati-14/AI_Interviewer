const socketIo = require('socket.io');

let io;

const initializeWebSocket = (server) => {
  io = socketIo(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Join interview room
    socket.on('join-interview', (data) => {
      const { interviewId, userId } = data;
      socket.join(`interview-${interviewId}`);
      console.log(`User ${userId} joined interview ${interviewId}`);
    });

    // Leave interview room
    socket.on('leave-interview', (data) => {
      const { interviewId, userId } = data;
      socket.leave(`interview-${interviewId}`);
      console.log(`User ${userId} left interview ${interviewId}`);
    });

    // Handle interview messages
    socket.on('interview-message', (data) => {
      const { interviewId, message, userId } = data;
      io.to(`interview-${interviewId}`).emit('interview-message', {
        message,
        userId,
        timestamp: new Date()
      });
    });

    // Handle video call events
    socket.on('video-offer', (data) => {
      const { interviewId, offer, from } = data;
      socket.to(`interview-${interviewId}`).emit('video-offer', { offer, from });
    });

    socket.on('video-answer', (data) => {
      const { interviewId, answer, from } = data;
      socket.to(`interview-${interviewId}`).emit('video-answer', { answer, from });
    });

    socket.on('ice-candidate', (data) => {
      const { interviewId, candidate, from } = data;
      socket.to(`interview-${interviewId}`).emit('ice-candidate', { candidate, from });
    });

    // Handle typing indicators
    socket.on('typing-start', (data) => {
      const { interviewId, userId } = data;
      socket.to(`interview-${interviewId}`).emit('typing-start', { userId });
    });

    socket.on('typing-stop', (data) => {
      const { interviewId, userId } = data;
      socket.to(`interview-${interviewId}`).emit('typing-stop', { userId });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

const emitToInterview = (interviewId, event, data) => {
  if (io) {
    io.to(`interview-${interviewId}`).emit(event, data);
  }
};

const emitToUser = (userId, event, data) => {
  if (io) {
    io.to(`user-${userId}`).emit(event, data);
  }
};

module.exports = {
  initializeWebSocket,
  getIO,
  emitToInterview,
  emitToUser
};
