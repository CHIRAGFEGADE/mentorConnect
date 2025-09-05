export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'mentor' | 'teacher' | 'admin';
  avatar?: string;
  bio?: string;
  expertise?: string[];
  experience?: string;
  education?: string;
  availability?: AvailabilitySlot[];
  isOnline?: boolean;
  createdAt: string;
  rating?: number;
  totalRatings?: number;
}

export interface AvailabilitySlot {
  id: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface ChatRoom {
  id: string;
  participants: string[];
  messages: Message[];
  createdAt: string;
  lastMessageAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file';
  fileName?: string;
}

export interface Connection {
  id: string;
  studentId: string;
  mentorId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  chatRoomId?: string;
}

export interface Feedback {
  id: string;
  fromUserId: string;
  toUserId: string;
  connectionId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  likes: string[];
  comments: Comment[];
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}