import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, RefreshControl } from 'react-native';
import { supabase, Provider } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../lib/theme';
import { AnimatedCard } from '../../components/common/AnimatedComponents';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

export default function ProvidersScreen({ navigation }: Props) {
  const { user } = useAuth();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { if (user) fetchProviders(); }, [user]);

  const fetchProviders = async () => {
    const { data } = await supabase.from('providers').select('*').eq('user_id', user?.id).order('created_at', { ascending: false });
    if (data) setProviders(data);
  };

  const onRefresh = async () => { setRefreshing(true); await fetchProviders(); setRefreshing(false); };

  const deleteProvider = (id: string) => {
    Alert.alert('Delete Provider', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await supabase.from('providers').delete().eq('id', id); fetchProviders(); } },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Providers</Text>
          <Text style={styles.subtitle}>{providers.length} saved</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddProvider')}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={providers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.text} />}
        renderItem={({ item, index }) => (
          <AnimatedCard delay={index * 30}>
            <TouchableOpacity style={styles.providerCard} onLongPress={() => deleteProvider(item.id)} activeOpacity={0.7}>
              <View style={styles.providerAvatar}><Text style={styles.providerInitial}>{item.name.charAt(0)}</Text></View>
              <View style={styles.providerInfo}>
                <Text style={styles.providerName}>{item.name}</Text>
                <Text style={styles.providerSpecialty}>{item.specialty || 'Healthcare Provider'}</Text>
                {item.phone && <Text style={styles.providerContact}>{item.phone}</Text>}
              </View>
              <TouchableOpacity style={styles.chatBtn} onPress={() => navigation.navigate('Chat')}>
                <Text style={styles.chatIcon}>💬</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </AnimatedCard>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>👨‍⚕️</Text>
            <Text style={styles.emptyTitle}>No providers</Text>
            <Text style={styles.emptyText}>Add your first provider</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 50, paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.md },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  subtitle: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  addBtn: { backgroundColor: theme.colors.accent, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  addBtnText: { color: theme.colors.primary, fontWeight: '600', fontSize: 14 },
  listContent: { padding: theme.spacing.md, paddingBottom: 120 },
  providerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md },
  providerAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  providerInitial: { fontSize: 20, fontWeight: '600', color: theme.colors.text },
  providerInfo: { flex: 1 },
  providerName: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  providerSpecialty: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  providerContact: { fontSize: 12, color: theme.colors.textTertiary, marginTop: 2 },
  chatBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center' },
  chatIcon: { fontSize: 18 },
  emptyContainer: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
});
