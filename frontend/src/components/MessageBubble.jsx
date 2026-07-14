import React from 'react';

const MessageBubble = ({ message, isOwnMessage }) => {
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`message-wrapper ${isOwnMessage ? 'sent' : 'received'}`}>
      <div className="message-meta">
        <span className="sender">{isOwnMessage ? 'You' : message.username}</span>
        <span className="time">{time}</span>
      </div>
      <div className="message-bubble">
        {message.text}
      </div>
    </div>
  );
};

export default MessageBubble;
