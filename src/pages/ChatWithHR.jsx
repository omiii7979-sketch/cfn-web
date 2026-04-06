import React, { useState } from 'react';
import { Search, User, Send, Paperclip, Image as ImageIcon } from 'lucide-react';

export default function ChatWithHR() {
  const [selectedContact, setSelectedContact] = useState(1);
  const [message, setMessage] = useState('');

  const contacts = Array(8).fill(null).map((_, i) => ({
    id: i + 1,
    name: i === 6 ? 'Sam Joseph' : 'John Carter',
    message: i === 0 ? 'Hey Om, I am adding' : 'What do you mind?',
    time: i === 0 ? '5m' : '10:04',
    unread: i < 3 ? 2 : 0,
  }));

  const chatHistory = [
    { id: 1, sender: 'me', time: '10:00 AM', text: 'Hi John, I\'d like to withdraw my application for XYZ. Could you process that?' },
    { id: 2, sender: 'john', time: '10:02 AM', text: 'Sure! Could you confirm the reason for withdrawal?' },
    { id: 3, sender: 'me', time: '10:03 AM', text: 'I have accepted another offer. Thank you for your time and consideration.' },
    { id: 4, sender: 'john', time: '10:05 AM', text: 'Hi Om, you have been shortlisted for the designer position.' },
    { id: 5, sender: 'me', time: '10:06 AM', text: 'Thank you! Yes, I am available. Will it be in person or virtual?' },
    { id: 6, sender: 'john', time: '10:08 AM', text: 'It will be a Online interview via Google Meet.' },
    { id: 7, sender: 'john', time: '10:08 AM', text: '', isImage: true },
    { id: 8, sender: 'me', time: '10:09 AM', text: '', isImage: true },
    { id: 9, sender: 'me', time: '10:09 AM', text: 'Thanks, you can purchase it.' },
    { id: 10, sender: 'me', time: '10:10 AM', text: 'Ok, that\'s sound good' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Chat with HR / Recruiter</h1>
        <p className="text-gray-500 text-sm">Instantly connect with the hiring team</p>
      </div>

      <div className="flex h-[750px] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="w-80 border-r border-gray-200 flex flex-col bg-white">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search" 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {contacts.map((contact) => (
              <div 
                key={contact.id} 
                onClick={() => setSelectedContact(contact.id)}
                className={`flex gap-3 p-4 cursor-pointer transition-colors ${
                  selectedContact === contact.id ? 'bg-[#3b5998] text-white' : 'hover:bg-gray-50 text-gray-900'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  selectedContact === contact.id ? 'bg-white bg-opacity-20' : 'bg-gray-100 text-gray-500'
                }`}>
                  <User size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h4 className={`text-sm font-semibold truncate ${selectedContact === contact.id ? 'text-white' : 'text-gray-900'}`}>{contact.name}</h4>
                    <span className={`text-xs ${selectedContact === contact.id ? 'text-blue-100' : 'text-gray-400'}`}>{contact.time}</span>
                  </div>
                  <p className={`text-xs truncate ${selectedContact === contact.id ? 'text-blue-100' : 'text-gray-500'}`}>
                    {contact.message}
                  </p>
                </div>
                {contact.unread > 0 && (
                  <div className="bg-blue-100 text-[#3b5998] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 self-center">
                    {contact.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Chat Area */}
        <div className="flex-1 flex flex-col bg-[#f8f9fb]">
          {/* Chat Header */}
          <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
              <User size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Username</h3>
              <p className="text-xs text-gray-500">Full Stack Developer</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
            <div className="flex justify-center mb-4">
              <span className="bg-white border border-gray-200 text-gray-500 px-3 py-1 rounded-full text-xs font-medium shadow-sm">
                Today
              </span>
            </div>

            {chatHistory.map((chat) => (
              <div key={chat.id} className={`flex ${chat.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] ${chat.sender === 'me' ? 'items-end' : 'items-start'} flex-col flex`}>
                  
                  {chat.isImage ? (
                    <div className="bg-gray-300 w-64 h-40 rounded-lg mb-1 animate-pulse"></div>
                  ) : (
                    <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm ${
                      chat.sender === 'me' 
                        ? 'bg-[#e9ecef] text-gray-800 rounded-tr-sm' 
                        : 'bg-white text-gray-800 rounded-tl-sm border border-gray-100'
                    }`}>
                      {chat.text}
                    </div>
                  )}
                  <span className="text-[10px] text-gray-400 mt-1 px-1">
                    {chat.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2">
              <button className="text-gray-400 hover:text-gray-600">
                <Paperclip size={20} />
              </button>
              <button className="text-gray-400 hover:text-gray-600">
                <ImageIcon size={20} />
              </button>
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 bg-transparent border-none outline-none text-sm px-2"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button className="text-[#3b5998] hover:text-[#2a4175]">
                <Send size={20} />
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
