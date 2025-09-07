import icons from "@/constants/icons";
import { Image, Text, View } from "react-native";

export default function Comment({ item, likes }: any) {
  return (
    <View className="items-start ">
      <View className="flex-row items-center justify-between w-full">
        <View className="flex-row items-center ">
          <Image
            source={{ uri: item.avatar }}
            className="rounded-full size-14"
          />
          <Text className="ml-3 text-base text-black-300 text-start font-rubik-bold">
            {item.name}
          </Text>
        </View>
        <View className="flex-row ">
          <Image source={icons.star} className="size-5" />
          <Text className="ml-2 text-sm text-black-300 font-rubik-medium">
            {item.rating}
          </Text>
        </View>
      </View>

      <Text className="mt-2 text-base text-black-200 font-rubik">
        {item.review}
      </Text>

      <View className="flex-row items-center justify-between w-full mt-4 ">
        <View className="flex-row items-center ">
          <Image
            source={icons.heart}
            className="size-5"
            tintColor={"#0061FF"}
          />
          <Text className="ml-2 text-sm text-black-300 font-rubik-medium">
            {likes}
          </Text>
        </View>
        <Text className="text-sm text-black-100 font-rubik">
          {new Date(item.$createdAt).toDateString()}
        </Text>
      </View>
    </View>
  );
}
