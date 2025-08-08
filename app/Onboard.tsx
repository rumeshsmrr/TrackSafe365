import { router } from "expo-router";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  return (
    <ImageBackground
      source={require("../assets/images/onboard.png")}
      className="flex-1 items-center justify-center bg-primary"
      resizeMode="cover" // or "contain", "stretch", etc.
    >
      <View className="p-6 w-full h-full flex-1 item-end justify-between mb-12 ">
        <View className="w-fit h-fit mt-12">
          <Image
            source={require("../assets/images/logo.png")}
            className="w-12 h-12 opacity-35"
            resizeMode="contain"
          />
        </View>
        <View className="w-fit h-fit">
          <Text className="text-6xl font-hostGrotesk text-secondary  tracking-widest leading-tight">
            Welcome to TrackSafe365
          </Text>
          <Text className="text-2xl font-hostGrotesk text-white mt-4">
            Stay Game-Ready. Report, Recover, Return.
          </Text>
          <TouchableOpacity
            className="bg-secondary p-4 rounded-full mt-10"
            onPress={() => {
              // Navigate to the next screen or perform an action
              router.push("/SignupScreen");
            }}
          >
            <Text className="text-primary text-2xl text-center font-hostGrotesk">
              Get Started
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="mt-8 flex-row items-center justify-center gap-2 ">
            <Text className="text-white text-lg font-hostGrotesk">
              Already have an account?
            </Text>
            <Text className="text-secondary text-lg font-hostGrotesk ">
              Log In
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}
