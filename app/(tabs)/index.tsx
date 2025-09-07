import { Card, FeaturedCard } from "@/components/Cards";
import Filters from "@/components/Filters";
import NoResults from "@/components/NoResults";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { CurrentUserContext } from "@/context/CurrentUserContext";
import { getLatestProperties, getProperties } from "@/lib/appwrite";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { memo, useContext, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Header({
  user,
  handleSeeAllPress,
  latestProperties,
  latestPropertiesLoading,
  handleCardPress,
}: {
  user: any;
  handleSeeAllPress: (type: "properties" | "latestProperties") => void;
  latestProperties: any;
  latestPropertiesLoading: boolean;
  handleCardPress: (id: string, name: string) => void;
}) {
  return (
    <View className="px-5">
      <View className="flex-row items-center justify-between mt-5">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Image
              source={
                user?.avatar ? { uri: user.avatar } : icons.profilePlaceholder
              }
              style={{ width: 48, height: 48, borderRadius: 24 }}
            />
          </TouchableOpacity>
          <View className="justify-center ml-2 ">
            <Text className="text-xs font-rubik text-black-100">
              Welcome to LivEasy
            </Text>
            <Text className="text-base font-rubik-medium text-black-300">
              {user?.name || "Guest"}
            </Text>
          </View>
        </View>

        <TouchableOpacity>
          <Image source={icons.bell} style={{ width: 24, height: 24 }} />
        </TouchableOpacity>
      </View>

      <Search />

      <View className="my-5">
        <View className="flex-row items-center justify-between">
          <Text className="text-xl font-rubik-bold text-black-300">
            Featured
          </Text>
          <TouchableOpacity
            onPress={() => handleSeeAllPress("latestProperties")}
          >
            <Text className="text-base font-rubik-bold text-primary-300">
              See all
            </Text>
          </TouchableOpacity>
        </View>

        {latestPropertiesLoading ? (
          <ActivityIndicator size="large" className="text-primary-300" />
        ) : !latestProperties || latestProperties.length === 0 ? (
          <NoResults />
        ) : (
          <FlatList
            data={latestProperties}
            renderItem={({ item }) => (
              <FeaturedCard
                item={item}
                onPress={() => handleCardPress(item.$id, item.name)}
              />
            )}
            keyExtractor={(item) => item.$id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-5 mt-5"
          />
        )}
      </View>

      <View className="mt-5">
        <View className="flex flex-row items-center justify-between">
          <Text className="text-xl font-rubik-bold text-black-300">
            Our Recommendation
          </Text>
          <TouchableOpacity onPress={() => handleSeeAllPress("properties")}>
            <Text className="text-base font-rubik-bold text-primary-300">
              See all
            </Text>
          </TouchableOpacity>
        </View>

        <Filters />
      </View>
    </View>
  );
}

const MemoizedHeader = memo(Header);

export default function Index() {
  const { isLoggedIn, user } = useContext(CurrentUserContext);

  const { query, filter } = useLocalSearchParams<{
    query?: string;
    filter?: string;
  }>();

  const [seeAll, setSeeAll] = useState({
    properties: false,
    latestProperties: false,
  });

  const { data: properties, isLoading } = useQuery({
    queryKey: ["properties", filter, query, seeAll.properties],
    queryFn: () =>
      getProperties({ filter, query, limit: seeAll.properties ? 1000 : 6 }),
  });

  const { data: latestProperties, isLoading: latestPropertiesLoading } =
    useQuery({
      queryKey: ["latestProperties", seeAll.latestProperties],
      queryFn: () => getLatestProperties(seeAll.latestProperties ? 5 : 3),
    });

  if (!isLoggedIn) {
    return <Redirect href="/sign-in" />;
  }

  function handleCardPress(id: string, name: string) {
    router.push({ pathname: "/properties/[id]", params: { id, name } });
  }

  function handleSeeAllPress(type: "properties" | "latestProperties") {
    if (seeAll[type]) return;

    setSeeAll((prev) => ({
      ...prev,
      [type]: true,
    }));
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
          <MemoizedHeader
            user={user}
            handleSeeAllPress={handleSeeAllPress}
            latestProperties={latestProperties}
            latestPropertiesLoading={latestPropertiesLoading}
            handleCardPress={handleCardPress}
          />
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
