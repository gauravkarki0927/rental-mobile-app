import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function Settings() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Settings</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Notifications */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Notifications</Text>
        <View className="bg-gray-50 p-4 rounded-lg mb-6 flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-base">Push Notifications</Text>
            <Text className="text-gray-600 text-xs mt-1">Receive alerts about new listings</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#d1d5db', true: '#2563eb' }}
            thumbColor={notifications ? '#fff' : '#f3f4f6'}
          />
        </View>

        <View className="bg-gray-50 p-4 rounded-lg mb-6 flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-base">Email Updates</Text>
            <Text className="text-gray-600 text-xs mt-1">Get updates via email</Text>
          </View>
          <Switch
            value={emailUpdates}
            onValueChange={setEmailUpdates}
            trackColor={{ false: '#d1d5db', true: '#2563eb' }}
            thumbColor={emailUpdates ? '#fff' : '#f3f4f6'}
          />
        </View>

        {/* Display */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Display</Text>
        <View className="bg-gray-50 p-4 rounded-lg mb-6 flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-base">Dark Mode</Text>
            <Text className="text-gray-600 text-xs mt-1">Enable dark theme</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#d1d5db', true: '#2563eb' }}
            thumbColor={darkMode ? '#fff' : '#f3f4f6'}
          />
        </View>

        {/* Account */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Account</Text>
        <TouchableOpacity className="bg-gray-50 p-4 rounded-lg mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="lock-closed" size={20} color="#2563eb" />
            <Text className="text-gray-900 font-semibold text-base ml-3">Change Password</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity className="bg-gray-50 p-4 rounded-lg mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="shield" size={20} color="#2563eb" />
            <Text className="text-gray-900 font-semibold text-base ml-3">Privacy Policy</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity className="bg-gray-50 p-4 rounded-lg mb-6 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="document-text" size={20} color="#2563eb" />
            <Text className="text-gray-900 font-semibold text-base ml-3">Terms & Conditions</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        {/* Danger Zone */}
        <Text className="text-lg font-bold text-red-600 mb-4">Danger Zone</Text>
        <TouchableOpacity className="bg-red-50 p-4 rounded-lg flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="trash" size={20} color="#dc2626" />
            <Text className="text-red-600 font-semibold text-base ml-3">Delete Account</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fca5a5" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
