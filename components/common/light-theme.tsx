import { View } from "react-native";

import { config } from "@/components/ui/gluestack-ui-provider/config";

export const LightTheme = ({ children }: { children: React.ReactNode }) => (
  <View style={[config.light, { flex: 1 }]}>{children}</View>
);
