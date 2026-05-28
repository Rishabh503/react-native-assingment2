import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Help() {
  const faqs = [
    { q: 'How long does a standard delivery take?', a: 'Standard delivery takes between 15 to 35 minutes depending on your distance from the restaurant and kitchen load.' },
    { q: 'Can I cancel my order after placing it?', a: 'You can cancel your order within 60 seconds of placing it by contacting our support line or canceling directly via the Orders panel.' },
    { q: 'My food was delivered cold. What should I do?', a: 'We are sorry! Please tap "Contact Live Support" below, submit a photo, and we will issue a full refund or re-delivery immediately.' },
    { q: 'What payment methods do you support?', a: 'We accept major Credit/Debit Cards, Apple Pay, Google Pay, and PayPal.' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.supportCard}>
          <Ionicons name="chatbubbles-outline" size={40} color="#fff" />
          <Text style={styles.supportTitle}>Need Immediate Help?</Text>
          <Text style={styles.supportSub}>Our live customer support representatives are available 24/7.</Text>
          <TouchableOpacity style={styles.supportBtn}>
            <Text style={styles.supportBtnText}>Contact Live Support</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>Frequently Asked Questions</Text>
        {faqs.map((faq, idx) => (
          <View key={idx} style={styles.faqCard}>
            <Text style={styles.faqQuestion}>{faq.q}</Text>
            <Text style={styles.faqAnswer}>{faq.a}</Text>
          </View>
        ))}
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
  supportCard: {
    backgroundColor: '#ff5a5f',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#ff5a5f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 12,
    marginBottom: 6,
  },
  supportSub: {
    fontSize: 13,
    color: '#ffebee',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  supportBtn: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: '100%',
    alignItems: 'center',
  },
  supportBtnText: {
    color: '#ff5a5f',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
});