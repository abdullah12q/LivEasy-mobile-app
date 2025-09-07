import { Card } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getProperties } from "@/lib/appwrite";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { memo } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

function Header({
  loading,
  properties,
}: {
  loading: boolean;
  properties: any;
}) {
  return (
    <View className="px-5">
      <View className="flex flex-row items-center justify-between mt-5">
        <Text className="mr-2 text-base text-center font-rubik-bold text-black-300">
          Search. Discover.{" "}
          <Text className="text-primary-300 font-rubik-extrabold">
            LivEasy.
          </Text>
        </Text>
        <TouchableOpacity>
          <Image source={icons.bell} className="w-6 h-6" />
        </TouchableOpacity>
      </View>

      <Search />

      <View className="mt-5">
        <Filters />

        {!loading && (
          <Text className="mt-5 text-xl font-rubik-bold text-black-300">
            Found {properties?.length} Properties
          </Text>
        )}
      </View>
    </View>
  );
}

const MemoizedHeader = memo(Header);

export default function Explore() {
  const { query, filter } = useLocalSearchParams<{
    query?: string;
    filter?: string;
  }>();

  const { data: properties, isLoading } = useQuery({
    queryKey: ["properties", filter, query],
    queryFn: () => getProperties({ filter, query, limit: 1000 }),
  });

  function handleCardPress(id: string, name: string) {
    router.push({ pathname: "/properties/[id]", params: { id, name } });
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={properties}
        renderItem={({ item }) => (
          <Card
            item={item}
            onPress={() => handleCardPress(item.$id, item.name)}
          />
        )}
        keyExtractor={(item) => item.$id}
        numColumns={2}
        contentContainerClassName="pb-20"
        columnWrapperClassName="gap-5 px-5"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <MemoizedHeader loading={isLoading} properties={properties} />
        }
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator size="large" className="mt-5 text-primary-300" />
          ) : (
            <NoResults />
          )
        }
      />
    </SafeAreaView>
  );
}
