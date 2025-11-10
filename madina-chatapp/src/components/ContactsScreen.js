import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ContactsScreen = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const contacts = [
    { id: 1, name: 'Ahmed Ali', about: 'Hey there! I am using Madina ChatApp', avatar: 'AA', color: 'bg-green-500' },
    { id: 2, name: 'David Brown', about: 'Available', avatar: 'DB', color: 'bg-indigo-500' },
    { id: 3, name: 'John Smith', about: 'Busy', avatar: 'JS', color: 'bg-orange-500' },
    { id: 4, name: 'Lisa Chen', about: 'At work', avatar: 'LC', color: 'bg-teal-500' },
    { id: 5, name: 'Mom', about: 'Love you ❤️', avatar: 'M', color: 'bg-purple-500' },
    { id: 6, name: 'Sarah Johnson', about: 'Living my best life', avatar: 'SJ', color: 'bg-pink-500' },
    { id: 7, name: 'Michael Chen', about: 'Hey there!', avatar: 'MC', color: 'bg-blue-500' },
    { id: 8, name: 'Emily Davis', about: 'Available', avatar: 'ED', color: 'bg-red-500' },
    { id: 9, name: 'Robert Wilson', about: 'Working from home', avatar: 'RW', color: 'bg-yellow-600' },
    { id: 10, name: 'Jennifer Lee', about: 'On vacation 🏖️', avatar: 'JL', color: 'bg-cyan-500' }
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-whatsapp-teal dark:bg-gray-800 text-white">
        <div className="px-4 py-3 flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="mr-4 hover:bg-whatsapp-dark rounded-full p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Select contact</h1>
            <p className="text-sm text-gray-200">{filteredContacts.length} contacts</p>
          </div>
          <button className="hover:bg-whatsapp-dark rounded-full p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="bg-white dark:bg-gray-700 rounded-lg flex items-center px-4 py-2">
            <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 ml-3 bg-transparent outline-none text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <button className="w-full flex items-center px-4 py-4 hover:bg-gray-50 dark:hover:bg-gray-800">
          <div className="w-12 h-12 bg-whatsapp-primary rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <span className="ml-4 text-gray-900 dark:text-white font-medium">New group</span>
        </button>

        <button className="w-full flex items-center px-4 py-4 hover:bg-gray-50 dark:hover:bg-gray-800">
          <div className="w-12 h-12 bg-whatsapp-primary rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className="ml-4 text-gray-900 dark:text-white font-medium">New contact</span>
        </button>

        <button className="w-full flex items-center px-4 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
          <div className="w-12 h-12 bg-whatsapp-primary rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <span className="ml-4 text-gray-900 dark:text-white font-medium">New community</span>
        </button>
      </div>

      {/* Contacts Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
          Contacts on Madina ChatApp
        </span>
      </div>

      {/* Contacts List */}
      <div>
        {filteredContacts.map(contact => (
          <button
            key={contact.id}
            onClick={() => navigate(`/chat/${contact.id}`)}
            className="w-full flex items-center px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-800"
          >
            <div className={`w-12 h-12 ${contact.color} rounded-full flex items-center justify-center text-white font-semibold`}>
              {contact.avatar}
            </div>
            <div className="flex-1 ml-4 text-left">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {contact.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {contact.about}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredContacts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400">No contacts found</p>
        </div>
      )}

      {/* Invite Section */}
      <div className="px-4 py-8 text-center border-t border-gray-200 dark:border-gray-800">
        <button className="text-whatsapp-primary font-semibold hover:underline">
          Invite friends to Madina ChatApp
        </button>
      </div>
    </div>
  );
};

export default ContactsScreen;
