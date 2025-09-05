import { User, ChatRoom, Connection, Feedback, Post, Message } from '../types';
import { generateId } from './auth';

// Initialize default data if not exists
export const initializeStorage = (): void => {
  if (!localStorage.getItem('users')) {
    const defaultUsers: User[] = [
      {
        id: 'admin-1',
        email: 'admin@mentorship.com',
        password: btoa('admin123'),
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        bio: 'Platform administrator',
        createdAt: new Date().toISOString(),
        isOnline: false
      },
      {
        id: 'mentor-1',
        email: 'john.mentor@email.com',
        password: btoa('password123'),
        firstName: 'John',
        lastName: 'Smith',
        role: 'mentor',
        bio: 'Senior Software Engineer with 8+ years experience in full-stack development',
        expertise: ['JavaScript', 'React', 'Node.js', 'Python'],
        experience: '8 years in software development',
        education: 'MS Computer Science',
        createdAt: new Date().toISOString(),
        isOnline: true,
        rating: 4.8,
        totalRatings: 25
      },
      {
        id: 'teacher-1',
        email: 'sarah.teacher@email.com',
        password: btoa('password123'),
        firstName: 'Sarah',
        lastName: 'Johnson',
        role: 'teacher',
        bio: 'Computer Science Professor with expertise in algorithms and data structures',
        expertise: ['Algorithms', 'Data Structures', 'Machine Learning', 'Python'],
        experience: '12 years in academia',
        education: 'PhD Computer Science',
        createdAt: new Date().toISOString(),
        isOnline: true,
        rating: 4.9,
        totalRatings: 40
      }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    localStorage.setItem('chatRooms', JSON.stringify([]));
    localStorage.setItem('connections', JSON.stringify([]));
    localStorage.setItem('feedback', JSON.stringify([]));
    localStorage.setItem('posts', JSON.stringify([]));
  }
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User): void => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === user.id);
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem('users', JSON.stringify(users));
};

export const getChatRooms = (): ChatRoom[] => {
  const chatRooms = localStorage.getItem('chatRooms');
  return chatRooms ? JSON.parse(chatRooms) : [];
};

export const saveChatRoom = (chatRoom: ChatRoom): void => {
  const chatRooms = getChatRooms();
  const existingIndex = chatRooms.findIndex(cr => cr.id === chatRoom.id);
  if (existingIndex >= 0) {
    chatRooms[existingIndex] = chatRoom;
  } else {
    chatRooms.push(chatRoom);
  }
  localStorage.setItem('chatRooms', JSON.stringify(chatRooms));
};

export const addMessage = (chatRoomId: string, message: Message): void => {
  const chatRooms = getChatRooms();
  const chatRoom = chatRooms.find(cr => cr.id === chatRoomId);
  if (chatRoom) {
    chatRoom.messages.push(message);
    chatRoom.lastMessageAt = message.timestamp;
    localStorage.setItem('chatRooms', JSON.stringify(chatRooms));
  }
};

export const getConnections = (): Connection[] => {
  const connections = localStorage.getItem('connections');
  return connections ? JSON.parse(connections) : [];
};

export const saveConnection = (connection: Connection): void => {
  const connections = getConnections();
  const existingIndex = connections.findIndex(c => c.id === connection.id);
  if (existingIndex >= 0) {
    connections[existingIndex] = connection;
  } else {
    connections.push(connection);
  }
  localStorage.setItem('connections', JSON.stringify(connections));
};

export const getFeedback = (): Feedback[] => {
  const feedback = localStorage.getItem('feedback');
  return feedback ? JSON.parse(feedback) : [];
};

export const saveFeedback = (feedback: Feedback): void => {
  const feedbackList = getFeedback();
  feedbackList.push(feedback);
  localStorage.setItem('feedback', JSON.stringify(feedbackList));
};

export const getPosts = (): Post[] => {
  const posts = localStorage.getItem('posts');
  return posts ? JSON.parse(posts) : [];
};

export const savePost = (post: Post): void => {
  const posts = getPosts();
  const existingIndex = posts.findIndex(p => p.id === post.id);
  if (existingIndex >= 0) {
    posts[existingIndex] = post;
  } else {
    posts.push(post);
  }
  localStorage.setItem('posts', JSON.stringify(posts));
};