import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleResetPassword = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    Alert.alert('Success', 'Password reset link has been sent to your email');
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 160 }}>
        {/* Logo */}
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Text className="text-white font-bold text-3xl">R</Text>
          </View>
          <Text className="text-3xl font-bold text-gray-900">RentHub</Text>
          <Text className="text-gray-600 text-sm mt-2">Reset Your Password</Text>
        </View>

        {/* Description */}
        <Text className="text-gray-600 text-center text-sm mb-6">
          Enter your email address and we'll send you a link to reset your password.
        </Text>

        {/* Email Input */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Email Address</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholderTextColor="#999"
          />
        </View>

        {/* Reset Button */}
        <TouchableOpacity
          className="bg-blue-600 py-4 rounded-lg mb-4"
          onPress={handleResetPassword}
        >
          <Text className="text-white text-center font-bold text-lg">Send Reset Link</Text>
        </TouchableOpacity>

        {/* Back to Login */}
        <Link href="/login" asChild>
          <TouchableOpacity>
            <Text className="text-blue-600 text-center text-sm font-semibold">Back to Login</Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </View>
  );
}
