import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PrimaryButton from '../components/PrimaryButton';
import AuthInput from '../components/AuthInput';
import { useAuth } from '../contexts/AuthContext';
import { TouchableWithoutFeedback, Keyboard } from 'react-native';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    signUp({ fullName });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <View style={styles.innerCard}>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>Join NexCart today to shop premium African food essentials with a calm, modern experience.</Text>

          <AuthInput label="Full name" placeholder="Your full name" value={fullName} onChangeText={setFullName} />
          <AuthInput label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <AuthInput label="Password" placeholder="Create password" secureTextEntry value={password} onChangeText={setPassword} />

          <PrimaryButton title="Register" onPress={handleRegister} style={styles.button} disabled={!fullName || !email || !password} />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.linkText}>Sign in</Text>
            </TouchableOpacity>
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
