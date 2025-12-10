import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Room } from '../types';
import { formatTimeAgo } from '../utils/timeUtils';

interface RoomCardProps {
  room: Room;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <Link href={`/room/${room.id}`} asChild>
      <TouchableOpacity className="bg-white rounded-lg shadow-md overflow-hidden mb-4 border border-gray-200">
        {/* Image */}
        <Image
          source={{ uri: room.images[0] }}
          style={{ width: '100%', height: 200 }}
          resizeMode="cover"
        />

        {/* Content */}
        <View className="p-4">
          {/* Top row: Price, Address, Type | Time */}
          <View className="flex-row justify-between items-start mb-3">
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900">Rs.{room.price}</Text>
              <Text className="text-gray-600 text-sm mt-1">{room.address}</Text>
              <Text className="text-gray-500 text-xs mt-1 capitalize">{room.type === 'flat' ? 'Flat' : 'Single Room'}</Text>
            </View>
            <Text className="text-gray-400 text-xs">{formatTimeAgo(room.createdAt)}</Text>
          </View>

          {/* Apply Button */}
          <TouchableOpacity className="bg-blue-600 py-2 rounded-lg mt-3">
            <Text className="text-white text-center font-semibold">Apply</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
