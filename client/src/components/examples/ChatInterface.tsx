import { useState } from 'react';
import ChatInterface from '../ChatInterface';

export default function ChatInterfaceExample() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      username: 'Alice Johnson',
      content: 'Hey everyone! How are the network policies working?',
      timestamp: new Date(Date.now() - 300000),
      priority: 'normal' as const,
    },
    {
      id: '2',
      username: 'Bob Smith',
      content: 'Working great! The bandwidth allocation is smooth.',
      timestamp: new Date(Date.now() - 240000),
      priority: 'normal' as const,
    },
    {
      id: '3',
      username: 'CurrentUser',
      content: 'Just joined! This SDN integration is impressive.',
      timestamp: new Date(Date.now() - 180000),
      priority: 'normal' as const,
    },
    {
      id: '4',
      username: 'Charlie Davis',
      content: 'URGENT: Need to discuss the QoS settings',
      timestamp: new Date(Date.now() - 120000),
      priority: 'high' as const,
    },
  ]);

  const handleSendMessage = (content: string) => {
    const newMsg = {
      id: String(Date.now()),
      username: 'CurrentUser',
      content,
      timestamp: new Date(),
      priority: 'normal' as const,
    };
    setMessages([...messages, newMsg]);
    console.log('Message sent:', content);
  };

  return (
    <div className="h-screen p-6">
      <ChatInterface
        roomName="General Discussion"
        userCount={24}
        currentUsername="CurrentUser"
        bandwidthUsage={6.2}
        bandwidthLimit={10}
        isIsolated={true}
        messages={messages}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
