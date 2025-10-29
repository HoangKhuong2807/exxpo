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
        <ThemedText type="subtitle">📋 Tóm Tắt Đơn Hàng</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText>Số lượng sản phẩm</ThemedText>
        <ThemedText type="defaultSemiBold">{totalItems}</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText>Tổng cộng</ThemedText>
        <ThemedText type="title">{`$${totalPrice.toFixed(2)}`}</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 24,
    borderRadius: 20,
    gap: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
});
