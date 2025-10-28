import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { ProductCard } from "@/components/product-card";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useCart } from "@/hooks/use-cart";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useProducts } from "@/hooks/use-products";
import type { Product } from "@/types/product";

const PAGE_SIZE = 6;

export default function ProductListScreen() {
  const { products, isLoading, isRefreshing, error, refresh } = useProducts();
  const { addItem, totalItems, totalPrice, getQuantity } = useCart();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isPaginating, setIsPaginating] = useState(false);
  const router = useRouter();
  const colorScheme = useColorScheme();

  const placeholderColor = colorScheme === "dark" ? "#8d8d92" : "#9a9a9a";

  const filteredProducts = useMemo(() => {
    if (!query.trim()) {
      return products;
    }
    const lowered = query.trim().toLowerCase();
    return products.filter(
      (item) =>
        item.title.toLowerCase().includes(lowered) ||
        item.category.toLowerCase().includes(lowered)
    );
  }, [products, query]);

  const visibleProducts = useMemo(() => {
    if (query.trim()) {
      return filteredProducts;
    }
    return filteredProducts.slice(0, page * PAGE_SIZE);
  }, [filteredProducts, query, page]);

  const hasMore = visibleProducts.length < filteredProducts.length;

  const handleLoadMore = () => {
    if (query.trim()) {
      return;
    }
    if (hasMore && !isLoading && !isRefreshing && !isPaginating) {
      setIsPaginating(true);
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    setIsPaginating(false);
  }, [visibleProducts.length]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const renderItem = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={() =>
        router.push({
          pathname: "/product/[id]",
          params: { id: String(item.id) },
        })
      }
      onAddToCart={() => addItem(item)}
      quantityInCart={getQuantity(item.id)}
    />
  );

  const listHeader = (
    <View>
      <ThemedView style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <ThemedText type="title">Discover Products</ThemedText>
          <ThemedText type="defaultSemiBold">{`${totalItems} in cart`}</ThemedText>
        </View>
        <View style={styles.headerRow}>
          <ThemedText lightColor="#6b6b6b" darkColor="#bbbbbb">
            {`Running total $${totalPrice.toFixed(2)}`}
          </ThemedText>
        </View>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search by name or category"
            placeholderTextColor={placeholderColor}
            value={query}
            onChangeText={handleQueryChange}
            style={[
              styles.searchInput,
              colorScheme === "dark" && styles.searchInputDark,
            ]}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
          />
        </View>
      </ThemedView>
      {error ? (
        <ThemedView
          style={[
            styles.errorContainer,
            colorScheme === "dark" && styles.errorContainerDark,
          ]}
        >
          <ThemedText style={styles.errorText} darkColor="#ffb4ab">
            {error}
          </ThemedText>
          <ThemedText
            onPress={refresh}
            style={styles.retryText}
            lightColor="#a30032"
            darkColor="#ffb4ab"
          >
            Tap to retry
          </ThemedText>
        </ThemedView>
      ) : null}
    </View>
  );

  const listEmpty = (
    <View style={styles.emptyState}>
      {isLoading ? (
        <ActivityIndicator
          size="large"
          color={Colors[colorScheme ?? "light"].tint}
        />
      ) : (
        <ThemedText>Nothing to show right now. Try another keyword.</ThemedText>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={visibleProducts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={listEmpty}
        ListFooterComponent={
          hasMore && !query.trim() && isPaginating ? (
            <View style={styles.footerLoading}>
              <ActivityIndicator color={Colors[colorScheme ?? "light"].tint} />
            </View>
          ) : null
        }
        onEndReachedThreshold={0.25}
        onEndReached={handleLoadMore}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 32,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  searchContainer: {
    marginTop: 4,
  },
  searchInput: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f0f0f0",
    fontSize: 15,
  },
  searchInputDark: {
    backgroundColor: "#2c2c2e",
    color: "#f5f5f5",
  },
  errorContainer: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#ffebe8",
    gap: 6,
  },
  errorContainerDark: {
    backgroundColor: "#44292b",
  },
  errorText: {
    color: "#c62828",
  },
  retryText: {
    color: "#ad1457",
  },
  emptyState: {
    padding: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  footerLoading: {
    paddingVertical: 24,
  },
});
