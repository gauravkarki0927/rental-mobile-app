export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  profileImage?: string;
}

export interface Room {
  id: string;
  title: string;
  price: number;
  address: string;
  state: string;
  district: string;
  municipality: string;
  street: string;
  type: 'flat' | 'room';
  description: string;
  images: string[];
  features: string[];
  createdAt: Date;
  landlordId: string;
  landlord: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface RoomContextType {
  rooms: Room[];
  filteredRooms: Room[];
  filter: RoomFilter;
  setFilter: (filter: RoomFilter) => void;
  addRoom: (room: Room) => void;
  getUserRooms: (userId: string) => Room[];
}

export interface RoomFilter {
  state?: string;
  district?: string;
  municipality?: string;
  street?: string;
  type?: 'flat' | 'room' | 'all';
}
