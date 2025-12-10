import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function Invoice() {
  const router = useRouter();

  const invoices = [
    {
      id: 'INV001',
      date: '2024-12-01',
      amount: 25000,
      status: 'Paid',
      room: 'Beautiful 2BHK Apartment - Thamel',
    },
    {
      id: 'INV002',
      date: '2024-11-01',
      amount: 25000,
      status: 'Paid',
      room: 'Beautiful 2BHK Apartment - Thamel',
    },
  ];

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Invoices</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {invoices.length > 0 ? (
          <View className="space-y-3">
            {invoices.map((invoice) => (
              <TouchableOpacity
                key={invoice.id}
                className="bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                <View className="flex-row justify-between items-start mb-3">
                  <View>
                    <Text className="text-gray-900 font-bold text-base">{invoice.id}</Text>
                    <Text className="text-gray-600 text-xs mt-1">{invoice.date}</Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-gray-900 font-bold text-lg">₨{invoice.amount}</Text>
                    <View className="bg-green-100 px-2 py-1 rounded mt-1">
                      <Text className="text-green-700 text-xs font-semibold">{invoice.status}</Text>
                    </View>
                  </View>
                </View>
                <Text className="text-gray-600 text-sm">{invoice.room}</Text>
                <TouchableOpacity className="flex-row items-center mt-3">
                  <Ionicons name="download" size={16} color="#2563eb" />
                  <Text className="text-blue-600 text-sm font-semibold ml-1">Download Invoice</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View className="flex-1 items-center justify-center py-12">
            <Ionicons name="document-outline" size={64} color="#d1d5db" />
            <Text className="text-gray-500 text-lg font-semibold mt-4">No invoices yet</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
