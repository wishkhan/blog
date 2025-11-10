import React from 'react';

const CallsTab = () => {
  const calls = [
    {
      id: 1,
      name: 'Sarah Johnson',
      time: 'Today, 10:30 AM',
      type: 'incoming',
      callType: 'video',
      avatar: 'SJ',
      color: 'bg-pink-500'
    },
    {
      id: 2,
      name: 'Ahmed Ali',
      time: 'Today, 9:15 AM',
      type: 'outgoing',
      callType: 'voice',
      avatar: 'AA',
      color: 'bg-green-500'
    },
    {
      id: 3,
      name: 'Mom',
      time: 'Yesterday, 8:45 PM',
      type: 'missed',
      callType: 'video',
      avatar: 'M',
      color: 'bg-purple-500'
    },
    {
      id: 4,
      name: 'John Smith',
      time: 'Yesterday, 3:20 PM',
      type: 'outgoing',
      callType: 'voice',
      avatar: 'JS',
      color: 'bg-orange-500'
    },
    {
      id: 5,
      name: 'Lisa Chen',
      time: '12/09/24, 11:30 AM',
      type: 'incoming',
      callType: 'video',
      avatar: 'LC',
      color: 'bg-teal-500'
    },
    {
      id: 6,
      name: 'David Brown',
      time: '12/08/24, 5:15 PM',
      type: 'missed',
      callType: 'voice',
      avatar: 'DB',
      color: 'bg-indigo-500'
    }
  ];

  const CallItem = ({ call }) => (
    <div className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-800">
      <div className={`w-12 h-12 ${call.color} rounded-full flex items-center justify-center text-white font-semibold`}>
        {call.avatar}
      </div>

      <div className="flex-1 ml-4">
        <h3 className={`font-semibold ${call.type === 'missed' ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
          {call.name}
        </h3>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          {call.type === 'incoming' && (
            <svg className="w-4 h-4 mr-1 text-whatsapp-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM19 12h2c0-4.97-4.03-9-9-9v2c3.87 0 7 3.13 7 7z"/>
            </svg>
          )}
          {call.type === 'outgoing' && (
            <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM19 12h2c0-4.97-4.03-9-9-9v2c3.87 0 7 3.13 7 7z"/>
            </svg>
          )}
          {call.type === 'missed' && (
            <svg className="w-4 h-4 mr-1 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
            </svg>
          )}
          <span>{call.time}</span>
        </div>
      </div>

      <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
        {call.callType === 'video' ? (
          <svg className="w-6 h-6 text-whatsapp-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
        ) : (
          <svg className="w-6 h-6 text-whatsapp-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
          </svg>
        )}
      </button>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Recent Calls Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 border-b border-gray-100 dark:border-gray-800">
        <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
          Recent
        </span>
      </div>

      {/* Calls List */}
      {calls.map(call => (
        <CallItem key={call.id} call={call} />
      ))}

      {/* Empty State */}
      {calls.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400">No calls yet</p>
        </div>
      )}
    </div>
  );
};

export default CallsTab;
