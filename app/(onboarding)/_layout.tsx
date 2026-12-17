import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { LightTheme } from "@/components/common/light-theme";

export default function OnboardingLayout() {
  return (
    <LightTheme>
      <SafeAreaView className="flex-1 bg-white">
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            statusBarStyle: "dark",
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding-basic-info" />
          <Stack.Screen name="onboarding-category-info" />
        </Stack>
      </SafeAreaView>
    </LightTheme>
  );
}
