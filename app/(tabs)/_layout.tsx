import { useState } from "react";
import { StatusBar, Pressable, Text, View } from "react-native";
import { Tabs, useRouter } from "expo-router";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";
import {
  ChartNoAxesCombined,
  Landmark,
  LayoutDashboard,
  Settings,
  Plus,
} from "lucide-react-native";

import { useTheme } from "@/contexts/theme-provider";
import { ThemeEnum } from "@/utils/enum/theme-enum";
import AddTransactionModal from "../add-transaction";

[ChartNoAxesCombined, Landmark, LayoutDashboard, Settings].forEach(
  IconComponent =>
    cssInterop(IconComponent, {
      className: { target: "style", nativeStyleToProp: { color: true } },
    }),
);

const CustomTabBar = ({
  state,
  setIsModalOpen,
}: BottomTabBarProps & {
  setIsModalOpen: (showModal: boolean) => void;
}) => {
  const router = useRouter();

  const tabRoutes: Record<string, string> = {
    "home/index": "/(tabs)/home",
    "transactions/index": "/(tabs)/transactions",
    "analytics/index": "/(tabs)/analytics",
    "settings/index": "/(tabs)/settings",
  };

  const tabs = [
    {
      routeName: "home/index",
      label: "Home",
      Icon: LayoutDashboard,
    },
    {
      routeName: "transactions/index",
      label: "Spends",
      Icon: Landmark,
    },
    {
      routeName: "analytics/index",
      label: "Analytics",
      Icon: ChartNoAxesCombined,
    },
    {
      routeName: "settings/index",
      label: "Settings",
      Icon: Settings,
    },
  ];

  const handleTabPress = (routeName: string) => {
    const targetRoute = tabRoutes[routeName];

    if (targetRoute) {
      router.push(targetRoute as Parameters<typeof router.push>[0]);
    }
  };

  const renderTab = (
    routeName: string,
    label: string,
    Icon: typeof LayoutDashboard,
  ) => {
    const isFocused = state.routes[state.index]?.name === routeName;

    return (
      <Pressable
        key={routeName}
        className="flex-1 items-center justify-center"
        onPress={() => handleTabPress(routeName)}
      >
        <Icon
          size={18}
          strokeWidth={isFocused ? 2.5 : 2}
          className={
            isFocused ? "text-tabIcon-active" : "text-tabIcon-inactive"
          }
        />

        <Text
          className={`mt-2 text-xs ${isFocused ? "text-tabIcon-active" : "text-tabIcon-inactive"}`}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View className="h-[95px] flex-row items-center border-t border-tabBar-border bg-tabBar-background">
      {renderTab(tabs[0].routeName, tabs[0].label, tabs[0].Icon)}

      {renderTab(tabs[1].routeName, tabs[1].label, tabs[1].Icon)}

      <View className="mb-4 flex-1 items-center justify-center">
        <Pressable
          className="size-20 items-center justify-center rounded-full bg-primary-700"
          onPress={() => setIsModalOpen(true)}
        >
          <Plus color="#FFFFFF" size={40} />
        </Pressable>
      </View>

      {renderTab(tabs[2].routeName, tabs[2].label, tabs[2].Icon)}

      {renderTab(tabs[3].routeName, tabs[3].label, tabs[3].Icon)}
    </View>
  );
};

const TabsLayout = () => {
  const { theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <StatusBar
        barStyle={theme === ThemeEnum.LIGHT ? "dark-content" : "light-content"}
        backgroundColor={theme === ThemeEnum.LIGHT ? "white" : "#111111"}
      />

      <SafeAreaView
        edges={["top", "left", "right"]}
        className="flex-1 bg-background-0"
      >
        <Tabs
          tabBar={props => (
            <CustomTabBar {...props} setIsModalOpen={setIsModalOpen} />
          )}
          screenOptions={{
            headerShown: false,
            animation: theme === ThemeEnum.LIGHT ? "shift" : "none",
            tabBarHideOnKeyboard: true,
          }}
        >
          <Tabs.Screen
            name="home/index"
            options={{
              title: "Home",
            }}
          />

          <Tabs.Screen
            name="transactions/index"
            options={{
              title: "Spends",
            }}
          />

          <Tabs.Screen
            name="analytics/index"
            options={{
              title: "Analytics",
            }}
          />

          <Tabs.Screen
            name="settings/index"
            options={{
              title: "Settings",
            }}
          />
        </Tabs>
      </SafeAreaView>
      <AddTransactionModal
        showModal={isModalOpen}
        setShowModal={setIsModalOpen}
      />
    </>
  );
};

export default TabsLayout;
