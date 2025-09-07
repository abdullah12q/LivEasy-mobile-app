import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";
import { useDebouncedCallback } from "use-debounce";

import icons from "@/constants/icons";
import { router, useLocalSearchParams } from "expo-router";

export default function Search() {
  const params = useLocalSearchParams<{ query?: string }>();
  const [searchQuery, setSearchQuery] = useState(params?.query);

  const debouncedSearch = useDebouncedCallback((text: string) => {
    router.setParams({ query: text });
  }, 500);

  function handleSearch(text: string) {
    setSearchQuery(text);
    debouncedSearch(text);
  }

  function handleClear() {
    setSearchQuery("");
    router.setParams({ query: "" });
  }

  return (
    <View className="flex-row items-center justify-between w-full px-4 py-1.5 mt-5 border rounded-full bg-accent-100 border-primary-100">
      <View className="flex-row items-center flex-1">
        <Image source={icons.search} className="size-5" />
        <TextInput
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search for anything in LivEasy"
          className="flex-1 ml-2 text-sm font-rubik text-black-300"
        />
      </View>

      {searchQuery?.trim() && (
        <TouchableOpacity onPress={handleClear}>
          <Ionicons
            name="close-circle"
            size={20}
            color="#0061FF"
            className="mr-5"
          />
        </TouchableOpacity>
      )}
      <TouchableOpacity>
        <Image source={icons.filter} className="size-5" />
      </TouchableOpacity>
    </View>
  );
}
