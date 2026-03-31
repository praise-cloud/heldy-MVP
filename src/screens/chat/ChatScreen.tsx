import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Image, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../lib/theme';
import { dummyData } from '../../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

type Props = { navigation: NativeStackNavigationProp<any>; route: RouteProp<{ ChatScreen: { providerId: string; providerName: string } }, 'ChatScreen'>; };

type Message = { id: string; text: string; senderId: string; createdAt: string; isMine: boolean };

export default function ChatScreen({ navigation, route }: Props) {
  const { providerId, providerName } = route.params;
  
  const initialMessages = dummyData.chatMessages[providerId as keyof typeof dummyData.chatMessages] || dummyData.chatMessages['1'];
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isOnline] = useState(Math.random() > 0.3);
  const flatListRef = useRef<FlatList>(null);

  const providerImage = dummyData.providers.find(p => p.id === providerId)?.imageUrl;

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      senderId: 'me',
      createdAt: new Date().toISOString(),
      isMine: true,
    };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageContainer, item.isMine ? styles.myMessageContainer : styles.theirMessageContainer]}>
      <View style={[styles.messageBubble, item.isMine ? styles.myBubble : styles.theirBubble]}>
        <Text style={[styles.messageText, item.isMine ? styles.myText : styles.theirText]}>{item.text}</Text>
        <View style={styles.messageFooter}>
          <Text style={[styles.messageTime, item.isMine ? styles.myTime : styles.theirTime]}>{formatTime(item.createdAt)}</Text>
          {item.isMine && <Text style={styles.checkmarks}>✓</Text>}
        </View>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.surface} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={28} color={theme.colors.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerInfo} activeOpacity={0.7}>
          <View style={styles.headerAvatar}>
            {providerImage ? (
              <Image source={{ uri: providerImage }} style={styles.headerAvatarImage} />
            ) : (
              <Text style={styles.headerAvatarText}>{providerName.charAt(0)}</Text>
            )}
            {isOnline && <View style={styles.onlineDot} />}
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerName}>{providerName}</Text>
            <Text style={styles.headerStatus}>{isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerAction}><MaterialCommunityIcons name="phone" size={22} color={theme.colors.text} /></TouchableOpacity>
          <TouchableOpacity style={styles.headerAction}><MaterialCommunityIcons name="dots-vertical" size={22} color={theme.colors.text} /></TouchableOpacity>
        </View>
      </View>

      <View style={styles.chatBackground}>
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        />
      </View>

      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.inputAction}><MaterialCommunityIcons name="plus" size={26} color={theme.colors.textSecondary} /></TouchableOpacity>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={theme.colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
            blurOnSubmit={false}
          />
        </View>
        {inputText.trim() ? (
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <MaterialCommunityIcons name="send" size={22} color={theme.colors.primary} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.micBtn}>
            <MaterialCommunityIcons name="microphone" size={22} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingTop: 50, 
    paddingHorizontal: 12, 
    paddingBottom: 12, 
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: { padding: 8 },
  backIcon: { fontSize: 28, color: theme.colors.text },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', marginLeft: 8 },
  headerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  headerAvatarImage: { width: 44, height: 44, borderRadius: 22 },
  headerAvatarText: { fontSize: 18, fontWeight: '600', color: theme.colors.text },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.success, borderWidth: 2, borderColor: theme.colors.surface },
  headerTextContainer: { marginLeft: 12 },
  headerName: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
  headerStatus: { fontSize: 12, color: theme.colors.success, marginTop: 2 },
  headerActions: { flexDirection: 'row' },
  headerAction: { padding: 10 },
  headerActionIcon: { fontSize: 20, color: theme.colors.text },

  chatBackground: { flex: 1, backgroundColor: theme.colors.background },
  messagesList: { padding: 16, paddingBottom: 20 },

  messageContainer: { marginVertical: 4, paddingHorizontal: 8 },
  myMessageContainer: { alignItems: 'flex-end' },
  theirMessageContainer: { alignItems: 'flex-start' },

  messageBubble: { maxWidth: '80%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20 },
  myBubble: { backgroundColor: theme.colors.accent, borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: theme.colors.surface, borderBottomLeftRadius: 4 },

  messageText: { fontSize: 15, lineHeight: 20 },
  myText: { color: theme.colors.primary },
  theirText: { color: theme.colors.text },

  messageFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 4 },
  messageTime: { fontSize: 11 },
  myTime: { color: theme.colors.primary, opacity: 0.7 },
  theirTime: { color: theme.colors.textTertiary },
  checkmarks: { fontSize: 12, color: theme.colors.primary, marginLeft: 4 },

  inputBar: { 
    flexDirection: 'row', 
    alignItems: 'flex-end', 
    paddingHorizontal: 12, 
    paddingVertical: 12, 
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  inputAction: { padding: 8 },
  inputActionIcon: { fontSize: 24, color: theme.colors.textSecondary },
  inputWrapper: { flex: 1, backgroundColor: theme.colors.surfaceLight, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, marginHorizontal: 8, maxHeight: 100 },
  input: { fontSize: 15, color: theme.colors.text, maxHeight: 80 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center' },
  sendIcon: { fontSize: 22, color: theme.colors.primary },
  micBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center' },
  micIcon: { fontSize: 20 },
});