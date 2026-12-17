import { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { Tabs } from "expo-router";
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
import AddTransactionModal from "../add-transaction";
import { ThemeEnum } from "@/utils/enum/theme-enum";
import { CustomTabBarProps, TabConfig, TabItemProps } from "@/utils/lib/types";

const TABS: TabConfig[] = [
  { name: "home", label: "Home", Icon: LayoutDashboard },
  { name: "transactions", label: "Spends", Icon: Landmark },
  { name: "analytics", label: "Analytics", Icon: ChartNoAxesCombined },
  { name: "settings", label: "Settings", Icon: Settings },
];
const LEFT_TABS = TABS.slice(0, 2);
const RIGHT_TABS = TABS.slice(2);

[...TABS.map(tab => tab.Icon), Plus].forEach(IconComponent =>
  cssInterop(IconComponent, {
    className: { target: "style", nativeStyleToProp: { color: true } },
  }),
);

const TabItem = ({ label, Icon, isFocused, onPress }: TabItemProps) => {
  const colorClass = isFocused
    ? "text-tabIcon-active"
    : "text-tabIcon-inactive";

  return (
    <Pressable className="flex-1 items-center justify-center" onPress={onPress}>
      <Icon
        size={18}
        strokeWidth={isFocused ? 2.5 : 2}
        className={colorClass}
      />
      <Text className={`mt-2 text-xs ${colorClass}`}>{label}</Text>
    </Pressable>
  );
};

const CustomTabBar = ({
  state,
  emitter,
  insets,
  navigateToTab,
  setIsModalOpen,
}: CustomTabBarProps) => {
  const focusedName = state.routes[state.index]?.name;

  const handleTabPress = (name: string) => {
    const route = state.routes.find(r => r.name === name);
    if (!route) return;

    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (name !== focusedName && !event.defaultPrevented) {
      navigateToTab(route.key);
    }
  };

  const renderTabs = (tabs: TabConfig[]) =>
    tabs.map(({ name, label, Icon }) => (
      <TabItem
        key={name}
        label={label}
        Icon={Icon}
        isFocused={name === focusedName}
        onPress={() => handleTabPress(name)}
      />
    ));

  return (
    <View
      className="flex-row items-center border-t border-tabBar-border bg-tabBar-background pt-2"
      // Bottom padding lives in style (it overrides className): 8 everywhere, plus the nav bar inset on Android.
      style={{
        paddingBottom: Platform.OS === "android" ? insets.bottom + 8 : 8,
      }}
    >
      {renderTabs(LEFT_TABS)}

      <Pressable
        className="size-20 items-center justify-center rounded-full bg-primary-700"
        onPress={() => setIsModalOpen(true)}
      >
        <Plus className="text-typography-white" size={40} />
      </Pressable>

      {renderTabs(RIGHT_TABS)}
    </View>
  );
};

const TabsLayout = () => {
  const { theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SafeAreaView edges={["top"]} className="flex-1 bg-background-100">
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
          {TABS.map(({ name, label }) => (
            <Tabs.Screen key={name} name={name} options={{ title: label }} />
          ))}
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
