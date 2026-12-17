import { Text, View, Pressable } from "react-native";

import { useTheme } from "@/contexts/theme-provider";
import { useAuth } from "@/contexts/auth-provider";

const HomeIndex = () => {
  const { logout } = useAuth();
  const { toggleTheme, theme } = useTheme();

  return (
    <View className="flex-1 bg-background-100 px-4">
      <Text className="text-typography-500">Theme: {theme}</Text>
      <Pressable
        onPress={toggleTheme}
        className="mt-4 w-40 rounded-md bg-secondary-500 p-4"
      >
        <Text className="mx-auto text-white">Toggle Theme</Text>
      </Pressable>
      <Pressable
        onPress={logout}
        className="mt-4 w-40 rounded-md bg-error-500 p-4"
      >
        <Text className="mx-auto text-white">Logout</Text>
      </Pressable>
    </View>
  );
};

export default HomeIndex;
