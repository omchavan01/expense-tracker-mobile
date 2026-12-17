import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";

import AuthAnimation from "@/assets/images/auth-animation.json";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { useHaptics } from "@/utils/lib/haptics";

const AuthIndex = () => {
  const router = useRouter();
  const { impactHaptics } = useHaptics();

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-primary-950 py-28">
      <Heading size="xl" className="text-white">
        Take Control of Your Finances
      </Heading>
      <LottieView
        source={AuthAnimation}
        autoPlay
        loop
        style={{
          width: "100%",
          height: "100%",
        }}
      />
      <View className="flex w-full flex-col items-center gap-5">
        <Button
          variant="solid"
          size="xl"
          className="w-[75%] rounded-full bg-primary-500"
          onPress={() => {
            router.push("/create-account");
          }}
          onPressIn={() => impactHaptics("light")}
        >
          <ButtonText size="md" className="text-white">
            Create Account
          </ButtonText>
        </Button>
        <Button
          variant="outline"
          size="xl"
          className="w-[75%] rounded-full border-white data-[active=true]:border-white/60"
          onPress={() => {
            router.push("/login");
          }}
          onPressIn={() => impactHaptics("light")}
        >
          <ButtonText
            size="md"
            className="text-white data-[active=true]:text-white/80"
          >
            Login
          </ButtonText>
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default AuthIndex;
