import React, { useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from '../contexts/AuthContext';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import HomeScreen from '../screens/HomeScreen';

const AuthStack = createNativeStackNavigator();
const AppStack = createNativeStackNavigator();

export default function AppNavigation() {
  const [user, setUser] = useState(null);

  const auth = useMemo(
    () => ({
      user,
      signIn: ({ fullName, email }) => {
        setUser({ name: fullName || email?.split('@')[0] || 'Food Lover' });
      },
      signUp: ({ fullName }) => {
        setUser({ name: fullName || 'Food Lover' });
      },
      signOut: () => setUser(null),
    }),
    [user]
  );

  return (
    <AuthProvider value={auth}>
      <NavigationContainer>
        {user ? (
          <AppStack.Navigator screenOptions={{ headerShown: false }}>
            <AppStack.Screen name="Home" component={HomeScreen} />
          </AppStack.Navigator>
        ) : (
          <AuthStack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
            <AuthStack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
            
          </AuthStack.Navigator>
        )}
      </NavigationContainer>
    </AuthProvider>
  );
}
