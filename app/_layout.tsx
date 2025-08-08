import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import "./global.css";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "HostGrotesk-Bold": require("../assets/fonts/HostGrotesk-Bold.ttf"),
    "HostGrotesk-BoldItalic": require("../assets/fonts/HostGrotesk-BoldItalic.ttf"),
    "HostGrotesk-ExtraBold": require("../assets/fonts/HostGrotesk-ExtraBold.ttf"),
    "HostGrotesk-ExtraBoldItalic": require("../assets/fonts/HostGrotesk-ExtraBoldItalic.ttf"),
    "HostGrotesk-Italic": require("../assets/fonts/HostGrotesk-Italic.ttf"),
    "HostGrotesk-Light": require("../assets/fonts/HostGrotesk-Light.ttf"),
    "HostGrotesk-LightItalic": require("../assets/fonts/HostGrotesk-LightItalic.ttf"),
    "HostGrotesk-Medium": require("../assets/fonts/HostGrotesk-Medium.ttf"),
    "HostGrotesk-MediumItalic": require("../assets/fonts/HostGrotesk-MediumItalic.ttf"),
    "HostGrotesk-Regular": require("../assets/fonts/HostGrotesk-Regular.ttf"),
    "HostGrotesk-SemiBold": require("../assets/fonts/HostGrotesk-SemiBold.ttf"),
    "HostGrotesk-SemiBoldItalic": require("../assets/fonts/HostGrotesk-SemiBoldItalic.ttf"),
    // Add all your font files here
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // Or a loading component
  }
  return (
    <Stack>
      <Stack.Screen name="Onboard" options={{ headerShown: false }} />
      <Stack.Screen name="SignupScreen" options={{ headerShown: false }} />
      <Stack.Screen name="SetUp" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)/Home" options={{ headerShown: false }} />
    </Stack>
  );
}
