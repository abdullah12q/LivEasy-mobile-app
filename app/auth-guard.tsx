import { CurrentUserContext } from "@/context/CurrentUserContext";
import { Redirect } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthGuard() {
  const { isLoggedIn, loading, invalidateCurrentUser } =
    useContext(CurrentUserContext);

  if (loading) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-white">
        <ActivityIndicator className="text-primary-300" size="large" />
      </SafeAreaView>
    );
  }

  if (!isLoggedIn) {
    return <Redirect href="/sign-in" />;
  }

  if (isLoggedIn && !loading) {
    invalidateCurrentUser();
    return <Redirect href="/" />;
  }

  return null;
}
