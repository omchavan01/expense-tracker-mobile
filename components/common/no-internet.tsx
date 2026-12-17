import { Linking, Text, View } from "react-native";

import { Button, ButtonText } from "@/components/ui/button";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { cssInterop } from "nativewind";

cssInterop(MaterialCommunityIcons, {
  className: { target: "style", nativeStyleToProp: { color: true } },
});

const NoInternet = ({ text }: { text?: string }) => {
  return (
    <View className="absolute inset-x-0 bottom-2 z-50">
      <View className="mx-6 mb-4 flex-row items-center gap-2 rounded-xl bg-error-500 px-4 py-3">
        <View className="size-9 items-center justify-center rounded-full bg-white">
          <MaterialCommunityIcons
            name="wifi-alert"
            size={20}
            className="text-error-500"
          />
        </View>
        <View className="flex-1">
          <Text className="text-sm font-semibold text-typography-white">
            Internet required
          </Text>
          <Text className="text-xs text-typography-white/80">
            {text ? `Connect to continue ${text}` : "Connect to continue"}
          </Text>
        </View>
        <Button
          size="sm"
          variant="solid"
          className="rounded-full bg-white data-[active=true]:bg-white/80"
          onPress={() => Linking.openSettings()}
        >
          <ButtonText className="text-error-500 data-[active=true]:text-error-500">
            Settings
          </ButtonText>
        </Button>
      </View>
    </View>
  );
};

export default NoInternet;
