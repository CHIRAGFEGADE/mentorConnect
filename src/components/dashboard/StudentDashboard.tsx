import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageCircle, 
  BookOpen, 
  TrendingUp, 
  Star,
  Clock,
  Award,
  ChevronRight,
  Search,
  Filter
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUsers, getConnections, getChatRooms } from '../../utils/storage';
import { User, Connection, ChatRoom } from '../../types';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<User[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('');

  useEffect(() => {
    const users = getUsers();
    const mentorsList = users.filter(u => u.role === 'mentor' || u.role === 'teacher');
    setMentors(mentorsList);

    const userConnections = getConnections().filter(c => c.studentId === user?.id);
    setConnections(userConnections);

    const userChatRooms = getChatRooms().filter(cr => 
      cr.participants.includes(user?.id || '')
    );
    setChatRooms(userChatRooms);
  }, [user]);

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = `${mentor.firstName} ${mentor.lastName}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesExpertise = !selectedExpertise || 
      mentor.expertise?.includes(selectedExpertise);
    return matchesSearch && matchesExpertise;
  });

  const expertiseOptions = [...new Set(
    mentors.flatMap(m => m.expertise || [])
  )].sort();

  const stats = [
    {
      label: 'Active Connections',
      value: connections.filter(c => c.status === 'accepted').length,
      icon: <Users className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      change: '+12%'
    },
    {
      label: 'Messages Today',
      value: chatRooms.reduce((total, room) => {
        const today = new Date().toDateString();
        return total + room.messages.filter(m => 
          new Date(m.timestamp).toDateString() === today
        ).length;
      }, 0),
      icon: <MessageCircle className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      change: '+5%'
    },
    {
      label: 'Learning Hours',
      value: '24',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      change: '+18%'
    },
    {
      label: 'Progress Score',
      value: '85%',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-orange-500 to-orange-600',
      change: '+3%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="text-blue-100 mb-4">
          Continue your learning journey and connect with amazing mentors
        </p>
        <div className="flex space-x-4">
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
            Find New Mentors
          </button>
          <button className="border border-white text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
            View Messages
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <span className="text-green-600 text-sm font-medium">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-gray-600 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mentor Discovery */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Discover Mentors</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search mentors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={selectedExpertise}
                  onChange={(e) => setSelectedExpertise(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Expertise</option>
                  {expertiseOptions.map((expertise) => (
                    <option key={expertise} value={expertise}>{expertise}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredMentors.slice(0, 5).map((mentor) => (
                <div key={mentor.id} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {mentor.firstName[0]}{mentor.lastName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">
                      {mentor.firstName} {mentor.lastName}
                    </h3>
                    <p className="text-sm text-gray-600 capitalize">{mentor.role}</p>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">
                        {mentor.rating?.toFixed(1)} ({mentor.totalRatings} reviews)
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {mentor.expertise?.slice(0, 3).map((skill) => (
                        <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${mentor.isOnline ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                    <span className="text-xs text-gray-500">{mentor.isOnline ? 'Online' : 'Offline'}</span>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Recent Messages */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-gray-700">Start a Chat</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">Schedule Session</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-gray-700">View Progress</span>
              </button>
            </div>
          </div>

          {/* Recent Messages Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Messages</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
            {chatRooms.length > 0 ? (
              <div className="space-y-3">
                {chatRooms.slice(0, 3).map((room) => {
                  const otherParticipant = mentors.find(m => 
                    room.participants.includes(m.id)
                  );
                  const lastMessage = room.messages[room.messages.length - 1];
                  
                  return (
                    <div key={room.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {otherParticipant ? `${otherParticipant.firstName[0]}${otherParticipant.lastName[0]}` : '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {otherParticipant ? `${otherParticipant.firstName} ${otherParticipant.lastName}` : 'Unknown'}
                        </p>
                        {lastMessage && (
                          <p className="text-xs text-gray-500 truncate">
                            {lastMessage.content}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-sm text-center py-4">
                No messages yet. Connect with a mentor to start chatting!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;