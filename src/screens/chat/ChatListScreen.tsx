import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../lib/theme';
import { dummyData } from '../../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

type ChatConversation = {
  id: string;
  providerId: string;
  providerName: string;
  lastMessage: string;
  lastMessageTime: string;
  isOnline: boolean;
  unreadCount: number;
  imageUrl?: string;
};

export default function ChatListScreen({ navigation }: Props) {
  const conversations: ChatConversation[] = dummyData.chatConversations;

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = diff / (1000 * 60 * 60);
    if (hours < 1) return '';
    if (hours < 24) return `${Math.floor(hours)}h`;
    return date.toLocaleDateString([], { day: 'numeric', month: 'short' });
  };

  const renderConversation = ({ item }: { item: ChatConversation }) => (
    <TouchableOpacity 
      style={styles.conversationItem} 
      onPress={() => navigation.navigate('ChatScreen', { providerId: item.providerId, providerName: item.providerName })}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        {item.imageUrl ? (
          <Image source={{ uri: item.imageUrl }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.providerName.charAt(0).toUpperCase()}</Text>
          </View>
        )}
        {item.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      <View style={styles.conversationInfo}>
        <View style={styles.conversationHeader}>
          <Text style={styles.providerName}>{item.providerName}</Text>
          <Text style={styles.timeText}>{formatTime(item.lastMessageTime)}</Text>
        </View>
        <View style={styles.conversationFooter}>
          <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unreadCount > 0 ? (
            <View style={styles.unreadBadge}><Text style={styles.unreadText}>{item.unreadCount}</Text></View>
          ) : (
            <MaterialCommunityIcons name="check" size={16} color={theme.colors.textTertiary} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity><MaterialCommunityIcons name="magnify" size={24} color={theme.colors.text} /></TouchableOpacity>
          <TouchableOpacity><MaterialCommunityIcons name="dots-vertical" size={24} color={theme.colors.text} /></TouchableOpacity>
        </View>
      </View>
      
      <FlatList
        data={conversations}
        renderItem={renderConversation}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="chat-outline" size={56} color={theme.colors.textTertiary} />
            <Text style={styles.emptyTitle}>No conversations yet</Text>
            <Text style={styles.emptyText}>Add a provider to start chatting</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingTop: 50, 
    paddingHorizontal: 16, 
    paddingBottom: 16, 
    backgroundColor: theme.colors.surface,
  },
  headerTitle: { fontSize: 24, fontWeight: '700', color: theme.colors.text },
  headerActions: { flexDirection: 'row', gap: 16 },
  
  listContent: { paddingBottom: 120 },
  conversationItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  avatarContainer: { position: 'relative', marginRight: 12 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: 52, height: 52, borderRadius: 26 },
  avatarText: { fontSize: 20, fontWeight: '600', color: theme.colors.text },
  onlineIndicator: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.success, borderWidth: 2, borderColor: theme.colors.surface },
  
  conversationInfo: { flex: 1 },
  conversationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  providerName: { fontSize: 16, fontWeight: '500', color: theme.colors.text },
  timeText: { fontSize: 12, color: theme.colors.textTertiary },
  conversationFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMessage: { fontSize: 14, color: theme.colors.textSecondary, flex: 1, marginRight: 8 },
  unreadBadge: { backgroundColor: theme.colors.accent, borderRadius: 10, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  unreadText: { fontSize: 11, fontWeight: '600', color: theme.colors.primary },

  emptyContainer: { alignItems: 'center', paddingTop: 120 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginTop: 16, marginBottom: 4 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
});