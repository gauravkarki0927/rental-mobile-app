import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { FilterBar } from '../../../components/FilterBar';
import { RoomCard } from '../../../components/RoomCard';
import { useAuth } from '../../../context/AuthContext';
import { useRooms } from '../../../context/RoomContext';
import { RoomFilter } from '../../../types';

export default function HomePage() {
  const { user, logout } = useAuth();
  const { filteredRooms, setFilter, filter } = useRooms();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = (newFilter: RoomFilter) => {
    setFilter(newFilter);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between mt-12">
        <View className="flex-row items-center space-x-2">
          <TouchableOpacity onPress={() => setSidebarOpen(!sidebarOpen)} className="p-2">
            <Ionicons name={sidebarOpen ? 'close' : 'menu'} size={24} color="#2563eb" />
          </TouchableOpacity>
          <View className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <Text className="text-white font-bold text-lg">R</Text>
          </View>
          <Text className="text-xl font-bold text-gray-800 ml-2">RentHub</Text>
        </View>

        <TouchableOpacity onPress={() => setSidebarOpen(true)} className="p-2">
          <Ionicons name="person-circle" size={32} color="#2563eb" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="bg-white px-4 py-3 border-b border-gray-200">
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800"
          placeholder="Search rooms, flats..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Filter Bar */}
      <FilterBar onFilterChange={handleFilterChange} currentFilter={filter} />

      {/* Room List */}
      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {filteredRooms.length > 0 ? (
          <>
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </>
        ) : (
          <View className="flex-1 items-center justify-center py-12">
            <Ionicons name="home-outline" size={64} color="#d1d5db" />
            <Text className="text-gray-500 text-lg font-semibold mt-4">No rooms listed yet</Text>
            <Text className="text-gray-400 text-sm mt-2">Try adjusting your filters</Text>
          </View>
        )}
      </ScrollView>

      {/* Sidebar */}
      {/* <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userName={user?.username || 'User'}
        onLogout={logout}
      /> */}
    </View>
  );
}
