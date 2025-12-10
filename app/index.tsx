import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Header } from '../components/Header';

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <Header showAuth={true} />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View className="bg-gradient-to-b from-blue-50 to-white px-6 py-12">
          <View className="mb-6">
            <View className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <Text className="text-white font-bold text-3xl">R</Text>
            </View>
            <Text className="text-4xl font-bold text-gray-900 mb-2">Welcome to RentHub</Text>
            <Text className="text-gray-600 text-base mb-4">
              Find your perfect rental home with ease. Browse thousands of apartments, flats, and rooms in your area.
            </Text>
          </View>

          {/* Features */}
          <View className="space-y-4">
            <View className="flex-row items-start space-x-4">
              <View className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Text className="text-blue-600 font-bold">✓</Text>
              </View>
              <View className="flex-1 ml-2 mb-2">
                <Text className="text-gray-900 font-semibold text-base">Easy Search</Text>
                <Text className="text-gray-600 text-sm">Filter properties by location, price, and type</Text>
              </View>
            </View>

            <View className="flex-row items-start space-x-4">
              <View className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Text className="text-blue-600 font-bold">✓</Text>
              </View>
              <View className="flex-1 ml-2 mb-2">
                <Text className="text-gray-900 font-semibold text-base">Direct Contact</Text>
                <Text className="text-gray-600 text-sm">Connect with landlords and property owners directly</Text>
              </View>
            </View>

            <View className="flex-row items-start space-x-4">
              <View className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Text className="text-blue-600 font-bold">✓</Text>
              </View>
              <View className="flex-1 ml-2 mb-2">
                <Text className="text-gray-900 font-semibold text-base">List Your Property</Text>
                <Text className="text-gray-600 text-sm">Post your room or apartment and find tenants quickly</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Info Section */}
        <View className="px-6 py-2 space-y-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-3">How It Works</Text>
            <View className="space-y-4">
              <View className="bg-gray-50 p-4 rounded-lg">
                <Text className="text-blue-600 font-bold text-lg mb-2">Step 1: Register</Text>
                <Text className="text-gray-600 text-sm">Create your account with email and phone number</Text>
              </View>
              <View className="bg-gray-50 p-4 rounded-lg">
                <Text className="text-blue-600 font-bold text-lg mb-2">Step 2: Browse</Text>
                <Text className="text-gray-600 text-sm">Search and filter properties based on your preferences</Text>
              </View>
              <View className="bg-gray-50 p-4 rounded-lg">
                <Text className="text-blue-600 font-bold text-lg mb-2">Step 3: Connect</Text>
                <Text className="text-gray-600 text-sm">Contact landlords directly and schedule viewings</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
