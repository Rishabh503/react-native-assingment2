import React, { useContext } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CartContext } from '../context/CartContext';

const PAST_ORDERS = [
  { id: '1001', restaurant: 'Pizza Palace', items: '2x Premium Margherita, 1x Soda', total: 34.47, date: 'May 26, 2026', status: 'Delivered' },
  { id: '1002', restaurant: 'Burger Hub', items: '1x Smashed Beef Burger, 1x Waffle Fries', total: 18.50, date: 'May 20, 2026', status: 'Delivered' },
  { id: '1003', restaurant: 'Sushi House', items: '3x Avocado Hand Rolls', total: 29.97, date: 'May 12, 2026', status: 'Delivered' },
];

export default function Orders({ navigation }) {
  const { cart } = useContext(CartContext);

  const renderPastOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.restaurantName}>{item.restaurant}</Text>
          <Text style={styles.orderDate}>{item.date} • Order #{item.id}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.orderItems} numberOfLines={1}>{item.items}</Text>
      <View style={styles.divider} />
      <View style={styles.orderFooter}>
        <Text style={styles.orderTotal}>Total: ${item.total.toFixed(2)}</Text>
        <TouchableOpacity style={styles.reorderBtn}>
          <Text style={styles.reorderText}>Reorder</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {cart.length > 0 && (
        <View style={styles.activeOrdersBanner}>
          <Ionicons name="cart" size={24} color="#ff5a5f" />
          <View style={styles.bannerInfo}>
            <Text style={styles.bannerTitle}>You have {cart.length} items in your cart</Text>
            <Text style={styles.bannerSub}>Complete your checkout now to receive your warm meal!</Text>
          </View>
          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() => navigation.navigate('HomeTab', { screen: 'Cart' })}
          >
            <Text style={styles.bannerBtnText}>View</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.sectionTitle}>Order History</Text>
      <FlatList
        data={PAST_ORDERS}
        renderItem={renderPastOrder}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    paddingTop: 10,
  },
  activeOrdersBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff1f2',
    borderColor: '#ffd0d2',
    borderWidth: 1,
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 15,
    padding: 15,
  },
  bannerInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  bannerSub: {
    fontSize: 11,
    color: '#c62828',
    marginTop: 2,
  },
  bannerBtn: {
    backgroundColor: '#ff5a5f',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bannerBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  orderDate: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#e8f5e9',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 10,
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  orderItems: {
    fontSize: 13,
    color: '#666',
    marginVertical: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  reorderBtn: {
    borderWidth: 1,
    borderColor: '#ff5a5f',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  reorderText: {
    fontSize: 12,
    color: '#ff5a5f',
    fontWeight: 'bold',
  },
});