import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function PrimaryButton({ title, onPress, variant = 'primary', style, disabled }) {
  const buttonStyle = [styles.button, variant === 'secondary' ? styles.secondary : styles.primary, style];
  const textStyle = [styles.text, variant === 'secondary' ? styles.secondaryText : styles.primaryText];

  return (
    <TouchableOpacity
      style={[buttonStyle, disabled ? styles.disabledButton : null]}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 4,
  },
  primary: {
    backgroundColor: '#9A7D6D',
  },
  secondary: {
    backgroundColor: '#F3E8E0',
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#5D504A',
  },
  disabledButton: {
    opacity: 0.5,
  },
});
