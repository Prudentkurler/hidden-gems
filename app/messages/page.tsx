'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Send, 
  Paperclip, 
  MoreVertical,
  User,
  Phone,
  Video,
  Star,
  Archive
} from 'lucide-react';

// Mock messages data
const messagesData = [
  {
    id: 1,
    name: 'Samuel Osei',
    role: 'Scout - Hearts of Oak SC',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Great performance in your latest video! Would love to discuss opportunities.',
    timestamp: '2 hours ago',
    unread: true,
    online: true
  },
  {
    id: 2,
    name: 'Grace Mensah',
    role: 'Coach - Accra Lions FC',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b278?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Thanks for sharing your training schedule. Let\'s set up a meeting.',
    timestamp: '1 day ago',
    unread: false,
    online: false
  },
  {
    id: 3,
    name: 'John Appiah',
    role: 'Agent - Elite Sports Management',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'I saw your profile and I\'m impressed. Can we schedule a call?',
    timestamp: '3 days ago',
    unread: true,
    online: false
  }
];

const conversationData = {
  id: 1,
  participant: {
    name: 'Samuel Osei',
    role: 'Scout - Hearts of Oak SC',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    online: true
  },
  messages: [
    {
      id: 1,
      sender: 'other',
      content: 'Hi Kwame! I watched your highlight reel against Tema United. Excellent footwork and vision!',
      timestamp: '2:30 PM',
      sent: true
    },
    {
      id: 2,
      sender: 'me',
      content: 'Thank you so much! I really appreciate you taking the time to watch.',
      timestamp: '2:32 PM',
      sent: true
    },
    {
      id: 3,
      sender: 'other',
      content: 'Would you be interested in attending our upcoming youth trials? It\'s scheduled for next month.',
      timestamp: '2:35 PM',
      sent: true
    },
    {
      id: 4,
      sender: 'me',
      content: 'Absolutely! That sounds like an amazing opportunity. Could you send me more details?',
      timestamp: '2:37 PM',
      sent: true
    },
    {
      id: 5,
      sender: 'other',
      content: 'Of course! I\'ll email you the full information pack. Meanwhile, keep up the great work!',
      timestamp: '2:40 PM',
      sent: true
    }
  ]
};

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would send the message to your API
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const filteredMessages = messagesData.filter(message =>
    message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Messages</h1>
          <p className="text-slate-600">Connect with scouts, coaches, and agents</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Messages List */}
          <div className="lg:col-span-4 xl:col-span-3">
            <Card className="h-full flex flex-col">
              {/* Search */}
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Messages List */}
              <div className="flex-1 overflow-y-auto">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    onClick={() => setSelectedConversation(message.id)}
                    className={`p-4 border-b cursor-pointer hover:bg-slate-50 transition-colors ${
                      selectedConversation === message.id ? 'bg-field-green/5 border-field-green/20' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative flex-shrink-0">
                        <img
                          src={message.avatar}
                          alt={message.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {message.online && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-slate-900 truncate">
                            {message.name}
                          </h3>
                          <span className="text-xs text-slate-500 flex-shrink-0">
                            {message.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1 truncate">
                          {message.role}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-slate-500 truncate flex-1">
                            {message.lastMessage}
                          </p>
                          {message.unread && (
                            <div className="w-2 h-2 bg-field-green rounded-full ml-2 flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Conversation */}
          <div className="lg:col-span-8 xl:col-span-9">
            <Card className="h-full flex flex-col">
              {/* Conversation Header */}
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={conversationData.participant.avatar}
                      alt={conversationData.participant.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {conversationData.participant.online && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      {conversationData.participant.name}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {conversationData.participant.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Star className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {conversationData.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'me'
                        ? 'bg-field-green text-white'
                        : 'bg-white border border-slate-200 text-slate-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'me' ? 'text-field-green-100' : 'text-slate-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex items-end space-x-2">
                  <Button variant="outline" size="sm">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="resize-none"
                    />
                  </div>
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
