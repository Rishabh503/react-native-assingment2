import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, SafeAreaView, StatusBar } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AuthContext } from '../context/authContext';

export default function Logout() {
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    const performLogout = async () => {
      // Simulate brief network delay for log-out
      setTimeout(async () => {
        await logout();
      }, 1000);
    };

    performLogout();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Ionicons name="log-out-outline" size={60} color="#ff5a5f" style={styles.icon} />
        <Text style={styles.title}>Signing Out...</Text>
        <Text style={styles.subtitle}>Clearing session data and returning to login.</Text>
        <ActivityIndicator size="large" color="#ff5a5f" style={styles.loader} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  icon: {
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 25,
  },
  loader: {
    marginTop: 5,
  },
});