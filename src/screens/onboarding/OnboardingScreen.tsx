import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, FlatList, Image, StatusBar } from 'react-native';
import { theme } from '../../lib/theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  image: string;
}

const slides: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Welcome to Heldy',
    description: 'Your complete health management solution. Connect with doctors, manage your medical records, and stay healthy.',
    image: '🏥',
  },
  {
    id: '2',
    title: 'Connect with Doctors',
    description: 'Find and connect with healthcare providers near you. Chat, book appointments, and manage your health journey.',
    image: '👨‍⚕️',
  },
  {
    id: '3',
    title: 'Your Health, Secured',
    description: 'Store all your medical documents securely. Access your health summary, track your vitals, and share when needed.',
    image: '🔒',
  },
  {
    id: '4',
    title: 'Emergency Ready',
    description: 'Quick access to emergency services and your critical health information when every second counts.',
    image: '🚨',
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const renderSlide = ({ item }: { item: OnboardingSlide }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Text style={styles.imageEmoji}>{item.image}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  const onScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('RoleSelection');
    }
  };

  const skip = () => {
    navigation.navigate('RoleSelection');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      
      <TouchableOpacity style={styles.skipBtn} onPress={skip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View key={index} style={[styles.dot, index === currentIndex && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextBtn} onPress={goToNext}>
          <Text style={styles.nextBtnText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  skipBtn: { position: 'absolute', top: 60, right: 20, zIndex: 10, padding: 8 },
  skipText: { color: theme.colors.textSecondary, fontSize: 16 },
  slide: { width, alignItems: 'center', paddingHorizontal: 40, paddingTop: 80 },
  imageContainer: { width: 150, height: 150, borderRadius: 75, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 40 },
  imageEmoji: { fontSize: 70 },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text, marginBottom: 16, textAlign: 'center' },
  description: { fontSize: 16, color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: 40 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.textTertiary, marginHorizontal: 4 },
  dotActive: { backgroundColor: theme.colors.accent, width: 24 },
  footer: { paddingHorizontal: 20, paddingBottom: 40 },
  nextBtn: { backgroundColor: theme.colors.accent, padding: 16, borderRadius: 16, alignItems: 'center' },
  nextBtnText: { color: theme.colors.primary, fontSize: 18, fontWeight: '600' },
});