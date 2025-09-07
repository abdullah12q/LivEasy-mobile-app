import images from "@/constants/images";
import { Image, Text, View } from "react-native";

export default function NoResults() {
  return (
    <View className="items-center my-5">
      <Image
        source={images.noResult}
        className="w-10/12 h-60"
        resizeMode="contain"
      />
      <Text className="mt-5 text-2xl font-rubik-bold text-black-300">
        No Result
      </Text>
      <Text className="mt-2 text-base text-black-100">
        We could not find any result{" "}
      </Text>
    </View>
  );
}
