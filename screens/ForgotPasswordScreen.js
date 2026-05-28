import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PrimaryButton from '../components/PrimaryButton';
import AuthInput from '../components/AuthInput';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  const handleSend = () => {
    // Mock behavior: in a real app call API to send reset link
    Keyboard.dismiss();
    Alert.alert('Reset link sent', `A password reset link has been sent to ${email || 'your email'}.`);
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
          <View style={styles.innerCard}>
            <Text style={styles.title}>Forgot password</Text>
            <Text style={styles.subtitle}>Enter your email and we’ll send a password reset link.</Text>

            <AuthInput label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" />

            <PrimaryButton title="Send reset link" onPress={handleSend} style={styles.button} disabled={!email} />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Remembered your password?</Text>
              <TouchableWithoutFeedback onPress={() => navigation.navigate('Login')}>
                <Text style={styles.linkText}>Sign in</Text>
              </TouchableWithoutFeedback>
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F4EF',
  },
  container: {
    flex: 1,
    padding: 24,
  },
  innerCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 28,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 28,
    elevation: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#2C2A29',
    marginBottom: 10,
  },
  subtitle: {
    color: '#6E6B7B',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#6E6B7B',
    marginRight: 8,
  },
  linkText: {
    color: '#9A7D6D',
    fontWeight: '700',
  },
});
