import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";

const data = [
  { id: "1", title: "Course A", description: "Basic introduction course" },
  { id: "2", title: "Course B", description: "Intermediate training" },
  { id: "3", title: "Course C", description: "Advanced lessons" },
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🔥 Explore Courses</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>View</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
  card: { backgroundColor: "white", padding: 16, marginBottom: 12, borderRadius: 12, elevation: 2 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 6 },
  desc: { fontSize: 14, color: "#555", marginBottom: 12 },
  button: { backgroundColor: "#3b82f6", paddingVertical: 8, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "white", fontSize: 14, fontWeight: "600" },
});
