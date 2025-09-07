import icons from "@/constants/icons";
import { Tabs } from "expo-router";
import { Image, TouchableOpacity, TouchableOpacityProps } from "react-native";

function TabIcon({ icon, color }: { icon: any; color: string }) {
  return (
    <Image
      source={icon}
      tintColor={color}
      resizeMode="contain"
      className="size-6"
    />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        animation: "fade",
        headerShown: false,
        tabBarStyle: {
          borderTopColor: "#0061FF1A",
          borderTopWidth: 1,
          minHeight: 70,
        },
        tabBarActiveTintColor: "#0061FF",
        tabBarInactiveTintColor: "#666876",
        tabBarButton: (props) => (
          <TouchableOpacity
            activeOpacity={1}
            {...(props as TouchableOpacityProps)}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <TabIcon icon={icons.home} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <TabIcon icon={icons.search} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <TabIcon icon={icons.person} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
