import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { RoomProvider } from "../context/RoomContext";
import "./global.css";

export default function RootLayout() {
  return (
    <AuthProvider>
      <RoomProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="(auth)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="(dashboard)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="room"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </RoomProvider>
    </AuthProvider>
  );
}
