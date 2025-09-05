import React from 'react';
import { 
  Home, 
  Users, 
  MessageCircle, 
  Calendar, 
  BookOpen, 
  Settings, 
  Award,
  UserCog,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
      active 
        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
        : 'text-gray-700 hover:bg-gray-100'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const getNavItems = () => {
    const commonItems = [
      { icon: <Home className="w-5 h-5" />, label: 'Dashboard', key: 'dashboard' },
      { icon: <MessageCircle className="w-5 h-5" />, label: 'Messages', key: 'messages' },
      { icon: <Calendar className="w-5 h-5" />, label: 'Schedule', key: 'schedule' },
      { icon: <Settings className="w-5 h-5" />, label: 'Settings', key: 'settings' },
    ];

    switch (user?.role) {
      case 'student':
        return [
          ...commonItems.slice(0, 1),
          { icon: <Users className="w-5 h-5" />, label: 'Find Mentors', key: 'find-mentors' },
          { icon: <BookOpen className="w-5 h-5" />, label: 'My Learning', key: 'learning' },
          ...commonItems.slice(1),
        ];
      
      case 'mentor':
      case 'teacher':
        return [
          ...commonItems.slice(0, 1),
          { icon: <Users className="w-5 h-5" />, label: 'My Students', key: 'students' },
          { icon: <TrendingUp className="w-5 h-5" />, label: 'Analytics', key: 'analytics' },
          { icon: <Award className="w-5 h-5" />, label: 'Achievements', key: 'achievements' },
          ...commonItems.slice(1),
        ];
      
      case 'admin':
        return [
          ...commonItems.slice(0, 1),
          { icon: <UserCog className="w-5 h-5" />, label: 'User Management', key: 'user-management' },
          { icon: <TrendingUp className="w-5 h-5" />, label: 'Platform Analytics', key: 'analytics' },
          { icon: <BookOpen className="w-5 h-5" />, label: 'Content Management', key: 'content' },
          ...commonItems.slice(1),
        ];
      
      default:
        return commonItems;
    }
  };

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-20">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MentorConnect
            </h1>
            <p className="text-xs text-gray-500">Learning Together</p>
          </div>
        </div>

        <nav className="space-y-2">
          {getNavItems().map((item, index) => (
            <NavItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              active={index === 0}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;