import { Link } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const Header: React.FC<{ showAuth?: boolean }> = ({ showAuth = false }) => {
  return (
    <View className="w-full bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between mt-12">
      <View className="flex-row items-center space-x-4">
        <View className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
          <Text className="text-white font-bold text-lg">R</Text>
        </View>
        <Text className="text-xl font-bold text-gray-800 ml-2">RentHub</Text>
      </View>

      {showAuth && (
        <View className="flex-row space-x-4">
          <Link className="mr-2" href="/login" asChild>
            <TouchableOpacity className="px-4 py-2 border border-blue-600 rounded-lg">
              <Text className="text-blue-600 font-semibold">Login</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/register" asChild>
            <TouchableOpacity className="px-4 py-2 bg-blue-600 rounded-lg">
              <Text className="text-white font-semibold">Sign Up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </View>
  );
};
