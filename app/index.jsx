import React, { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, ActivityIndicator, Image, FlatList } from "react-native";
import { fetchItems } from "../src/api/items";
import { styles } from "./styles/style";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastDoc, setLastDoc] = useState(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);
  const searchTimeoutRef = useRef(null);

  const loadData = async (reset = false, term = "") => {
    if (!reset && !lastDoc) return;
    setLoading(true);
    const { items: newItems, lastVisible } = await fetchItems(reset ? null : lastDoc, term);
    setItems(prevItems => {
      const combined = reset ? newItems : [...prevItems, ...newItems];
      const unique = combined.filter(
        (item, index, self) =>
          index === self.findIndex((t) => t.id === item.id)
      );
      return unique;
    });
    setLastDoc(lastVisible || null);
    setLoading(false);
  };
  useEffect(() => {
    setLastDoc(null);
    loadData(true, query);
  }, [query]);
  const handleSearch = (text) => {
    setSearch(text);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      setQuery(text.trim()); 
    }, 500);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.body}>
        <Image source={require("../assets/1713791964154.jpeg")} style={styles.logo} />

        <TextInput
          placeholder="Search By title plz"
          value={search}
          onChangeText={handleSearch}
          style={styles.search}
        />

        {loading && items.length === 0 ? (
          <ActivityIndicator size="large" />
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
                <Text style={styles.price}>{item.price} $</Text>
              </View>
            )}
            onEndReached={() => loadData(false, query)}
            onEndReachedThreshold={0.5} 
            ListFooterComponent={
              loadingMore ? <ActivityIndicator style={{ marginVertical: 15 }} size="small" /> : null
            }
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}