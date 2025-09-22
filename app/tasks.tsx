import React, { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useTheme } from "../src/context/ThemeContext";
import { addTask, removeTask, toggleTask, clearAll } from "../src/store/tasksSlice";
import type { RootState } from "../src/store";
import { persistor } from "../src/store";

export default function TaskScreen() {
  const { colors, toggle, mode } = useTheme();
  const [title, setTitle] = useState("");
  const tasks = useSelector((state: RootState) => state.tasks.list);
  const dispatch = useDispatch();

  const onAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    dispatch(addTask(trimmed));
    setTitle("");
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("session");
      dispatch(clearAll());
      await persistor.purge();
    } catch {}
    router.replace("/login");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.row, { justifyContent: "space-between", marginBottom: 16 }] }>
        <Text style={[styles.title, { color: colors.text }]}>Tasks</Text>
        <Pressable onPress={toggle} style={[styles.pill, { backgroundColor: colors.card }]}>
          <Text style={{ color: colors.text }}>{mode === "light" ? "🌞 Light" : "🌙 Dark"}</Text>
        </Pressable>
      </View>

      <View style={[styles.row, { gap: 8 }]}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="New task title"
          placeholderTextColor="#9ca3af"
          style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
          onSubmitEditing={onAdd}
          returnKeyType="done"
        />
        <Pressable onPress={onAdd} style={styles.addButton}>
          <Text style={{ color: "white", fontWeight: "700" }}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 12 }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: colors.card }] }>
            <Pressable onPress={() => dispatch(toggleTask(item.id))} style={{ flex: 1 }}>
              <Text style={[styles.itemText, { color: colors.text, textDecorationLine: item.completed ? "line-through" : "none", opacity: item.completed ? 0.6 : 1 }]}>
                {item.title}
              </Text>
            </Pressable>
            <Pressable onPress={() => dispatch(toggleTask(item.id))} style={[styles.smallBtn, { backgroundColor: "#10b981" }]}>
              <Text style={{ color: "white", fontWeight: "700" }}>{item.completed ? "Undo" : "Done"}</Text>
            </Pressable>
            <Pressable onPress={() => dispatch(removeTask(item.id))} style={[styles.smallBtn, { backgroundColor: "#ef4444" }]}>
              <Text style={{ color: "white", fontWeight: "700" }}>Del</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={{ color: colors.text, textAlign: "center", marginTop: 24 }}>No tasks yet. Add one above.</Text>
        )}
      />

      <Pressable onPress={logout} style={[styles.logout]}>
        <Text style={{ color: "#ef4444", fontWeight: "700" }}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 56,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 10,
  },
  itemText: {
    fontSize: 16,
  },
  smallBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  logout: {
    alignItems: "center",
    paddingVertical: 14,
  },
});
