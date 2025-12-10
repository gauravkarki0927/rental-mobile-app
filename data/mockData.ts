import { Room, User } from '../types';

export const mockUsers: { [key: string]: User } = {
  'user1': {
    id: 'user1',
    username: 'John Doe',
    email: 'john@example.com',
    phone: '9841234567',
    address: 'Kathmandu, Nepal',
  },
  'user2': {
    id: 'user2',
    username: 'Jane Smith',
    email: 'jane@example.com',
    phone: '9849876543',
    address: 'Lalitpur, Nepal',
  },
};

export const mockRooms: Room[] = [
  {
    id: '1',
    title: 'Beautiful 2BHK Apartment',
    price: 25000,
    address: 'Thamel, Kathmandu',
    state: 'Bagmati',
    district: 'Kathmandu',
    municipality: 'Kathmandu Metropolitan City',
    street: 'Thamel Marg',
    type: 'flat',
    description: 'Spacious 2 bedroom, 1 bathroom apartment with modern amenities. Close to restaurants and shops.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop',
    ],
    features: ['WiFi', 'Parking', 'Kitchen', 'Balcony', 'Hot Water'],
    createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    landlordId: 'user1',
    landlord: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9841234567',
      address: 'Kathmandu, Nepal',
    },
  },
  {
    id: '2',
    title: 'Cozy Single Room with Attached Bath',
    price: 12000,
    address: 'Patan, Lalitpur',
    state: 'Bagmati',
    district: 'Lalitpur',
    municipality: 'Lalitpur Metropolitan City',
    street: 'Mangal Bazar',
    type: 'room',
    description: 'Single room with attached bathroom. Quiet neighborhood, suitable for students.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop',
    ],
    features: ['WiFi', 'Hot Water', 'Study Table', 'Fan'],
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    landlordId: 'user2',
    landlord: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '9849876543',
      address: 'Lalitpur, Nepal',
    },
  },
  {
    id: '3',
    title: '3BHK Modern Flat with Terrace',
    price: 45000,
    address: 'Baneshwor, Kathmandu',
    state: 'Bagmati',
    district: 'Kathmandu',
    municipality: 'Kathmandu Metropolitan City',
    street: 'Baneshwor Road',
    type: 'flat',
    description: 'Luxurious 3 bedroom flat with modern kitchen, terrace garden and excellent ventilation.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=400&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9bc841d67f5c?w=500&h=400&fit=crop',
    ],
    features: ['WiFi', 'Parking', 'Gym', 'Garden', 'Security', 'Hot Water', 'Modular Kitchen'],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    landlordId: 'user1',
    landlord: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9841234567',
      address: 'Kathmandu, Nepal',
    },
  },
  {
    id: '4',
    title: 'Budget Friendly Room in Shared House',
    price: 8000,
    address: 'Bhaktapur, Bhaktapur',
    state: 'Bagmati',
    district: 'Bhaktapur',
    municipality: 'Bhaktapur Municipality',
    street: 'Taumadhi Square',
    type: 'room',
    description: 'Affordable room in a shared house with common kitchen and living area.',
    images: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=400&fit=crop',
    ],
    features: ['Shared Kitchen', 'Common Area', 'WiFi', 'Electricity'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    landlordId: 'user2',
    landlord: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '9849876543',
      address: 'Lalitpur, Nepal',
    },
  },
];

export const states = ['Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpaschim'];

export const districts: { [key: string]: string[] } = {
  'Bagmati': ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
  'Gandaki': ['Pokhara', 'Kaski', 'Lamjung'],
  'Lumbini': ['Butwal', 'Rupandehi', 'Arghakhanchi'],
  'Karnali': ['Surkhet', 'Dailekh', 'Jajarkot'],
  'Sudurpaschim': ['Dhangadhi', 'Kailali', 'Dadeldhura'],
};

export const municipalities: { [key: string]: string[] } = {
  'Kathmandu': ['Kathmandu Metropolitan City', 'Madhyapur Thimi', 'Nagarkot'],
  'Lalitpur': ['Lalitpur Metropolitan City', 'Konjyosom', 'Bungamati'],
  'Bhaktapur': ['Bhaktapur Municipality', 'Nagarkot Municipality'],
};
