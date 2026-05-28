import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../navigations/AppNavigation';
import ProductCard from '../components/ProductCard';

const featuredProducts = [
  { title: 'Smoky Chicken Suya', category: 'Spicy', price: '12.99' },
  { title: 'Rich Pepper Soup', category: 'Fish', price: '11.50' },
  { title: 'Slow-Cooked Beans', category: 'Beans', price: '9.75' },
  { title: 'Golden Yam Fries', category: 'Yam', price: '10.25' },
];

export default function HomeScreen() {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.welcomeLabel}>Good food, great moments</Text>
            <Text style={styles.greeting}>Hi, {user?.name || 'Friend'}</Text>
          </View>
          <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
            <Text style={styles.signOutText}>Sign out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureLabel}>Today’s top pick</Text>
          <Text style={styles.featureTitle}>Signature Jollof rice with roasted chicken</Text>
          <Text style={styles.featureDescription}>Order premium bundles with free delivery on your first checkout.</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Fresh categories</Text>
          <Text style={styles.sectionAction}>See all</Text>
        </View>

        <View style={styles.categoryRow}>
          <View style={styles.categoryTile}><Text style={styles.categoryText}>Yam</Text></View>
          <View style={styles.categoryTile}><Text style={styles.categoryText}>Pepper</Text></View>
          <View style={styles.categoryTile}><Text style={styles.categoryText}>Chicken</Text></View>
        </View>

        <View style={styles.sectionHeader}> 
          <Text style={styles.sectionTitle}>Featured meals</Text>
          <Text style={styles.sectionAction}>Order now</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.title}
              title={product.title}
              category={product.category}
              price={product.price}
              onPress={() => {}}
            />
          ))}
        </ScrollView>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Smooth checkout</Text>
          <Text style={styles.summaryText}>Save your favorite food, track orders, and manage your taste profile with a light premium design.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F4EF',
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeLabel: {
    color: '#9A7D6D',
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 6,
    fontWeight: '700',
  },
  greeting: {
    color: '#2C2A29',
    fontSize: 28,
    fontWeight: '800',
  },
  signOutButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 24,
    elevation: 3,
  },
  signOutText: {
    color: '#9A7D6D',
    fontWeight: '700',
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 28,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 28,
    elevation: 6,
  },
  featureLabel: {
    color: '#9A7D6D',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 12,
  },
  featureTitle: {
    color: '#2C2A29',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
  },
  featureDescription: {
    color: '#6E6B7B',
    fontSize: 16,
    lineHeight: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#2C2A29',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionAction: {
    color: '#9A7D6D',
    fontSize: 14,
    fontWeight: '700',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  categoryTile: {
    flex: 1,
    marginRight: 10,
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 4,
  },
  categoryText: {
    color: '#2C2A29',
    fontSize: 15,
    fontWeight: '700',
  },
  carousel: {
    paddingBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#EDE5DC',
    borderRadius: 28,
    padding: 24,
    marginTop: 24,
  },
  summaryTitle: {
    color: '#2C2A29',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },
  summaryText: {
    color: '#6E6B7B',
    fontSize: 15,
    lineHeight: 22,
  },
});
