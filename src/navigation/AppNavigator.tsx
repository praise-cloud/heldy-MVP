import React, { useState, useEffect } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';
import { theme } from '../lib/theme';

import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import DocumentsScreen from '../screens/documents/DocumentsScreen';
import DocumentDetailScreen from '../screens/documents/DocumentDetailScreen';
import UploadDocumentScreen from '../screens/documents/UploadDocumentScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import HomeScreen from '../screens/HomeScreen';
import ZenBraceletScreen from '../screens/ZenBraceletScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MarketplaceScreen from '../screens/marketplace/MarketplaceScreen';
import { Document } from '../lib/supabase';
import EmergencyScreen from '../screens/emergency/EmergencyScreen';
import LoadingScreen from '../screens/LoadingScreen';

import SplashScreen from '../screens/onboarding/SplashScreen';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import RoleSelectionScreen from '../screens/onboarding/RoleSelectionScreen';

export type AuthStackParamList = { 
  Login: undefined; 
  SignUp: undefined; 
  Onboarding: undefined;
  RoleSelection: undefined;
};

export type DocumentsStackParamList = { 
  DocumentsList: undefined; 
  DocumentDetail: { document: Document }; 
  UploadDocument: undefined; 
};

export type ChatStackParamList = { 
  ChatList: undefined; 
  ChatScreen: { providerId: string; providerName: string }; 
};

export type RootStackParamList = { Main: undefined; ZenBracelet: undefined; };

const AuthStackNav = createNativeStackNavigator<AuthStackParamList>();
const DocumentsStackNav = createNativeStackNavigator<DocumentsStackParamList>();
const ChatStackNav = createNativeStackNavigator<ChatStackParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const DarkTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: theme.colors.accent, background: theme.colors.background, card: theme.colors.surface, text: theme.colors.text, border: theme.colors.border, notification: theme.colors.accent },
};

function AuthStack() {
  return (
    <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
      <AuthStackNav.Screen name="Onboarding" component={OnboardingScreen} />
      <AuthStackNav.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <AuthStackNav.Screen name="Login" component={LoginScreen} />
      <AuthStackNav.Screen name="SignUp" component={SignUpScreen} />
    </AuthStackNav.Navigator>
  );
}

function DocumentsStack() {
  return (
    <DocumentsStackNav.Navigator screenOptions={{ headerShown: false }}>
      <DocumentsStackNav.Screen name="DocumentsList" component={DocumentsScreen} />
      <DocumentsStackNav.Screen name="DocumentDetail" component={DocumentDetailScreen} />
      <DocumentsStackNav.Screen name="UploadDocument" component={UploadDocumentScreen} />
    </DocumentsStackNav.Navigator>
  );
}

function ChatStack() {
  return (
    <ChatStackNav.Navigator screenOptions={{ headerShown: false }}>
      <ChatStackNav.Screen name="ChatList" component={ChatListScreen} />
      <ChatStackNav.Screen name="ChatScreen" component={ChatScreen} />
    </ChatStackNav.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarLabelStyle: { display: 'none' },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="home" size={28} color={color} /> }} />
      <Tab.Screen name="Documents" component={DocumentsStack} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="file-document" size={28} color={color} /> }} />
      <Tab.Screen name="Wallet" component={WalletScreen} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="wallet" size={28} color={color} /> }} />
      <Tab.Screen name="Emergency" component={EmergencyScreen} options={{ tabBarIcon: () => <View style={styles.emergencyTabContainer}><View style={styles.emergencyBtn}><MaterialCommunityIcons name="alert" size={26} color={theme.colors.primary} /></View></View> }} />
      <Tab.Screen name="Marketplace" component={MarketplaceScreen} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="store" size={28} color={color} /> }} />
      <Tab.Screen name="Chat" component={ChatStack} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="chat" size={28} color={color} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account" size={28} color={color} /> }} />
    </Tab.Navigator>
  );
}

type AppState = 'loading' | 'splash' | 'onboarding' | 'auth' | 'main';
type OnboardingSubState = 'slides' | 'roleSelection';

function AppNavigator() {
  const { session, loading: authLoading } = useAuth();
  const [appState, setAppState] = useState<AppState>('loading');
  const [onboardingState, setOnboardingState] = useState<OnboardingSubState>('slides');

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
      if (hasSeenOnboarding === 'true') {
        setAppState('auth');
      } else {
        setAppState('splash');
      }
    } catch (error) {
      setAppState('splash');
    }
  };

  const handleSplashFinish = () => {
    setAppState('onboarding');
  };

  const handleOnboardingFinish = async () => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    } catch (error) {}
    setAppState('auth');
  };

  if (authLoading || appState === 'loading') {
    return <LoadingScreen />;
  }

  if (appState === 'splash') {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (appState === 'onboarding') {
    return (
      <NavigationContainer theme={DarkTheme}>
        {onboardingState === 'slides' && (
          <OnboardingScreen 
            navigation={{ 
              navigate: (screen: string, params?: any) => {
                if (screen === 'RoleSelection') {
                  setOnboardingState('roleSelection');
                }
              },
            } as any} 
          />
        )}
        {onboardingState === 'roleSelection' && (
          <RoleSelectionScreen 
            navigation={{
              navigate: (screen: string) => {
                if (screen === 'Login') {
                  handleOnboardingFinish();
                }
              },
              goBack: () => setOnboardingState('slides'),
            } as any}
          />
        )}
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer theme={DarkTheme}>
      {session ? (
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="Main" component={MainTabs} />
          <RootStack.Screen name="ZenBracelet" component={ZenBraceletScreen} options={{ presentation: 'modal' }} />
        </RootStack.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: theme.colors.surfaceGlass,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: theme.colors.surfaceGlassBorder,
    height: 70,
    paddingHorizontal: 5,
    ...theme.shadows.medium
  },
  tabIconContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 5, marginBottom: -15 },
  tabIcon: { fontSize: 30, color: theme.colors.textTertiary },
  tabIconActive: { color: theme.colors.accent },
  emergencyTabContainer: { alignItems: 'center', justifyContent: 'center', marginTop: -24 },
  emergencyBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: theme.colors.danger, alignItems: 'center', justifyContent: 'center', ...theme.shadows.glow, borderWidth: 3, borderColor: theme.colors.background },
  emergencyIcon: { fontSize: 26 },
  loadingContainer: { flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' },
});

export default AppNavigator;