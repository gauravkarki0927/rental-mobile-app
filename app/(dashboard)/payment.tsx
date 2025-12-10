import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function Payment() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'card' },
    { id: 'esewa', name: 'eSewa', icon: 'wallet' },
    { id: 'khalti', name: 'Khalti', icon: 'wallet' },
    { id: 'bank', name: 'Bank Transfer', icon: 'cash' },
  ];

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Payment Methods</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Payment Methods */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Select Payment Method</Text>
        <View className="space-y-3 mb-8">
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => setSelectedMethod(method.id)}
              className={`p-4 rounded-lg border-2 flex-row items-center ${
                selectedMethod === method.id
                  ? 'bg-blue-50 border-blue-600'
                  : 'bg-gray-50 border-gray-300'
              }`}
            >
              <Ionicons
                name={method.icon as any}
                size={24}
                color={selectedMethod === method.id ? '#2563eb' : '#6b7280'}
              />
              <View className="flex-1 ml-4">
                <Text
                  className={`font-semibold text-base ${
                    selectedMethod === method.id ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {method.name}
                </Text>
              </View>
              {selectedMethod === method.id && (
                <Ionicons name="checkmark-circle" size={24} color="#2563eb" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Information */}
        <View className="bg-blue-50 p-4 rounded-lg mb-8">
          <Text className="text-blue-900 font-semibold text-sm mb-2">Payment Information</Text>
          <Text className="text-blue-800 text-xs leading-5">
            Your payment is secured and encrypted. We support multiple payment methods for your convenience.
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          disabled={!selectedMethod}
          className={`py-4 rounded-lg ${
            selectedMethod ? 'bg-blue-600' : 'bg-gray-400'
          }`}
        >
          <Text className="text-white text-center font-bold text-lg">Continue to Payment</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
