import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageCircle, 
  Calendar, 
  TrendingUp, 
  Star,
  Clock,
  Award,
  ChevronRight,
  Eye,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getUsers, getConnections, getChatRooms, getFeedback } from '../../utils/storage';
import { User, Connection, ChatRoom, Feedback } from '../../types';

const MentorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState<User[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [pendingConnections, setPendingConnections] = useState<Connection[]>([]);

  useEffect(() => {
    const users = getUsers();
    const studentsList = users.filter(u => u.role === 'student');
    setStudents(studentsList);

    const mentorConnections = getConnections().filter(c => c.mentorId === user?.id);
    setConnections(mentorConnections);
    setPendingConnections(mentorConnections.filter(c => c.status === 'pending'));

    const mentorChatRooms = getChatRooms().filter(cr => 
      cr.participants.includes(user?.id || '')
    );
    setChatRooms(mentorChatRooms);

    const mentorFeedback = getFeedback().filter(f => f.toUserId === user?.id);
    setFeedback(mentorFeedback);
  }, [user]);

  const averageRating = feedback.length > 0 
    ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length 
    : 0;

  const stats = [
    {
      label: 'Active Students',
      value: connections.filter(c => c.status === 'accepted').length,
      icon: <Users className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      change: '+8%'
    },
    {
      label: 'Total Sessions',
      value: chatRooms.length,
      icon: <MessageCircle className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      change: '+12%'
    },
    {
      label: 'Average Rating',
      value: averageRating.toFixed(1),
      icon: <Star className="w-6 h-6" />,
      color: 'from-yellow-500 to-yellow-600',
      change: '+0.2'
    },
    {
      label: 'Response Rate',
      value: '96%',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      change: '+2%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.firstName}! 🌟
        </h1>
        <p className="text-green-100 mb-4">
          You're making a difference in {connections.filter(c => c.status === 'accepted').length} students' lives
        </p>
        {pendingConnections.length > 0 && (
          <div className="flex items-center space-x-2 mb-4 bg-white bg-opacity-20 rounded-lg px-4 py-2 w-fit">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">
              You have {pendingConnections.length} pending connection request{pendingConnections.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}
        <div className="flex space-x-4">
          <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors">
            View Requests
          </button>
          <button className="border border-white text-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-green-600 transition-colors">
            Update Availability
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Management */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">My Students</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

          <div className="p-6">
            {connections.filter(c => c.status === 'accepted').length > 0 ? (
              <div className="space-y-4">
                {connections
                  .filter(c => c.status === 'accepted')
                  .slice(0, 5)
                  .map((connection) => {
                    const student = students.find(s => s.id === connection.studentId);
                    const chatRoom = chatRooms.find(cr => cr.id === connection.chatRoomId);
                    const lastMessage = chatRoom?.messages[chatRoom.messages.length - 1];
                    
                    return (
                      <div key={connection.id} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {student ? `${student.firstName[0]}${student.lastName[0]}` : '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900">
                            {student ? `${student.firstName} ${student.lastName}` : 'Unknown Student'}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Connected {new Date(connection.createdAt).toLocaleDateString()}
                          </p>
                          {lastMessage && (
                            <p className="text-sm text-gray-500 truncate mt-1">
                              Last message: {lastMessage.content}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <MessageCircle className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <Calendar className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No students connected yet</p>
                <p className="text-sm text-gray-400 mt-1">Students will appear here once they connect with you</p>
              </div>
            )}
          </div>
        </div>

        {/* Pending Requests & Recent Activity */}
        <div className="space-y-6">
          {/* Pending Requests */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Pending Requests</h2>
              {pendingConnections.length > 0 && (
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                  {pendingConnections.length}
                </span>
              )}
            </div>
            
            {pendingConnections.length > 0 ? (
              <div className="space-y-3">
                {pendingConnections.slice(0, 3).map((connection) => {
                  const student = students.find(s => s.id === connection.studentId);
                  
                  return (
                    <div key={connection.id} className="p-3 border border-orange-200 bg-orange-50 rounded-lg">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {student ? `${student.firstName[0]}${student.lastName[0]}` : '?'}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">
                            {student ? `${student.firstName} ${student.lastName}` : 'Unknown Student'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(connection.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-green-600 text-white px-3 py-1 rounded text-xs font-medium hover:bg-green-700 transition-colors">
                          Accept
                        </button>
                        <button className="flex-1 bg-gray-300 text-gray-700 px-3 py-1 rounded text-xs font-medium hover:bg-gray-400 transition-colors">
                          Decline
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No pending requests</p>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">This Week</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700 text-sm">Messages Sent</span>
                </div>
                <span className="font-semibold text-gray-900">127</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 text-sm">Hours Mentored</span>
                </div>
                <span className="font-semibold text-gray-900">18.5</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Award className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-gray-700 text-sm">Goals Achieved</span>
                </div>
                <span className="font-semibold text-gray-900">12</span>
              </div>
            </div>
          </div>

          {/* Recent Feedback */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Feedback</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
            
            {feedback.length > 0 ? (
              <div className="space-y-3">
                {feedback.slice(0, 2).map((fb) => {
                  const student = students.find(s => s.id === fb.fromUserId);
                  
                  return (
                    <div key={fb.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                          {student ? student.firstName[0] : '?'}
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {student ? student.firstName : 'Anonymous'}
                        </span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < fb.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600">"{fb.comment}"</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-4">
                <Star className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No feedback yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;