import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function AuthInput({ label, placeholder, value, onChangeText, secureTextEntry, keyboardType = 'default' }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#A8A2A0"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  label: {
    color: '#5D504A',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F6F2EE',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    color: '#2C2A29',
    fontSize: 16,
  },
});
