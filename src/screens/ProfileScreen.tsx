import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { theme } from '../lib/theme';
import { AnimatedCard } from '../components/common/AnimatedComponents';
import { dummyData } from '../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

export default function ProfileScreen({ navigation }: Props) {
  const [stories] = useState(dummyData.stories);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerSection}>
        <View style={styles.storiesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storiesScroll}>
            <View style={styles.storyItem}>
              <TouchableOpacity style={styles.addStoryBtn}><Text style={styles.addStoryText}>+</Text></TouchableOpacity>
              <Text style={styles.storyLabel}>Add</Text>
            </View>
            {stories.map((story) => (
              <View key={story.id} style={styles.storyItem}>
                <View style={styles.storyCircle}><Text style={styles.storyEmoji}>{story.image}</Text></View>
                <Text style={styles.storyLabel}>{story.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>

      <AnimatedCard>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            {dummyData.user.avatarUrl ? (
              <Image source={{ uri: dummyData.user.avatarUrl }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatar}><Text style={styles.avatarText}>{dummyData.user.avatar}</Text></View>
            )}
            <TouchableOpacity style={styles.editBadge}><Text style={styles.editBadgeText}>✎</Text></TouchableOpacity>
          </View>
          <Text style={styles.userName}>{dummyData.user.name}</Text>
          <Text style={styles.userEmail}>user@heldy.com</Text>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={50}>
        <Text style={styles.sectionTitle}>Health Summary</Text>
        <View style={styles.healthGrid}>
          <View style={styles.healthItem}>
            <Text style={styles.healthValue}>{dummyData.user.bloodType}</Text>
            <Text style={styles.healthLabel}>Blood Type</Text>
          </View>
          <View style={styles.healthItem}>
            <Text style={styles.healthValue}>{dummyData.user.lastCheckup}</Text>
            <Text style={styles.healthLabel}>Last Checkup</Text>
          </View>
        </View>
        <View style={styles.allergiesSection}>
          <Text style={styles.allergiesLabel}>Allergies</Text>
          <View style={styles.allergyTags}>
            {dummyData.user.allergies.map((allergy, i) => (
              <View key={i} style={styles.allergyTag}><Text style={styles.allergyText}>{allergy}</Text></View>
            ))}
          </View>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <Text style={styles.sectionTitle}>Quick Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}><Text style={styles.statValue}>{dummyData.documents.length}</Text><Text style={styles.statLabel}>Documents</Text></View>
          <View style={styles.statItem}><Text style={styles.statValue}>{dummyData.providers.length}</Text><Text style={styles.statLabel}>Providers</Text></View>
          <View style={styles.statItem}><Text style={styles.statValue}>{dummyData.emergencyContacts.length}</Text><Text style={styles.statLabel}>Contacts</Text></View>
          <View style={styles.statItem}><Text style={styles.statValue}>${dummyData.wallet.balance.toFixed(0)}</Text><Text style={styles.statLabel}>Wallet</Text></View>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={150}>
        <Text style={styles.sectionTitle}>Menu</Text>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Documents')}><Text style={styles.menuIcon}>📄</Text><Text style={styles.menuText}>My Documents</Text><Text style={styles.menuChevron}>›</Text></TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Chat')}><Text style={styles.menuIcon}>💬</Text><Text style={styles.menuText}>Messages</Text><Text style={styles.menuChevron}>›</Text></TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('ZenBracelet')}><Text style={styles.menuIcon}>⚙</Text><Text style={styles.menuText}>Zen Bracelet</Text><Text style={styles.menuChevron}>›</Text></TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}><Text style={styles.menuIcon}>📋</Text><Text style={styles.menuText}>Medical History</Text><Text style={styles.menuChevron}>›</Text></TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}><Text style={styles.menuIcon}>🚨</Text><Text style={styles.menuText}>Emergency Info</Text><Text style={styles.menuChevron}>›</Text></TouchableOpacity>
      </AnimatedCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 120 },
  headerSection: { marginBottom: theme.spacing.md },
  storiesContainer: { paddingTop: 50 },
  storiesScroll: { paddingHorizontal: theme.spacing.md },
  storyItem: { alignItems: 'center', marginRight: 16 },
  storyCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 4, borderWidth: 2, borderColor: theme.colors.accent },
  storyEmoji: { fontSize: 28 },
  addStoryBtn: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.surfaceGlass, alignItems: 'center', justifyContent: 'center', marginBottom: 4, borderWidth: 2, borderColor: theme.colors.border, borderStyle: 'dashed' },
  addStoryText: { fontSize: 24, color: theme.colors.textTertiary },
  storyLabel: { fontSize: 11, color: theme.colors.textSecondary },
  profileHeader: { alignItems: 'center', paddingVertical: theme.spacing.md },
  avatarContainer: { position: 'relative', marginBottom: 12 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: 80, height: 80, borderRadius: 40 },
  avatarText: { fontSize: 32, fontWeight: '700', color: theme.colors.primary },
  editBadge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: theme.colors.background },
  editBadgeText: { fontSize: 14 },
  userName: { fontSize: 22, fontWeight: '700', color: theme.colors.text, marginBottom: 4 },
  userEmail: { fontSize: 14, color: theme.colors.textSecondary },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: theme.colors.text, marginBottom: 16 },
  healthGrid: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  healthItem: { alignItems: 'center' },
  healthValue: { fontSize: 20, fontWeight: '700', color: theme.colors.accent },
  healthLabel: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 4 },
  allergiesSection: { borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 12 },
  allergiesLabel: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 8 },
  allergyTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  allergyTag: { backgroundColor: theme.colors.dangerLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  allergyText: { fontSize: 12, color: theme.colors.danger },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  statItem: { width: '50%', alignItems: 'center', paddingVertical: 12 },
  statValue: { fontSize: 22, fontWeight: '700', color: theme.colors.text },
  statLabel: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 4 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuText: { flex: 1, fontSize: 15, color: theme.colors.text },
  menuChevron: { fontSize: 20, color: theme.colors.textTertiary },
});