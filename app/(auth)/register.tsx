import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    if (!username || !email || !phone || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      await register(username, email, phone, password);
      router.replace('/(dashboard)/(main)');
    } catch (error) {
      Alert.alert('Registration Error', 'Failed to create account');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 80 }}>
        {/* Logo */}
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Text className="text-white font-bold text-3xl">R</Text>
          </View>
          <Text className="text-3xl font-bold text-gray-900">RentHub</Text>
          <Text className="text-gray-600 text-sm mt-2">Create Your Account</Text>
        </View>

        {/* Username Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Full Name</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter your full name"
            value={username}
            onChangeText={setUsername}
            placeholderTextColor="#999"
          />
        </View>

        {/* Email Input */}
        <View className="mb-4">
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

        {/* Phone Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Phone Number</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter your phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor="#999"
          />
        </View>

        {/* Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Password</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#999"
          />
        </View>

        {/* Confirm Password Input */}
        <View className="mb-6">
          <Text className="text-gray-700 font-semibold text-sm mb-2">Confirm Password</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholderTextColor="#999"
          />
        </View>

        {/* Register Button */}
        <TouchableOpacity
          className="bg-blue-600 py-4 rounded-lg mb-4"
          onPress={handleRegister}
        >
          <Text className="text-white text-center font-bold text-lg">Sign Up</Text>
        </TouchableOpacity>

        {/* Login Link */}
        <View className="flex-row items-center justify-center">
          <Text className="text-gray-600 text-sm">Already have an account? </Text>
          <Link href="/login" asChild>
            <TouchableOpacity>
              <Text className="text-blue-600 font-bold text-sm">Login Now</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
}
