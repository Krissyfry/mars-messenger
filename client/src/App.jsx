import React, { useState } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';

function App() {
  const [name, setName] = useState('Earthling');
  const [room, setRoom] = useState('mars-room');
  const [joined, setJoined] = useState(false);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);

  function joinRoom(event) {
    event.preventDefault();
    const newSocket = io(SERVER_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setConnected(true);
      newSocket.emit('join_room', room.trim());
    });

    newSocket.on('disconnect', () => setConnected(false));
    newSocket.on('new_message', message => {
      setMessages(oldMessages => [...oldMessages, { ...message, revealed: false }]);
    });
    setJoined(true);
  }

  function sendMessage(event) {
    event.preventDefault();
    if (!socket || newMessage.trim() === '') return;

    socket.emit('send_message', {
      room: room.trim(),
      name: name.trim(),
      text: newMessage.trim()
    });
    setNewMessage('');
  }

  function showWords(messageId) {
    setMessages(oldMessages => oldMessages.map(message => {
      if (message.id === messageId) {
        return { ...message, revealed: true };
      }
      return message;
    }));
  }

  function playMessage(message) {
    const speech = new SpeechSynthesisUtterance(message.text);
    speech.pitch = 1.8;
    speech.rate = 1.2;
    speech.onend = () => showWords(message.id);
    window.speechSynthesis.speak(speech);
  }

  return (
    <main className="page">
      <section className="chat-box">
        <div className="top-row">
          {!joined ? (
            <form className="join-form" onSubmit={joinRoom}>
              <label>
                Your name
                <input value={name} onChange={event => setName(event.target.value)} />
              </label>
              <label>
                Room code
                <input value={room} onChange={event => setRoom(event.target.value)} />
              </label>
              <button type="submit">Join chat</button>
            </form>
          ) : (
            <>
              <p>Room: <strong>{room}</strong></p>
              <p>{connected ? 'Connected' : 'Connecting…'}</p>
              <p>Give your friend this room code.</p>
            </>
          )}
        </div>

        <div className="messages">
          {!joined && <p className="empty-message">Join a room to start chatting.</p>}
          {joined && messages.length === 0 && <p className="empty-message">No messages yet. Send the first one!</p>}
          {messages.map(message => (
            <div className="message" key={message.id}>
              <p className="sender">{message.senderName}</p>
              {message.revealed ? (
                <p className="real-message">{message.text}</p>
              ) : (
                <button className="listen-button" onClick={() => playMessage(message)}>
                  Listen to the message
                </button>
              )}
            </div>
          ))}
        </div>

        {joined && (
          <form className="message-form" onSubmit={sendMessage}>
            <input
              value={newMessage}
              onChange={event => setNewMessage(event.target.value)}
              placeholder="Type a message…"
              maxLength="240"
            />
            <button type="submit">Send</button>
          </form>
        )}
      </section>
    </main>
  );
}

export default App;
