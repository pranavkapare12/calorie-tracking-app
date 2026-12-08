import { Tabs } from "expo-router";

export default function RootLayout() {
  return <Tabs screenOptions={{ headerShown:false }}>
    <Tabs.Screen name="index" options={{ title:"Home" }} />
    <Tabs.Screen name="First" options={{ title:"Chart" }}/>
    <Tabs.Screen name="Second" options={{ title:"AI" }} />
    <Tabs.Screen name="Third" options={{ title:"Profile" }} />
  </Tabs>;
}
