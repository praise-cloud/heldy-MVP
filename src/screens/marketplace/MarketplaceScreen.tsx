import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, TextInput, ScrollView, RefreshControl } from 'react-native';
import { theme } from '../../lib/theme';
import { AnimatedCard } from '../../components/common/AnimatedComponents';
import { dummyData } from '../../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

interface MarketplaceProvider {
  id: string;
  name: string;
  specialty: string;
  address: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
}

const categories = [
  { id: 'all', label: 'All', icon: '◉' },
  { id: 'hospital', label: 'Hospitals', icon: '⌂' },
  { id: 'clinic', label: 'Clinics', icon: '◈' },
  { id: 'doctor', label: 'Doctors', icon: '◉' },
  { id: 'pharmacy', label: 'Pharmacy', icon: '◈' },
];

export default function MarketplaceScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const providers: MarketplaceProvider[] = dummyData.providers.map(p => ({
    ...p,
    rating: Math.round(3.5 + Math.random() * 1.5 * 10) / 10,
    reviewCount: Math.floor(Math.random() * 200) + 10,
    isOpen: p.isOnline,
  }));

  const onRefresh = async () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); };

  const filteredProviders = providers.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.specialty?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' ||
      (selectedCategory === 'hospital' && p.specialty?.toLowerCase().includes('hospital')) ||
      (selectedCategory === 'clinic' && p.specialty?.toLowerCase().includes('clinic')) ||
      (selectedCategory === 'doctor' && p.specialty?.toLowerCase().includes('doctor')) ||
      (selectedCategory === 'pharmacy' && p.specialty?.toLowerCase().includes('pharmacy'));
    return matchesSearch && matchesCategory;
  });

  const renderProvider = ({ item, index }: { item: MarketplaceProvider; index: number }) => (
    <AnimatedCard delay={index * 30}>
      <TouchableOpacity
        style={styles.providerCard}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('Chat', {
          screen: 'ChatScreen',
          params: { providerId: item.id, providerName: item.name }
        })}
      >
        <View style={styles.providerHeader}>
          <View style={styles.providerAvatar}>
            <Text style={styles.providerInitial}>{item.name.charAt(0)}</Text>
          </View>
          <View style={styles.providerStatus}>
            <View style={[styles.statusDot, { backgroundColor: item.isOpen ? theme.colors.success : theme.colors.textTertiary }]} />
            <Text style={styles.statusText}>{item.isOpen ? 'Open' : 'Closed'}</Text>
          </View>
        </View>

        <View style={styles.providerInfo}>
          <Text style={styles.providerName}>{item.name}</Text>
          <Text style={styles.providerSpecialty}>{item.specialty}</Text>

          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>★ {item.rating.toFixed(1)}</Text>
            <Text style={styles.reviewCount}>({item.reviewCount} reviews)</Text>
          </View>

          {item.address && (
            <Text style={styles.address} numberOfLines={1}>📍 {item.address}</Text>
          )}
        </View>

        <View style={styles.providerActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => {}}>
            <Text style={styles.actionIcon}>○</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => navigation.navigate('Chat', {
              screen: 'ChatScreen',
              params: { providerId: item.id, providerName: item.name }
            })}
          >
            <Text style={styles.bookBtnText}>Book</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </AnimatedCard>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Marketplace</Text>
        <Text style={styles.subtitle}>Find hospitals & health providers</Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search hospitals, doctors..."
          placeholderTextColor={theme.colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryChip, selectedCategory === cat.id && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={[styles.categoryIcon, selectedCategory === cat.id && styles.categoryIconActive]}>{cat.icon}</Text>
            <Text style={[styles.categoryLabel, selectedCategory === cat.id && styles.categoryLabelActive]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredProviders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.text} />}
        renderItem={renderProvider}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⌂</Text>
            <Text style={styles.emptyTitle}>No providers found</Text>
            <Text style={styles.emptyText}>Try a different search</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingTop: 50, paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.sm },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  subtitle: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    height: 48,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchIcon: { fontSize: 18, color: theme.colors.textSecondary, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: theme.colors.text },

  categoriesContainer: { maxHeight: 50, marginTop: theme.spacing.md },
  categoriesContent: { paddingHorizontal: theme.spacing.md, gap: 8, flexDirection: 'row' },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: 8,
  },
  categoryChipActive: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  categoryIcon: { fontSize: 14, color: theme.colors.textSecondary, marginRight: 6 },
  categoryIconActive: { color: theme.colors.primary },
  categoryLabel: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: '500' },
  categoryLabelActive: { color: theme.colors.primary, fontWeight: '600' },

  listContent: { padding: theme.spacing.md, paddingBottom: 120 },

  providerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  providerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  providerAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center' },
  providerInitial: { fontSize: 24, fontWeight: '600', color: theme.colors.text },
  providerStatus: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  statusText: { fontSize: 12, color: theme.colors.textSecondary },

  providerInfo: { marginBottom: 12 },
  providerName: { fontSize: 17, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  providerSpecialty: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  rating: { fontSize: 14, fontWeight: '600', color: theme.colors.accent, marginRight: 6 },
  reviewCount: { fontSize: 12, color: theme.colors.textTertiary },
  address: { fontSize: 12, color: theme.colors.textTertiary, marginTop: 4 },

  providerActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center' },
  actionIcon: { fontSize: 20, color: theme.colors.textSecondary },
  bookBtn: { backgroundColor: theme.colors.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24 },
  bookBtnText: { color: theme.colors.primary, fontWeight: '600', fontSize: 14 },

  emptyContainer: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
});