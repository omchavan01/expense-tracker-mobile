import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { NetInfoProvider } from "@/contexts/net-info-provider";

export default function OnboardingLayout() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <NetInfoProvider>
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
      </NetInfoProvider>
    </SafeAreaView>
  );
}
