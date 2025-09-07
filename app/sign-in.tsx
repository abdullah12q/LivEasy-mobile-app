import icons from "@/constants/icons";
import images from "@/constants/images";
import { CurrentUserContext } from "@/context/CurrentUserContext";
import { login } from "@/lib/appwrite";
import { Redirect } from "expo-router";
import { useContext } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

export default function SignIn() {
  const { isLoggedIn, loading, invalidateCurrentUser } =
    useContext(CurrentUserContext);

  if (isLoggedIn && !loading) {
    return <Redirect href="/auth-guard" />;
  }

  async function handleLogin() {
    const success = await login();

    if (success) {
      invalidateCurrentUser();
    } else {
      Toast.show({
        type: "error",
        text1: "Failed to login",
      });
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerClassName="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={images.onboarding}
          resizeMode="contain"
          className="w-full h-4/6"
        />

        <View className="px-10">
          <Text className="text-base text-center font-rubik text-black-200">
            Welcome to LivEasy
          </Text>

          <Text className="mt-2 text-3xl text-center font-rubik-bold text-black-300">
            Search. Discover.{"\n"}
            <Text className="text-primary-300 font-rubik-extrabold">
              LivEasy.
            </Text>
          </Text>

          <Text className="mt-12 text-lg text-center font-rubik text-black-200">
            Login to LivEasy with Google
          </Text>

          <TouchableOpacity
            className="w-full py-4 mt-5 bg-white rounded-full shadow-md shadow-zinc-300"
            onPress={handleLogin}
            activeOpacity={0.5}
          >
            <View className="flex-row items-center justify-center">
              <Image
                source={icons.google}
                className="w-5 h-5"
                resizeMode="contain"
              />
              <Text className="ml-3 text-lg font-rubik-medium text-black-300">
                Continue with Google
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
