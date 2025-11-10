import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChatsTab = ({ searchQuery }) => {
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      name: 'Sarah Johnson',
      message: 'Hey! How are you doing?',
      time: '10:30 AM',
      unread: 3,
      online: true,
      pinned: true,
      avatar: 'SJ',
      color: 'bg-pink-500'
    },
    {
      id: 2,
      name: 'Tech Team',
      message: 'Meeting at 3 PM today',
      time: '9:45 AM',
      unread: 0,
      online: false,
      pinned: false,
      isGroup: true,
      avatar: 'TT',
      color: 'bg-blue-500',
      ticks: 'blue'
    },
    {
      id: 3,
      name: 'Ahmed Ali',
      message: 'Thanks for your help!',
      time: 'Yesterday',
      unread: 0,
      online: false,
      pinned: false,
      avatar: 'AA',
      color: 'bg-green-500',
      ticks: 'blue'
    },
    {
      id: 4,
      name: 'Mom',
      message: 'Don\'t forget to call me',
      time: 'Yesterday',
      unread: 1,
      online: true,
      pinned: true,
      avatar: 'M',
      color: 'bg-purple-500'
    },
    {
      id: 5,
      name: 'John Smith',
      message: 'See you tomorrow!',
      time: '12/09/24',
      unread: 0,
      online: false,
      pinned: false,
      muted: true,
      avatar: 'JS',
      color: 'bg-orange-500',
      ticks: 'grey'
    },
    {
      id: 6,
      name: 'Family Group',
      message: 'Happy birthday! 🎉',
      time: '12/08/24',
      unread: 0,
      online: false,
      pinned: false,
      isGroup: true,
      avatar: 'FG',
      color: 'bg-red-500',
      ticks: 'blue'
    },
    {
      id: 7,
      name: 'Lisa Chen',
      message: 'The project looks great',
      time: '12/07/24',
      unread: 0,
      online: true,
      pinned: false,
      avatar: 'LC',
      color: 'bg-teal-500',
      ticks: 'grey'
    },
    {
      id: 8,
      name: 'David Brown',
      message: 'Can you send me the files?',
      time: '12/06/24',
      unread: 2,
      online: false,
      pinned: false,
      avatar: 'DB',
      color: 'bg-indigo-500'
    }
  ];

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedChats = filteredChats.filter(chat => chat.pinned);
  const regularChats = filteredChats.filter(chat => !chat.pinned);

  const ChatItem = ({ chat }) => (
    <div
      onClick={() => navigate(`/chat/${chat.id}`)}
      className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer border-b border-gray-100 dark:border-gray-800"
    >
      <div className="relative">
        <div className={`w-12 h-12 ${chat.color} rounded-full flex items-center justify-center text-white font-semibold`}>
          {chat.avatar}
        </div>
        {chat.online && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-whatsapp-primary border-2 border-white dark:border-gray-900 rounded-full"></div>
        )}
      </div>

      <div className="flex-1 ml-4 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
            {chat.name}
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
            {chat.time}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center min-w-0 flex-1">
            {chat.ticks && (
              <svg 
                className={`w-4 h-4 mr-1 flex-shrink-0 ${
                  chat.ticks === 'blue' ? 'text-blue-500' : 'text-gray-400'
                }`} 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                <path d="M19.59 7L12 14.59 6.41 9 5 10.41l7 7 9-9L19.59 7z"/>
              </svg>
            )}
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {chat.message}
            </p>
          </div>
          <div className="flex items-center gap-2 ml-2 flex-shrink-0">
            {chat.muted && (
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
              </svg>
            )}
            {chat.pinned && (
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/>
              </svg>
            )}
            {chat.unread > 0 && (
              <div className="w-5 h-5 bg-whatsapp-primary rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-semibold">{chat.unread}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-900">
      {pinnedChats.length > 0 && (
        <div>
          {pinnedChats.map(chat => (
            <ChatItem key={chat.id} chat={chat} />
          ))}
          <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase">Other Chats</span>
          </div>
        </div>
      )}
      {regularChats.map(chat => (
        <ChatItem key={chat.id} chat={chat} />
      ))}
      {filteredChats.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400">No chats found</p>
        </div>
      )}
    </div>
  );
};

export default ChatsTab;
