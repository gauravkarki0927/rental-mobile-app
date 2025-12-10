import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useRooms } from '../../context/RoomContext';
import { Room } from '../../types';

export default function CreatePost() {
  const router = useRouter();
  const { user } = useAuth();
  const { addRoom } = useRooms();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    address: '',
    state: '',
    district: '',
    municipality: '',
    street: '',
    type: 'flat' as 'flat' | 'room',
    description: '',
    features: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.price || !formData.address || !formData.description) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const newRoom: Room = {
      id: 'room' + Date.now(),
      title: formData.title,
      price: parseInt(formData.price),
      address: formData.address,
      state: formData.state,
      district: formData.district,
      municipality: formData.municipality,
      street: formData.street,
      type: formData.type,
      description: formData.description,
      images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop'],
      features: formData.features.split(',').map(f => f.trim()).filter(f => f),
      createdAt: new Date(),
      landlordId: user?.id || 'user1',
      landlord: {
        name: user?.username || 'User',
        email: user?.email || 'user@example.com',
        phone: user?.phone || '9800000000',
        address: user?.address || 'Not set',
      },
    };

    addRoom(newRoom);
    Alert.alert('Success', 'Room posted successfully');
    router.back();
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Create Post</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Title */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Room Title</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="e.g., Beautiful 2BHK Apartment"
            value={formData.title}
            onChangeText={(value) => handleInputChange('title', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* Price */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Monthly Price (₨)</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter price"
            value={formData.price}
            onChangeText={(value) => handleInputChange('price', value)}
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </View>

        {/* Address */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Address</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter full address"
            value={formData.address}
            onChangeText={(value) => handleInputChange('address', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* State */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">State</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="e.g., Bagmati"
            value={formData.state}
            onChangeText={(value) => handleInputChange('state', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* District */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">District</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="e.g., Kathmandu"
            value={formData.district}
            onChangeText={(value) => handleInputChange('district', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* Municipality */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Municipality</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="e.g., Kathmandu Metropolitan City"
            value={formData.municipality}
            onChangeText={(value) => handleInputChange('municipality', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* Street */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Street</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter street name"
            value={formData.street}
            onChangeText={(value) => handleInputChange('street', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* Type */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Room Type</Text>
          <View className="flex-row space-x-4">
            <TouchableOpacity
              onPress={() => handleInputChange('type', 'flat')}
              className={`flex-1 border rounded-lg py-3 items-center ${
                formData.type === 'flat' ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
              }`}
            >
              <Text className={formData.type === 'flat' ? 'text-white font-semibold' : 'text-gray-700 font-semibold'}>
                Flat
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleInputChange('type', 'room')}
              className={`flex-1 border rounded-lg py-3 items-center ${
                formData.type === 'room' ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
              }`}
            >
              <Text className={formData.type === 'room' ? 'text-white font-semibold' : 'text-gray-700 font-semibold'}>
                Single Room
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Description</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Describe the room/property"
            value={formData.description}
            onChangeText={(value) => handleInputChange('description', value)}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
            textAlignVertical="top"
          />
        </View>

        {/* Features */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Features (comma separated)</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="e.g., WiFi, Parking, Kitchen, Balcony"
            value={formData.features}
            onChangeText={(value) => handleInputChange('features', value)}
            placeholderTextColor="#999"
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          className="bg-blue-600 py-4 rounded-lg mb-4"
          onPress={handleSubmit}
        >
          <Text className="text-white text-center font-bold text-lg">Post Room</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
