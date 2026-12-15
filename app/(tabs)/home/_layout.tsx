import { Stack } from "expo-router";

import { useTheme } from "@/contexts/theme-provider";
import { ThemeEnum } from "@/utils/enum/theme-enum";

export default function Layout() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        statusBarAnimation: "fade",
        statusBarStyle: theme === ThemeEnum.LIGHT ? "dark" : "light",
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}
