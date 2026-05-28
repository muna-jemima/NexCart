import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PrimaryButton from '../components/PrimaryButton';
import AuthInput from '../components/AuthInput';
import { useAuth } from '../contexts/AuthContext';
import { TouchableWithoutFeedback, Keyboard } from 'react-native';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigation.navigate('Login');
    
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <View style={styles.innerCard}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to continue ordering the best African groceries and ready-to-eat meals.</Text>

          <AuthInput label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <AuthInput label="Password" placeholder="Enter password" secureTextEntry value={password} onChangeText={setPassword} />

            <TouchableOpacity style={styles.forgotRow} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

          <PrimaryButton title="Login" onPress={handleLogin} style={styles.button} disabled={!email || !password} />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>New to NexCart?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.linkText}>Create an account</Text>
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
  forgotRow: {
    marginTop: 12,
    alignItems: 'center',
  },
  forgotText: {
    color: '#9A7D6D',
    fontWeight: '700',
  },
});
