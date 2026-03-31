import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { Document } from '../../lib/supabase';
import { theme } from '../../lib/theme';
import { supabase } from '../../lib/supabase';

type RouteParams = {
  DocumentDetail: { document: Document };
};

type DocumentDetailRouteProp = RouteProp<RouteParams, 'DocumentDetail'>;

export default function DocumentDetailScreen() {
  const route = useRoute<DocumentDetailRouteProp>();
  const navigation = useNavigation();
  const { document } = route.params;

  const handleDelete = () => {
    Alert.alert('Delete Document', 'Are you sure you want to delete this document?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await supabase.from('documents').delete().eq('id', document.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{document.name}</Text>
        <Text style={styles.type}>{document.type}</Text>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Created</Text>
          <Text style={styles.detailValue}>{new Date(document.created_at).toLocaleDateString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Updated</Text>
          <Text style={styles.detailValue}>{new Date(document.updated_at).toLocaleDateString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Type</Text>
          <Text style={styles.detailValue}>{document.type}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteButtonText}>Delete Document</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 100 },
  header: { marginTop: 50, marginBottom: theme.spacing.lg },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  type: { fontSize: 16, color: theme.colors.textSecondary },
  detailsCard: { 
    backgroundColor: theme.colors.surface, 
    borderRadius: theme.borderRadius.lg, 
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  detailLabel: { fontSize: 14, color: theme.colors.textSecondary },
  detailValue: { fontSize: 14, fontWeight: '600', color: theme.colors.text },
  deleteButton: { backgroundColor: theme.colors.danger + '20', padding: 16, borderRadius: theme.borderRadius.md, alignItems: 'center' },
  deleteButtonText: { color: theme.colors.danger, fontSize: 16, fontWeight: '600' },
});
