import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useRooms } from '../../context/RoomContext';
import { formatTimeAgo } from '../../utils/timeUtils';

export default function RoomDetails() {
  const { id } = useLocalSearchParams();
  const { rooms } = useRooms();
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const room = rooms.find(r => r.id === id);

  if (!room) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-600 text-lg">Room not found</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text className="text-blue-600 font-semibold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleApply = () => {
    Alert.alert('Success', 'Application sent to landlord. They will contact you soon.');
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Room Details</Text>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Slider */}
        <View className="relative">
          <Image
            source={{ uri: room.images[currentImageIndex] }}
            className="w-full h-80"
            resizeMode="cover"
          />
          {room.images.length > 1 && (
            <>
              <TouchableOpacity
                className="absolute left-2 top-1/2 bg-black bg-opacity-50 p-2 rounded-full"
                onPress={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                disabled={currentImageIndex === 0}
              >
                <Ionicons name="chevron-back" size={20} color="white" />
              </TouchableOpacity>
              <TouchableOpacity
                className="absolute right-2 top-1/2 bg-black bg-opacity-50 p-2 rounded-full"
                onPress={() => setCurrentImageIndex(Math.min(room.images.length - 1, currentImageIndex + 1))}
                disabled={currentImageIndex === room.images.length - 1}
              >
                <Ionicons name="chevron-forward" size={20} color="white" />
              </TouchableOpacity>
              <View className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black bg-opacity-50 px-3 py-1 rounded-full">
                <Text className="text-white text-xs font-semibold">
                  {currentImageIndex + 1} / {room.images.length}
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Basic Info */}
        <View className="px-4 py-4 border-b border-gray-200">
          <View className="flex-row justify-between items-start mb-3">
            <View className="flex-1">
              <Text className="text-3xl font-bold text-gray-900">Rs.{room.price}</Text>
              <Text className="text-gray-600 text-sm mt-1">{room.address}</Text>
            </View>
            <Text className="text-gray-400 text-xs">{formatTimeAgo(room.createdAt)}</Text>
          </View>
          <View className="flex-row space-x-2">
            <View className="bg-blue-100 px-3 py-1 rounded-full">
              <Text className="text-blue-600 text-xs font-semibold capitalize">
                {room.type === 'flat' ? 'Flat' : 'Single Room'}
              </Text>
            </View>
            <View className="bg-green-100 px-3 py-1 rounded-full">
              <Text className="text-green-600 text-xs font-semibold">Available</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View className="px-4 py-4 border-b border-gray-200">
          <Text className="text-lg font-bold text-gray-900 mb-2">Description</Text>
          <Text className="text-gray-600 text-sm leading-5">{room.description}</Text>
        </View>

        {/* Features */}
        <View className="px-4 py-4 border-b border-gray-200">
          <Text className="text-lg font-bold text-gray-900 mb-3">Room Features</Text>
          <View className="flex-row flex-wrap">
            {room.features.map((feature, index) => (
              <View key={index} className="bg-blue-50 border border-blue-200 px-3 py-2 rounded-lg mb-2 mr-2">
                <Text className="text-blue-700 text-xs font-semibold">{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Landlord Info */}
        <View className="px-4 py-4 border-b border-gray-200">
          <Text className="text-lg font-bold text-gray-900 mb-4">Landlord Information</Text>
          <View className="bg-gray-50 p-4 rounded-lg space-y-3">
            <View>
              <Text className="text-gray-500 text-xs font-semibold">Name</Text>
              <Text className="text-gray-900 font-semibold text-sm mt-1">{room.landlord.name}</Text>
            </View>
            <View>
              <Text className="text-gray-500 text-xs font-semibold">Email</Text>
              <Text className="text-blue-600 text-sm mt-1">{room.landlord.email}</Text>
            </View>
            <View>
              <Text className="text-gray-500 text-xs font-semibold">Phone</Text>
              <Text className="text-gray-900 font-semibold text-sm mt-1">{room.landlord.phone}</Text>
            </View>
            <View>
              <Text className="text-gray-500 text-xs font-semibold">Address</Text>
              <Text className="text-gray-900 font-semibold text-sm mt-1">{room.landlord.address}</Text>
            </View>
          </View>
        </View>

        {/* Apply Button */}
        <View className="px-4 py-4">
          <TouchableOpacity
            className="bg-blue-600 py-4 rounded-lg"
            onPress={handleApply}
          >
            <Text className="text-white text-center font-bold text-lg">Apply Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
