import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('password');
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await login(email, password);
      router.replace('/(dashboard)/(main)');
    } catch (error) {
      Alert.alert('Login Error', 'Invalid email or password');
    }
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
          <Text className="text-gray-600 text-sm mt-2">Welcome Back</Text>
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

        {/* Password Input */}
        <View className="mb-2">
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

        {/* Forgot Password Link */}
        <Link href="/forgot-password" asChild>
          <TouchableOpacity className="mb-6">
            <Text className="text-blue-600 text-sm font-semibold">Forgot password?</Text>
          </TouchableOpacity>
        </Link>

        {/* Login Button */}
        <TouchableOpacity
          className="bg-blue-600 py-4 rounded-lg mb-4"
          onPress={handleLogin}
        >
          <Text className="text-white text-center font-bold text-lg">Login</Text>
        </TouchableOpacity>

        {/* Register Link */}
        <View className="flex-row items-center justify-center">
          <Text className="text-gray-600 text-sm">Don't have an account? </Text>
          <Link href="/register" asChild>
            <TouchableOpacity>
              <Text className="text-blue-600 font-bold text-sm">Register Now</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
}
