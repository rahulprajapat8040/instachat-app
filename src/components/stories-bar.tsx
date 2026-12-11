import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { dummyStoriesData } from "../assets/assets";
import { styles } from "../assets/styles/StoriesBar.styles";
import { Colors } from "../constants/Colors";
import { UserStory } from "../types";
import { Avatar } from "./avatar";

interface StoriesBarProps {
  onViewStory: (us: UserStory) => void;
}

export const StoriesBar = ({ onViewStory }: StoriesBarProps) => {
  const [uploading, setUploading] = useState(false);
  const { userStories } = { userStories: dummyStoriesData };

  const pickAndUpload = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Allow access to your photos to post a story",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: [],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) {
      return;
    }

    const assest = result.assets[0];

    const formdata = new FormData();

    formdata.append("file", {
      uri: assest.uri,
      type: assest.mimeType || "image/jpg",
      name: assest.fileName || "story.jpg",
    } as any);

    setUploading(true);
    setTimeout(() => {
      setUploading(false);
    }, 2000);
  };

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      data={[{ _addStory: true }, ...userStories] as any[]}
      keyExtractor={({ item, i }) =>
        item?._addStory ? "add" : item?.user?._id || String(i)
      }
      renderItem={({ item }) => {
        if (item._addStory) {
          return (
            <TouchableOpacity
              style={styles.storyItem}
              onPress={pickAndUpload}
              disabled={uploading}
            >
              <View style={styles.addCircle}>
                <Ionicons
                  name={uploading ? "hourglass" : "add"}
                  size={24}
                  color={Colors.onSurfaceVariant}
                />
              </View>
              <Text style={styles.label}>Your Story</Text>
            </TouchableOpacity>
          );
        }
        const us = item as UserStory;

        return (
          <TouchableOpacity
            style={styles.storyItem}
            onPress={() => onViewStory(us)}
          >
            <View style={styles.storyRing}>
              <Avatar name={us.user.name} src={us.user.avatar} size={52} />
            </View>
            <Text style={styles.label} numberOfLines={1}>
              {us.user.name.split(" ")[0]}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
};
