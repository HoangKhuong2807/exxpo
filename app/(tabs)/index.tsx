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
          <ThemedText type="title">🛍️ Khám Phá Sản Phẩm</ThemedText>
          <ThemedView style={[styles.cartBadge, { backgroundColor: Colors[colorScheme ?? "light"].tint }]}>
            <ThemedText type="defaultSemiBold" lightColor="#fff" darkColor="#fff">
              {`${totalItems} sản phẩm`}
            </ThemedText>
          </ThemedView>
        </View>
        <View style={styles.headerRow}>
          <ThemedText lightColor="#6b7280" darkColor="#9ca3af" style={styles.totalText}>
            {`Tổng tiền: $${totalPrice.toFixed(2)}`}
          </ThemedText>
        </View>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="🔍 Tìm kiếm theo tên hoặc danh mục..."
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
          <ThemedText style={styles.errorText} darkColor="#fca5a5">
            ❌ {error}
          </ThemedText>
          <ThemedText
            onPress={refresh}
            style={styles.retryText}
            lightColor="#dc2626"
            darkColor="#fca5a5"
          >
            🔄 Nhấn để thử lại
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
        <ThemedText>🔍 Không tìm thấy sản phẩm nào. Hãy thử từ khóa khác.</ThemedText>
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
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
    gap: 16,
    backgroundColor: 'transparent',
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cartBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '500',
  },
  searchContainer: {
    marginTop: 8,
  },
  searchInput: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#f8fafc",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  searchInputDark: {
    backgroundColor: "#1f2937",
    color: "#f9fafb",
    borderColor: "#374151",
  },
  errorContainer: {
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#fef2f2",
    gap: 8,
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  errorContainerDark: {
    backgroundColor: "#7f1d1d",
    borderColor: "#991b1b",
  },
  errorText: {
    color: "#dc2626",
    fontSize: 15,
    fontWeight: '500',
  },
  retryText: {
    color: "#b91c1c",
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    padding: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  footerLoading: {
    paddingVertical: 32,
  },
});
