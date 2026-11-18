const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.get('/', (request, response) => {
  response.send('MARS MESSENGER server is running.');
});

io.on('connection', socket => {
  socket.on('join_room', room => {
    socket.join(room);
  });

  socket.on('send_message', message => {
    const newMessage = {
      id: `${socket.id}-${Date.now()}`,
      senderName: message.name,
      text: message.text
    };
    io.to(message.room).emit('new_message', newMessage);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
