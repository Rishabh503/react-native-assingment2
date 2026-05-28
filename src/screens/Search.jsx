import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const TRENDING_TAGS = ['Pizza', 'Smashed Burgers', 'Healthy Salads', 'Spicy Ramen', 'Bubble Tea', 'Tacos', 'Gourmet Desserts'];
const RECENT_SEARCHES = ['Woodfired pizza NYC', 'Vegan sushi options', 'Cheesy garlic bread'];

export default function Search() {
  const [query, setQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            placeholder="Search for dishes or restaurants..."
            placeholderTextColor="#999"
            style={styles.input}
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Trending Searches</Text>
        <View style={styles.tagCloud}>
          {TRENDING_TAGS.map((tag, idx) => (
            <TouchableOpacity key={idx} style={styles.tag} onPress={() => setQuery(tag)}>
              <Ionicons name="trending-up" size={12} color="#ff5a5f" style={styles.tagIcon} />
              <Text style={styles.tagText}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Recent Searches</Text>
        {RECENT_SEARCHES.map((search, idx) => (
          <TouchableOpacity key={idx} style={styles.recentItem} onPress={() => setQuery(search)}>
            <Ionicons name="time-outline" size={16} color="#888" />
            <Text style={styles.recentText}>{search}</Text>
            <Ionicons name="chevron-forward" size={14} color="#ccc" style={styles.recentChevron} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBarContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 48,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  tagCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff1f2',
    borderWidth: 1,
    borderColor: '#ffe4e6',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 12,
  },
  tagIcon: {
    marginRight: 4,
  },
  tagText: {
    fontSize: 13,
    color: '#ff5a5f',
    fontWeight: '600',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  recentText: {
    fontSize: 14,
    color: '#555',
    marginLeft: 12,
    flex: 1,
  },
  recentChevron: {
    marginLeft: 'auto',
  },
});