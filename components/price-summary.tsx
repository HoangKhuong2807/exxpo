import { StyleSheet, View } from "react-native";

import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

type PriceSummaryProps = {
  totalItems: number;
  totalPrice: number;
};

export function PriceSummary({ totalItems, totalPrice }: PriceSummaryProps) {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.row}>
        <ThemedText type="subtitle">Summary</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText>Items</ThemedText>
        <ThemedText type="defaultSemiBold">{totalItems}</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText>Total</ThemedText>
        <ThemedText type="title">{`$${totalPrice.toFixed(2)}`}</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    gap: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
