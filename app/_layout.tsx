import "@/global.css";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Inter-Regular": require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "Inter-Medium": require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "Inter-SemiBold": require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "Inter-Bold": require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
  });

  useEffect(() => {
    {
      if (fontsLoaded) {
        SplashScreen.hideAsync();
      }
    }
  }, [fontsLoaded]);
  if (!fontsLoaded) {
    return null;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
