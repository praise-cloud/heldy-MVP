import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, Share } from 'react-native';
import { supabase, Share as ShareType, Document } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Crypto from 'expo-crypto';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function SharesScreen({ navigation }: Props) {
  const { user } = useAuth();
  const [shares, setShares] = useState<ShareType[]>([]);

  useEffect(() => {
    if (user) {
      fetchShares();
    }
  }, [user]);

  const fetchShares = async () => {
    const { data, error } = await supabase
      .from('shares')
      .select('*')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setShares(data);
    }
  };

  const createShare = async (documentId: string) => {
    const token = Crypto.randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await supabase.from('shares').insert({
      user_id: user?.id,
      document_id: documentId,
      token,
      expires_at: expiresAt.toISOString(),
    });

    fetchShares();
  };

  const deleteShare = async (id: string) => {
    Alert.alert('Delete Share', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await supabase.from('shares').delete().eq('id', id);
          fetchShares();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shared Documents</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Documents')}>
          <Text style={styles.addButtonText}>+ Share New</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.shareCard}
            onLongPress={() => deleteShare(item.id)}
          >
            <Text style={styles.shareToken}>Token: {item.token.substring(0, 8)}...</Text>
            <Text style={styles.shareExpiry}>Expires: {new Date(item.expires_at).toLocaleDateString()}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No shared documents</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, marginTop: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2563eb' },
  addButton: { backgroundColor: '#2563eb', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addButtonText: { color: '#fff', fontWeight: '600' },
  shareCard: { backgroundColor: '#f5f5f5', padding: 16, borderRadius: 12, margin: 10 },
  shareToken: { fontSize: 14, fontWeight: '600', color: '#333' },
  shareExpiry: { fontSize: 14, color: '#666', marginTop: 4 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#999' },
});
