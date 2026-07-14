import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { FiSend, FiLogOut } from 'react-icons/fi';
import MessageBubble from './MessageBubble';

const SOCKET_URL = 'http://localhost:5000';

const Chat = ({ username, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [socket, setSocket] = useState(null);
  const [typingUser, setTypingUser] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    // Fetch initial chat history
    fetch(`${SOCKET_URL}/api/messages`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error('Error fetching messages:', err));

    // Initialize Socket
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    newSocket.on('typing', (user) => {
      setTypingUser(user);
    });

    newSocket.on('stop_typing', () => {
      setTypingUser(null);
    });

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUser]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || !socket) return;

    // We rely purely on socket.io for real-time sending
    socket.emit('send_message', { username, text: inputValue });
    socket.emit('stop_typing');
    setInputValue('');
  };

  const handleTyping = (e) => {
    setInputValue(e.target.value);
    
    if (socket) {
      socket.emit('typing', username);
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('stop_typing');
      }, 2000);
    }
  };

  return (
    <div className="chat-layout glass-panel">
      <div className="chat-header">
        <h2>
          <span className="online-indicator"></span>
          Cosmic Chat
        </h2>
        <button className="logout-btn" onClick={onLogout} title="Leave chat">
          <FiLogOut size={20} />
        </button>
      </div>

      <div className="messages-area">
        {messages.map((msg, index) => (
          <MessageBubble key={msg.id || index} message={msg} isOwnMessage={msg.username === username} />
        ))}
        {typingUser && typingUser !== username && (
          <div className="typing-indicator">{typingUser} is typing...</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="input-area" onSubmit={handleSendMessage}>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message..."
          value={inputValue}
          onChange={handleTyping}
        />
        <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
          <FiSend size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
