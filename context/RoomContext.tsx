import React, { createContext, useContext, useMemo, useState } from 'react';
import { mockRooms } from '../data/mockData';
import { Room, RoomContextType, RoomFilter } from '../types';

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [filter, setFilter] = useState<RoomFilter>({});

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      if (filter.state && room.state !== filter.state) return false;
      if (filter.district && room.district !== filter.district) return false;
      if (filter.municipality && room.municipality !== filter.municipality) return false;
      if (filter.street && room.street !== filter.street) return false;
      if (filter.type && filter.type !== 'all' && room.type !== filter.type) return false;
      return true;
    });
  }, [rooms, filter]);

  const addRoom = (room: Room) => {
    setRooms([room, ...rooms]);
  };

  const getUserRooms = (userId: string) => {
    return rooms.filter(room => room.landlordId === userId);
  };

  return (
    <RoomContext.Provider value={{ rooms, filteredRooms, filter, setFilter, addRoom, getUserRooms }}>
      {children}
    </RoomContext.Provider>
  );
};

export const useRooms = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRooms must be used within RoomProvider');
  }
  return context;
};
