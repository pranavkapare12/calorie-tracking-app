import { Stack } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RootLayout() {
  const inset = useSafeAreaInsets()
  return(
    <Stack screenOptions={{ headerShown: false }} >
      <Stack.Screen name="Details" />
    </Stack>
)
}
