import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView, // 👈 Import KeyboardAvoidingView
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setLoading(true);
    setError("");

    // if (!email || !password || !confirmPassword) {
    //   setError("Please fill in all fields.");
    //   setLoading(false);
    //   return;
    // }

    // if (password !== confirmPassword) {
    //   setError("Passwords do not match.");
    //   setLoading(false);
    //   return;
    // }

    try {
      // Perform signup logic here
      // For example, call an API to create a new user
      router.push("/SetUp"); // Navigate to SetUp after successful signup
    } catch (error) {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/signup.png")}
      className="flex-1 items-center justify-center bg-primary"
      resizeMode="cover"
    >
      <KeyboardAvoidingView // 👈 Add KeyboardAvoidingView here
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="p-6 w-full h-full flex-1 item-end justify-between mb-12 ">
          <View className="w-fit h-fit mt-12">
            <Image
              source={require("../assets/images/logo.png")}
              className="w-12 h-12 opacity-35"
              resizeMode="contain"
            />
          </View>
          <View className="flex-1 justify-end items-center ">
            <Text className="text-6xl  font-hostGrotesk text-secondary  tracking-widest leading-tight">
              Let&apos;s Create Your Account
            </Text>
            <Text className="text-2xl font-hostGrotesk text-white mb-2 mt-6 text-start w-full pl-2">
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              className="bg-[#0d0c1b] p-4 rounded-full w-full"
              placeholder="Enter your email"
              placeholderTextColor="#ccc"
              keyboardType="email-address"
            />
            <Text className="text-2xl font-hostGrotesk text-white mb-2 mt-6 text-start w-full pl-2">
              Password
            </Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              className="bg-[#0d0c1b] p-4 rounded-full w-full"
              placeholder="Enter your password"
              placeholderTextColor="#ccc"
              secureTextEntry
            />
            <Text className="text-2xl font-hostGrotesk text-white mb-2 mt-6 text-start w-full pl-2">
              Confirm Password
            </Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              className="bg-[#0d0c1b] p-4 rounded-full w-full "
              placeholder="Enter your confirm password"
              placeholderTextColor="#ccc"
              secureTextEntry
            />
            <TouchableOpacity
              className="bg-secondary p-4 w-full rounded-full mt-10"
              onPress={() => {
                // Navigate to the next screen or perform an action
                // router.push("/SignupScreen");
                handleSignup();
              }}
            >
              <Text className="text-primary text-2xl text-center font-hostGrotesk">
                Sign Up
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
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}
