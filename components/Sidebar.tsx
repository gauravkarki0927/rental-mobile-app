import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, userName, onLogout }) => {
  const router = useRouter();

  const menuItems = [
    { label: 'Profile', icon: 'person', route: '/dashboard/profile' },
    { label: 'Create Post', icon: 'add-circle', route: '/dashboard/create-post' },
    { label: 'My Posts', icon: 'list', route: '/dashboard/my-posts' },
    { label: 'Payment', icon: 'card', route: '/dashboard/payment' },
    { label: 'Invoice', icon: 'document', route: '/dashboard/invoice' },
    { label: 'Settings', icon: 'settings', route: '/dashboard/settings' },
  ];

  const handleNavigation = (route: string) => {
    router.push(route as any);
    onClose();
  };

  const handleLogout = () => {
    onLogout();
    router.push('/');
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <TouchableOpacity
          className="absolute inset-0 bg-black bg-opacity-50 z-40"
          onPress={onClose}
        />
      )}

      {/* Sidebar */}
      <View
        className={`absolute left-0 top-0 h-full bg-white shadow-lg z-50 w-64 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <ScrollView className="flex-1">
          {/* Header */}
          <View className="bg-blue-600 px-4 py-6">
            <View className="flex-row items-center justify-between mb-4">
              <View>
                <Text className="text-white text-xl font-bold">{userName}</Text>
                <Text className="text-blue-100 text-sm">Premium Member</Text>
              </View>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Menu Items */}
          <View className="px-4 py-6">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="flex-row items-center py-3 border-b border-gray-200"
                onPress={() => handleNavigation(item.route)}
              >
                <Ionicons name={item.icon as any} size={20} color="#2563eb" />
                <Text className="text-gray-800 ml-3 text-base font-medium">{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Logout Button */}
        <View className="border-t border-gray-200 px-4 py-4">
          <TouchableOpacity
            className="bg-red-600 py-3 rounded-lg flex-row items-center justify-center"
            onPress={handleLogout}
          >
            <Ionicons name="log-out" size={20} color="white" />
            <Text className="text-white font-semibold ml-2">Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
