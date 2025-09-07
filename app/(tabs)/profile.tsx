import { Image } from "expo-image";
import {
  ActivityIndicator,
  ImageSourcePropType,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { account, config, logout, storage } from "@/lib/appwrite";

import { settings } from "@/constants/data";
import icons from "@/constants/icons";
import { CurrentUserContext } from "@/context/CurrentUserContext";
import { useQueryClient } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import { Redirect } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ID, Permission, Role } from "react-native-appwrite";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

interface SettingsItemProp {
  icon: ImageSourcePropType;
  title: string;
  onPress?: () => void;
  textStyle?: string;
  showArrow?: boolean;
}

function SettingsItem({
  icon,
  title,
  onPress,
  textStyle,
  showArrow = true,
}: SettingsItemProp) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center justify-between py-3"
    >
      <View className="flex-row items-center gap-3">
        <Image
          source={icon}
          style={{ width: 24, height: 24 }}
          tintColor={title !== "Logout" ? "black" : null}
        />
        <Text
          className={`text-lg font-rubik-medium text-black-300 ${textStyle}`}
        >
          {title}
        </Text>
      </View>

      {showArrow && (
        <Image
          source={icons.rightArrow}
          style={{ width: 20, height: 20 }}
          tintColor="black"
        />
      )}
    </TouchableOpacity>
  );
}

export default function Profile() {
  const queryClient = useQueryClient();
  const { isLoggedIn, user, invalidateCurrentUser } =
    useContext(CurrentUserContext);

  const [loadingAvatar, setLoadingAvatar] = useState(true);

  useEffect(() => {
    if (user?.avatar) setLoadingAvatar(false);
  }, [user?.avatar]);

  async function handleAvatarChange() {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setLoadingAvatar(true);
      const asset = result.assets[0];

      const file = {
        uri: asset.uri,
        name: asset.fileName ?? `avatar_${Date.now()}.jpg`,
        type: "image/jpeg",
        size: asset.fileSize ?? 0,
      };

      try {
        const currentUser = await account.get();
        const oldFileId = currentUser.prefs?.avatarFileId;

        const uploaded = await storage.createFile({
          bucketId: config.bucketId!,
          fileId: ID.unique(),
          file,
          permissions: [
            Permission.read(Role.user(currentUser.$id)),
            Permission.update(Role.user(currentUser.$id)),
            Permission.delete(Role.user(currentUser.$id)),
          ],
        });

        const newAvatarUrl = storage
          .getFileViewURL(config.bucketId!, uploaded.$id)
          .toString();

        queryClient.setQueryData(["CurrentUser"], (oldUserData: any) =>
          oldUserData ? { ...oldUserData, avatar: newAvatarUrl } : oldUserData
        );

        await account.updatePrefs({
          prefs: { avatarFileId: uploaded.$id },
        });

        if (oldFileId) {
          try {
            await storage.deleteFile({
              bucketId: config.bucketId!,
              fileId: oldFileId,
            });
          } catch (deleteError) {
            console.error("Failed to delete old avatar:", deleteError);
          }
        }

        invalidateCurrentUser();
      } catch (error) {
        Toast.show({
          type: "error",
          text1: "Failed to upload avatar",
          text2: (error as Error).message,
        });
      } finally {
        setLoadingAvatar(false);
      }
    }
  }

  async function handleLogout() {
    const result = await logout();

    if (result) {
      invalidateCurrentUser();
    } else {
      Toast.show({
        type: "error",
        text1: "Failed to logout",
      });
    }
  }

  if (!isLoggedIn) return <Redirect href="/sign-in" />;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-12 px-7"
      >
        <View className="flex-row items-center justify-between mt-5 ">
          <Text className="text-xl font-rubik-bold">Profile</Text>
          <TouchableOpacity>
            <Image
              source={icons.bell}
              style={{ width: 20, height: 20 }}
              tintColor="black"
            />
          </TouchableOpacity>
        </View>

        <View className="relative items-center mt-5">
          {loadingAvatar ? (
            <ActivityIndicator className="text-primary-300" size="large" />
          ) : (
            <>
              <Image
                source={
                  user?.avatar ? { uri: user.avatar } : icons.profilePlaceholder
                }
                style={{
                  width: 176,
                  height: 176,
                  borderRadius: 88,
                }}
                contentFit="cover"
              />

              <TouchableOpacity
                className="absolute bottom-16 right-20"
                onPress={handleAvatarChange}
              >
                <Image
                  source={icons.edit}
                  style={{ width: 25, height: 25 }}
                  tintColor="#0061FF"
                />
              </TouchableOpacity>
            </>
          )}

          <Text className="mt-2 text-2xl font-rubik-bold">{user?.name}</Text>
          <Text className="mt-1 text-sm font-rubik-light">{user?.email}</Text>
        </View>

        <View className="mt-10 ">
          {settings.slice(0, 2).map((item, index) => (
            <SettingsItem key={index} {...item} />
          ))}
        </View>

        <View className="pt-5 mt-5 border-t border-primary-200">
          {settings.slice(2).map((item, index) => (
            <SettingsItem key={index} {...item} />
          ))}
        </View>

        <View className="pt-5 mt-5 border-t border-primary-200">
          <SettingsItem
            icon={icons.logout}
            title="Logout"
            textStyle="text-danger"
            showArrow={false}
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
