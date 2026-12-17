import { Stack } from "expo-router";

import { LightTheme } from "@/components/common/light-theme";

export default function AuthLayout() {
  return (
    <LightTheme>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          statusBarStyle: "dark",
        }}
      >
        <Stack.Screen name="index" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="create-account" />
        <Stack.Screen name="verify-otp" />
        <Stack.Screen name="set-password" />
        <Stack.Screen name="login" />
        <Stack.Screen name="forgot-password" />
      </Stack>
    </LightTheme>
  );
}
