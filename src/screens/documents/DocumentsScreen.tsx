import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import { theme } from '../../lib/theme';
import { AnimatedCard } from '../../components/common/AnimatedComponents';
import { dummyData } from '../../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

type Doc = { id: string; name: string; type: string; created_at: string; size: string };

export default function DocumentsScreen({ navigation }: Props) {
  const [refreshing, setRefreshing] = useState(false);
  const documents: Doc[] = dummyData.documents;

  const onRefresh = async () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); };

  const deleteDocument = (id: string) => {
    Alert.alert('Delete Document', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive' },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Documents</Text>
          <Text style={styles.subtitle}>{documents.length} files</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('UploadDocument')}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={documents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.text} />}
        renderItem={({ item, index }) => (
          <AnimatedCard delay={index * 30}>
            <TouchableOpacity style={styles.documentCard} onPress={() => {}} onLongPress={() => deleteDocument(item.id)} activeOpacity={0.7}>
              <View style={styles.docIcon}><Text style={styles.docIconText}>📄</Text></View>
              <View style={styles.docInfo}>
                <Text style={styles.documentName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.documentMeta}>{item.type} • {item.size}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </AnimatedCard>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📄</Text>
            <Text style={styles.emptyTitle}>No documents</Text>
            <Text style={styles.emptyText}>Add your first document</Text>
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
  documentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md },
  docIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  docIconText: { fontSize: 20 },
  docInfo: { flex: 1 },
  documentName: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  documentMeta: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 4 },
  chevron: { fontSize: 20, color: theme.colors.textTertiary },
  emptyContainer: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
});
