import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">My Profile</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Profile Header */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Ionicons name="person" size={40} color="white" />
          </View>
          <Text className="text-2xl font-bold text-gray-900">{user?.username}</Text>
          <Text className="text-gray-600 text-sm mt-1">Premium Member</Text>
        </View>

        {/* Profile Information */}
        <View className="space-y-4 mb-8">
          <View className="bg-gray-50 p-4 rounded-lg">
            <Text className="text-gray-500 text-xs font-semibold mb-1">Email</Text>
            <Text className="text-gray-900 font-semibold text-base">{user?.email}</Text>
          </View>

          <View className="bg-gray-50 p-4 rounded-lg">
            <Text className="text-gray-500 text-xs font-semibold mb-1">Phone Number</Text>
            <Text className="text-gray-900 font-semibold text-base">{user?.phone}</Text>
          </View>

          <View className="bg-gray-50 p-4 rounded-lg">
            <Text className="text-gray-500 text-xs font-semibold mb-1">Address</Text>
            <Text className="text-gray-900 font-semibold text-base">{user?.address || 'Not set'}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="space-y-3">
          <TouchableOpacity className="bg-blue-600 py-3 rounded-lg flex-row items-center justify-center">
            <Ionicons name="create" size={20} color="white" />
            <Text className="text-white font-semibold ml-2">Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-red-600 py-3 rounded-lg flex-row items-center justify-center"
            onPress={handleLogout}
          >
            <Ionicons name="log-out" size={20} color="white" />
            <Text className="text-white font-semibold ml-2">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
