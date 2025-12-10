import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { districts, municipalities, states } from '../data/mockData';
import { RoomFilter } from '../types';

interface FilterBarProps {
  onFilterChange: (filter: RoomFilter) => void;
  currentFilter: RoomFilter;
}

export const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange, currentFilter }) => {
  const [expandedFilters, setExpandedFilters] = useState<{ [key: string]: boolean }>({});

  const toggleFilter = (filterName: string) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  const handleFilterChange = (key: keyof RoomFilter, value: string) => {
    onFilterChange({
      ...currentFilter,
      [key]: value,
    });
  };

  const getDistrictsForState = (state: string | undefined) => {
    return state && state in districts ? districts[state as keyof typeof districts] : [];
  };

  const getMunicipalitiesForDistrict = (district: string | undefined) => {
    return district && district in municipalities ? municipalities[district as keyof typeof municipalities] : [];
  };

  return (
    <View className="bg-white border-b border-gray-200 px-4 py-3">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-2">
        {/* State Filter */}
        <View className="mr-2">
          <TouchableOpacity
            className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
            onPress={() => toggleFilter('state')}
          >
            <Text className="text-gray-700 text-sm font-medium">
              {currentFilter.state || 'State'}
            </Text>
          </TouchableOpacity>
          {expandedFilters.state && (
            <View className="absolute top-12 left-0 bg-white border border-gray-300 rounded-lg z-10 w-40">
              <Picker
                selectedValue={currentFilter.state || ''}
                onValueChange={(value) => {
                  handleFilterChange('state', value);
                  toggleFilter('state');
                }}
              >
                <Picker.Item label="Select State" value="" />
                {states.map(state => (
                  <Picker.Item key={state} label={state} value={state} />
                ))}
              </Picker>
            </View>
          )}
        </View>

        {/* District Filter */}
        {currentFilter.state && (
          <View className="mr-2">
            <TouchableOpacity
              className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
              onPress={() => toggleFilter('district')}
            >
              <Text className="text-gray-700 text-sm font-medium">
                {currentFilter.district || 'District'}
              </Text>
            </TouchableOpacity>
            {expandedFilters.district && (
              <View className="absolute top-12 left-32 bg-white border border-gray-300 rounded-lg z-10 w-40">
                <Picker
                  selectedValue={currentFilter.district || ''}
                  onValueChange={(value) => {
                    handleFilterChange('district', value);
                    toggleFilter('district');
                  }}
                >
                  <Picker.Item label="Select District" value="" />
                  {getDistrictsForState(currentFilter.state).map(district => (
                    <Picker.Item key={district} label={district} value={district} />
                  ))}
                </Picker>
              </View>
            )}
          </View>
        )}

        {/* Municipality Filter */}
        {currentFilter.district && (
          <View className="mr-2">
            <TouchableOpacity
              className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
              onPress={() => toggleFilter('municipality')}
            >
              <Text className="text-gray-700 text-sm font-medium">
                {currentFilter.municipality || 'Municipality'}
              </Text>
            </TouchableOpacity>
            {expandedFilters.municipality && (
              <View className="absolute top-12 left-64 bg-white border border-gray-300 rounded-lg z-10 w-40">
                <Picker
                  selectedValue={currentFilter.municipality || ''}
                  onValueChange={(value) => {
                    handleFilterChange('municipality', value);
                    toggleFilter('municipality');
                  }}
                >
                  <Picker.Item label="Select Municipality" value="" />
                  {getMunicipalitiesForDistrict(currentFilter.district).map(muni => (
                    <Picker.Item key={muni} label={muni} value={muni} />
                  ))}
                </Picker>
              </View>
            )}
          </View>
        )}

        {/* Type Filter */}
        <View className="mr-2">
          <TouchableOpacity
            className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
            onPress={() => toggleFilter('type')}
          >
            <Text className="text-gray-700 text-sm font-medium">
              {currentFilter.type === 'all' || !currentFilter.type ? 'Type' : currentFilter.type === 'flat' ? 'Flat' : 'Room'}
            </Text>
          </TouchableOpacity>
          {expandedFilters.type && (
            <View className="absolute top-12 bg-white border border-gray-300 rounded-lg z-10 w-40">
              <Picker
                selectedValue={currentFilter.type || 'all'}
                onValueChange={(value) => {
                  handleFilterChange('type', value as 'flat' | 'room' | 'all');
                  toggleFilter('type');
                }}
              >
                <Picker.Item label="All Types" value="all" />
                <Picker.Item label="Flat" value="flat" />
                <Picker.Item label="Room" value="room" />
              </Picker>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};
