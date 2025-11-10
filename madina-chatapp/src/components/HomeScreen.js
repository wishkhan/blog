import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatsTab from './tabs/ChatsTab';
import StatusTab from './tabs/StatusTab';
import CallsTab from './tabs/CallsTab';

const HomeScreen = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-whatsapp-teal dark:bg-gray-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Madina ChatApp</h1>
          <div className="flex items-center gap-4">
            <button className="hover:bg-whatsapp-dark rounded-full p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="hover:bg-whatsapp-dark rounded-full p-2"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </button>
              
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-lg py-2 z-50">
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white">
                    New group
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white">
                    New broadcast
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white">
                    Linked devices
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white">
                    Starred messages
                  </button>
                  <button 
                    onClick={() => navigate('/settings')}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white"
                  >
                    Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="bg-white dark:bg-gray-700 rounded-lg flex items-center px-4 py-2">
            <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 ml-3 bg-transparent outline-none text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-whatsapp-dark dark:border-gray-700">
          <button
            onClick={() => setActiveTab('chats')}
            className={`flex-1 py-3 text-center font-medium ${
              activeTab === 'chats'
                ? 'border-b-4 border-white'
                : 'text-gray-300'
            }`}
          >
            CHATS
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`flex-1 py-3 text-center font-medium ${
              activeTab === 'status'
                ? 'border-b-4 border-white'
                : 'text-gray-300'
            }`}
          >
            STATUS
          </button>
          <button
            onClick={() => setActiveTab('calls')}
            className={`flex-1 py-3 text-center font-medium ${
              activeTab === 'calls'
                ? 'border-b-4 border-white'
                : 'text-gray-300'
            }`}
          >
            CALLS
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1">
        {activeTab === 'chats' && <ChatsTab searchQuery={searchQuery} darkMode={darkMode} />}
        {activeTab === 'status' && <StatusTab darkMode={darkMode} />}
        {activeTab === 'calls' && <CallsTab darkMode={darkMode} />}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('/contacts')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-whatsapp-primary hover:bg-whatsapp-teal text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  );
};

export default HomeScreen;
