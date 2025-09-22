import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    (async () => {
      try {
        const session = await AsyncStorage.getItem("session");
        const data = session ? JSON.parse(session) : null;
        const isLoggedIn = !!(data && data.isLoggedIn);
        router.replace(isLoggedIn ? "/tasks" : "/login");
      } catch (e) {
        router.replace("/login");
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator />
    </View>
  );
}
