import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CartContext } from '../../context/CartContext';

const MENU_ITEMS = [
  { id: 'm1', name: 'Premium Signature Dish', description: 'Our chef special with rich organic ingredients and secret house sauces.', price: 14.99 },
  { id: 'm2', name: 'Cheesy Garlic Bread', description: 'Crunchy toasted baguette loaded with melted mozzarella and fresh herbs.', price: 6.99 },
  { id: 'm3', name: 'Avocado Citrus Salad', description: 'Crisp hand-picked greens, fresh avocado slices, and zesty citrus dressing.', price: 9.99 },
  { id: 'm4', name: 'Chilled Berry Lemonade', description: 'Cool refreshing homemade lemonade infused with sweet wild berries.', price: 4.49 },
];

export default function Details({ route, navigation }) {
  const { cart, addToCart } = useContext(CartContext);

  const id = route.params?.id;
  let name = route.params?.name;
  let price = route.params?.price;
  let image = route.params?.image;
  let rating = route.params?.rating || '4.8';
  let deliveryTime = route.params?.deliveryTime || '15-25 min';
  let description = route.params?.description;

  // Handle deep linking support (e.g., foodapp://restaurant/123)
  if (id && (!name || !price)) {
    if (id === '123') {
      name = 'The Deep Link Diner';
      price = '$19.99';
      image = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80';
      description = 'Welcome! You arrived here directly via a foodapp:// deep link. Enjoy our premium exclusive selection!';
      rating = '5.0';
      deliveryTime = '12 min';
    } else {
      name = `Restaurant #${id}`;
      price = '$$$';
      image = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80';
      description = `Directly loaded details for Restaurant ID: ${id}. Handcrafted menus curated for your gourmet tastes.`;
    }
  }

  // Fallbacks if no param is present at all
  if (!name) {
    name = 'Premium Eats Bistro';
    price = '$15.00';
    image = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80';
    description = 'Enjoy a selection of curated meals cooked fresh by our gourmet chefs.';
  }

  const handleAddToCart = (item) => {
    addToCart({
      id: `${id}-${item.id}`,
      name: `${name} - ${item.name}`,
      price: item.price,
      restaurantName: name,
    });
    alert(`Added "${item.name}" to cart!`);
  };

  const renderMenuItem = ({ item }) => (
    <View style={styles.menuItemCard}>
      <View style={styles.menuItemTextContainer}>
        <Text style={styles.menuItemName}>{item.name}</Text>
        <Text style={styles.menuItemDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => handleAddToCart(item)}
      >
        <Text style={styles.addButtonText}>Add +</Text>
      </TouchableOpacity>
    </View>
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={MENU_ITEMS}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <Image source={{ uri: image }} style={styles.heroImage} />
            <View style={styles.infoSection}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.priceTag}>{price}</Text>
              </View>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.metaText}>{rating}</Text>
                </View>
                <View style={styles.metaDivider} />
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={16} color="#666" />
                  <Text style={styles.metaText}>{deliveryTime}</Text>
                </View>
                <View style={styles.metaDivider} />
                <View style={styles.metaItem}>
                  <Ionicons name="bicycle" size={16} color="#2e7d32" />
                  <Text style={[styles.metaText, { color: '#2e7d32' }]}>Free Delivery</Text>
                </View>
              </View>

              <Text style={styles.description}>{description}</Text>
              <Text style={styles.menuHeader}>Menu Dishes</Text>
            </View>
          </>
        }
      />

      {/* Floating view cart bar */}
      {cartCount > 0 && (
        <View style={styles.cartBar}>
          <View style={styles.cartBarTextContainer}>
            <Text style={styles.cartBarCount}>{cartCount} items selected</Text>
            <Text style={styles.cartBarSub}>From: {name}</Text>
          </View>
          <TouchableOpacity
            style={styles.cartBarButton}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartBarButtonText}>View Cart</Text>
            <Ionicons name="arrow-forward-outline" size={18} color="#fff" style={styles.cartBarIcon} />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    paddingBottom: 100,
  },
  heroImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  infoSection: {
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  priceTag: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff5a5f',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '600',
    marginLeft: 4,
  },
  metaDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ccc',
    marginHorizontal: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 25,
  },
  menuHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 8,
  },
  menuItemCard: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuItemTextContainer: {
    flex: 1,
    marginRight: 15,
  },
  menuItemName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  menuItemDescription: {
    fontSize: 12,
    color: '#777',
    marginBottom: 6,
    lineHeight: 16,
  },
  menuItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff5a5f',
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#ff5a5f',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff',
  },
  addButtonText: {
    fontSize: 13,
    color: '#ff5a5f',
    fontWeight: 'bold',
  },
  cartBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  cartBarTextContainer: {
    flex: 1,
  },
  cartBarCount: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  cartBarSub: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 2,
  },
  cartBarButton: {
    backgroundColor: '#ff5a5f',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartBarButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  cartBarIcon: {
    marginLeft: 4,
  },
});