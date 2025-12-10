import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { RoomCard } from '../../components/RoomCard';
import { useAuth } from '../../context/AuthContext';
import { useRooms } from '../../context/RoomContext';

export default function MyPosts() {
  const router = useRouter();
  const { user } = useAuth();
  const { getUserRooms } = useRooms();

  const userRooms = user ? getUserRooms(user.id) : [];

  const handleDeletePost = (roomId: string) => {
    Alert.alert('Delete Post', 'Are you sure you want to delete this post?', [
      { text: 'Cancel', onPress: () => {} },
      { text: 'Delete', onPress: () => Alert.alert('Deleted', 'Post deleted successfully') },
    ]);
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">My Posts</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {userRooms.length > 0 ? (
          <>
            {userRooms.map((room) => (
              <View key={room.id} className="mb-4">
                <RoomCard room={room} />
                <View className="flex-row space-x-2 mt-2">
                  <TouchableOpacity className="flex-1 bg-blue-600 py-2 rounded-lg flex-row items-center justify-center">
                    <Ionicons name="create" size={16} color="white" />
                    <Text className="text-white font-semibold ml-2">Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-1 bg-red-600 py-2 rounded-lg flex-row items-center justify-center"
                    onPress={() => handleDeletePost(room.id)}
                  >
                    <Ionicons name="trash" size={16} color="white" />
                    <Text className="text-white font-semibold ml-2">Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        ) : (
          <View className="flex-1 items-center justify-center py-12">
            <Ionicons name="document-outline" size={64} color="#d1d5db" />
            <Text className="text-gray-500 text-lg font-semibold mt-4">No posts yet</Text>
            <Text className="text-gray-400 text-sm mt-2">Create your first post to get started</Text>
            <TouchableOpacity
              className="mt-4 bg-blue-600 px-6 py-3 rounded-lg"
              onPress={() => router.push('/dashboard/create-post' as any)}
            >
              <Text className="text-white font-semibold">Create Post</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
