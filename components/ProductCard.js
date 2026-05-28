import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ title, category, price, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.tagContainer}>
        <Text style={styles.tagText}>{category}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.row}> 
        <Text style={styles.price}>${price}</Text>
        <Text style={styles.action}>Order</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginRight: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 24,
    elevation: 6,
  },
  tagContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5E8E1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 14,
  },
  tagText: {
    color: '#9A7D6D',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    color: '#2C2A29',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: '#2C2A29',
    fontSize: 18,
    fontWeight: '700',
  },
  action: {
    color: '#9A7D6D',
    fontWeight: '700',
  },
});
