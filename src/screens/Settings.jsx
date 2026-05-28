import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const renderOption = (icon, label, value, onValueChange) => (
    <View style={styles.optionRow}>
      <View style={styles.optionLeft}>
        <Ionicons name={icon} size={20} color="#ff5a5f" />
        <Text style={styles.optionLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#e0e0e0', true: '#ffcdd2' }}
        thumbColor={value ? '#ff5a5f' : '#f5f5f5'}
      />
    </View>
  );

  const renderButtonOption = (icon, label, subtitle) => (
    <TouchableOpacity style={styles.optionRow}>
      <View style={styles.optionLeft}>
        <Ionicons name={icon} size={20} color="#ff5a5f" />
        <View style={styles.textContainer}>
          <Text style={styles.optionLabel}>{label}</Text>
          {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#bbb" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionHeader}>Preferences</Text>
        {renderOption('notifications-outline', 'Push Notifications', notifications, setNotifications)}
        {renderOption('moon-outline', 'Dark Mode (Experimental)', darkMode, setDarkMode)}
        {renderOption('location-outline', 'GPS Location Tracking', locationEnabled, setLocationEnabled)}

        <Text style={[styles.sectionHeader, { marginTop: 25 }]}>Account & Security</Text>
        {renderButtonOption('home-outline', 'Manage Delivery Addresses', '2 saved locations')}
        {renderButtonOption('card-outline', 'Payment Methods', 'Visa ending in 4242')}
        {renderButtonOption('lock-closed-outline', 'Change Password')}
        {renderButtonOption('shield-checkmark-outline', 'Privacy & Cookies')}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  scrollContent: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 5,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textContainer: {
    marginLeft: 12,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  optionSubtitle: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
    marginLeft: 12,
  },
});