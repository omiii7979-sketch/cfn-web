import React, { useState, useEffect } from 'react';
import {
  Bell,
  X,
  Eye,
  Calendar,
  Sparkles,
  Check,
  Mail,
  UserCheck,
  Target
} from 'lucide-react';

const notificationsData = [
  {
    id: 1,
    type: 'viewed',
    title: 'Application Viewed',
    message: 'Your application for Product Manager at Global Tech has been viewed.',
    unread: true,
    icon: <Eye className="text-blue-600" size={18} />,
    iconBg: 'bg-blue-100',
  },
  {
    id: 2,
    type: 'scheduled',
    title: 'Interview Scheduled',
    message: 'Your interview for UI/UX Designer at Skilotech is scheduled for...',
    unread: false,
    icon: <Calendar className="text-emerald-600" size={18} />,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 3,
    type: 'shortlisted',
    title: 'Shortlisted',
    message: 'Congratulations! You have been shortlisted for Frontend Developer...',
    unread: false,
    icon: <Eye className="text-blue-600" size={18} />,
    iconBg: 'bg-blue-50',
  },
  {
    id: 4,
    type: 'offer',
    title: 'Offer Received',
    message: 'You have received an offer for Marketing Manager at BrandWo...',
    unread: false,
    icon: <Sparkles className="text-rose-600" size={18} />,
    iconBg: 'bg-rose-50',
  },
  {
    id: 5,
    type: 'reminder',
    title: 'Interview Reminder',
    message: 'Reminder: Your interview with MetaHive is tomorrow at 2:00 PM...',
    unread: false,
    icon: <Calendar className="text-emerald-600" size={18} />,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 6,
    type: 'profile',
    title: 'Profile Complete',
    message: 'Your profile is 100% complete. You are now ready to apply for j...',
    unread: false,
    icon: <UserCheck className="text-purple-600" size={18} />,
    iconBg: 'bg-purple-50',
  },
  {
    id: 7,
    type: 'message',
    title: 'New Message',
    message: 'You have a new message from HR regarding your application f...',
    unread: false,
    icon: <Mail className="text-emerald-600" size={18} />,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 8,
    type: 'submitted',
    title: 'Application Submitted',
    message: 'Your application for Data Analyst at Insightful has been submit...',
    unread: false,
    icon: <Eye className="text-blue-600" size={18} />,
    iconBg: 'bg-blue-50',
  },
  {
    id: 9,
    type: 'feedback',
    title: 'Interview Feedback',
    message: 'Feedback has been received for your recent interview at Skillful...',
    unread: false,
    icon: <Sparkles className="text-rose-600" size={18} />,
    iconBg: 'bg-rose-50',
  },
  {
    id: 10,
    type: 'update',
    title: 'Profile Updated',
    message: 'Your profile has been updated with new certifications. Great w...',
    unread: false,
    icon: <Calendar className="text-emerald-600" size={18} />,
    iconBg: 'bg-emerald-50',
  },
  {
    id: 11,
    type: 'recommendation',
    title: 'Job Recommendation',
    message: 'Based on your profile, we recommend checking out the Graphi...',
    unread: false,
    icon: <Target className="text-purple-600" size={18} />,
    iconBg: 'bg-purple-50',
  },
  {
    id: 12,
    type: 'followup',
    title: 'Follow-Up Required',
    message: 'Please follow up with the recruiter for your application at Brand...',
    unread: false,
    icon: <Calendar className="text-emerald-600" size={18} />,
    iconBg: 'bg-emerald-50',
  }
];

export default function Notifications({ onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsOpen(true));
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex justify-end transition-colors duration-300 ${isOpen ? 'bg-gray-400/50 backdrop-blur-sm' : 'bg-transparent'}`}
      onClick={handleClose}
    >
      <div
        className={`relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
          onClick={handleClose}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="px-6 pt-8 pb-4 flex justify-between items-end border-b border-gray-100">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="relative">
                <Bell className="text-red-500" size={24} fill="currentColor" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                </span>
              </div>
              <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
            </div>
            <p className="text-sm text-gray-500 ml-9">1 unread</p>
          </div>

          <div className="flex items-center gap-2 pb-1">
            <button className="flex items-center gap-1 px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <Check size={14} /> Mark all read
            </button>
            <button className="px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              Clear all
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {notificationsData.map((notification, index) => (
            <div
              key={notification.id}
              className={`relative flex gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                notification.unread
                  ? 'border-blue-400 bg-blue-50/50'
                  : 'border-gray-100 bg-white hover:bg-gray-50/50'
              } ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
              style={{ transitionDelay: isOpen ? `${100 + index * 40}ms` : '0ms' }}
            >
              {/* Unread blue left accent */}
              {notification.unread && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              )}

              {/* Icon */}
              <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${notification.iconBg}`}>
                {notification.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">
                  {notification.title}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {notification.message}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
