import React from 'react';

const StatusTab = () => {
  const myStatus = {
    name: 'My Status',
    time: 'Tap to add status update',
    avatar: 'ME',
    color: 'bg-gray-400'
  };

  const recentUpdates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      time: '30 minutes ago',
      avatar: 'SJ',
      color: 'bg-pink-500',
      viewed: false
    },
    {
      id: 2,
      name: 'Ahmed Ali',
      time: '1 hour ago',
      avatar: 'AA',
      color: 'bg-green-500',
      viewed: false
    },
    {
      id: 3,
      name: 'Lisa Chen',
      time: '2 hours ago',
      avatar: 'LC',
      color: 'bg-teal-500',
      viewed: false
    }
  ];

  const viewedUpdates = [
    {
      id: 4,
      name: 'John Smith',
      time: 'Today, 8:30 AM',
      avatar: 'JS',
      color: 'bg-orange-500',
      viewed: true
    },
    {
      id: 5,
      name: 'David Brown',
      time: 'Yesterday, 11:20 PM',
      avatar: 'DB',
      color: 'bg-indigo-500',
      viewed: true
    }
  ];

  const StatusItem = ({ status, isMyStatus = false }) => (
    <div className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
      <div className="relative">
        <div 
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            status.viewed ? 'ring-2 ring-gray-300 dark:ring-gray-600' : 'ring-2 ring-whatsapp-primary status-ring'
          }`}
        >
          <div className={`w-12 h-12 ${status.color} rounded-full flex items-center justify-center text-white font-semibold`}>
            {status.avatar}
          </div>
        </div>
        {isMyStatus && (
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-whatsapp-primary rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex-1 ml-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          {status.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {status.time}
        </p>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* My Status */}
      <StatusItem status={myStatus} isMyStatus={true} />

      {/* Recent Updates */}
      {recentUpdates.length > 0 && (
        <div>
          <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 border-t border-b border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
              Recent updates
            </span>
          </div>
          {recentUpdates.map(status => (
            <StatusItem key={status.id} status={status} />
          ))}
        </div>
      )}

      {/* Viewed Updates */}
      {viewedUpdates.length > 0 && (
        <div>
          <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 border-t border-b border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
              Viewed updates
            </span>
          </div>
          {viewedUpdates.map(status => (
            <StatusItem key={status.id} status={status} />
          ))}
        </div>
      )}

      {/* Info Section */}
      <div className="px-4 py-8 text-center">
        <svg className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Share photos, videos and text updates that disappear after 24 hours
        </p>
      </div>
    </div>
  );
};

export default StatusTab;
