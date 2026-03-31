import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, RefreshControl, FlatList, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../lib/theme';
import { AnimatedCard } from '../components/common/AnimatedComponents';
import { dummyData } from '../lib/dummyData';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

type Provider = { id: string; name: string; specialty: string; distance: number; isOnline: boolean; imageUrl?: string };

export default function HomeScreen({ navigation }: Props) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); };

  const nearbyDoctors: Provider[] = dummyData.doctors;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.text} />}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.avatarBtn}>
            {dummyData.user.avatarUrl ? (
              <Image source={{ uri: dummyData.user.avatarUrl }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatar}><Text style={styles.avatarText}>{dummyData.user.avatar}</Text></View>
            )}
          </TouchableOpacity>
          <View>
            <Text style={styles.greeting}>Welcome</Text>
            <Text style={styles.userName}>{dummyData.user.name}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtnBracelet} onPress={() => navigation.navigate('ZenBracelet')}>
            <MaterialCommunityIcons name="watch" size={22} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialCommunityIcons name="bell-outline" size={22} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <AnimatedCard>
        <TouchableOpacity style={styles.walletMiniCard} onPress={() => navigation.navigate('Wallet')}>
          <View style={styles.walletInfo}>
            <Text style={styles.walletLabel}>Wallet Balance</Text>
            <Text style={styles.walletAmount}>${dummyData.wallet.balance.toFixed(2)}</Text>
          </View>
          <View style={styles.walletAction}>
            <MaterialCommunityIcons name="wallet" size={24} color={theme.colors.accent} />
          </View>
        </TouchableOpacity>
      </AnimatedCard>

      <AnimatedCard delay={50}>
        <Text style={styles.sectionTitle}>Doctors Near You</Text>
        <FlatList
          data={nearbyDoctors}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.doctorCard} onPress={() => navigation.navigate('Chat')}>
              <View style={styles.doctorAvatar}>
                {item.imageUrl ? (
                  <Image source={{ uri: item.imageUrl }} style={styles.doctorImage} />
                ) : (
                  <Text style={styles.doctorInitial}>{item.name.charAt(0)}</Text>
                )}
                {item.isOnline && <View style={styles.onlineDot} />}
              </View>
              <Text style={styles.doctorName} numberOfLines={1}>{item.name.split(' ').slice(1).join(' ')}</Text>
              <Text style={styles.doctorSpecialty}>{item.specialty}</Text>
              <View style={styles.doctorDistance}>
                <MaterialCommunityIcons name="map-marker" size={12} color={theme.colors.textTertiary} />
                <Text style={styles.distanceText}> {item.distance.toFixed(1)} km</Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <Text style={styles.sectionTitle}>Health Summary</Text>
        <View style={styles.healthSummary}>
          {Object.entries(dummyData.healthSummary).slice(0, 4).map(([key, item]) => (
            <View key={key} style={styles.healthItem}>
              <Text style={styles.healthIcon}>{item.icon}</Text>
              <Text style={styles.healthValue}>{item.value}</Text>
              <Text style={styles.healthLabel}>{key === 'heartRate' ? 'Heart Rate' : key === 'sleep' ? 'Sleep' : key === 'energy' ? 'Energy' : 'Stress'}</Text>
            </View>
          ))}
        </View>
      </AnimatedCard>

      <AnimatedCard delay={150}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {dummyData.quickActions.map((action) => (
            <TouchableOpacity key={action.id} style={styles.actionItem} onPress={() => navigation.navigate(action.action)}>
              <View style={[styles.actionCircle, { backgroundColor: action.id === '1' ? theme.colors.accentLight : action.id === '2' ? theme.colors.successLight : action.id === '3' ? theme.colors.goldLight : theme.colors.warningLight }]}>
                <MaterialCommunityIcons 
                  name={action.icon === '📄' ? 'file-document-outline' : action.icon === '💬' ? 'message-outline' : action.icon === '⚙' ? 'watch' : 'clipboard-text-outline'} 
                  size={22} 
                  color={theme.colors.text} 
                />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </AnimatedCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingBottom: 120 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: theme.spacing.md, paddingTop: 50, marginBottom: theme.spacing.md },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatarBtn: { marginRight: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: 44, height: 44, borderRadius: 22 },
  avatarText: { fontSize: 18, fontWeight: '700', color: theme.colors.primary },
  greeting: { fontSize: 13, color: theme.colors.textSecondary },
  userName: { fontSize: 18, fontWeight: '600', color: theme.colors.text },
  headerRight: { flexDirection: 'row', gap: 10 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surfaceGlass, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.surfaceGlassBorder },
  iconBtnBracelet: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center', ...theme.shadows.glow },
  walletMiniCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing.md },
  walletInfo: {},
  walletLabel: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4 },
  walletAmount: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  walletAction: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.accentLight, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: theme.colors.text, marginBottom: 16 },
  doctorCard: { width: 100, alignItems: 'center', marginRight: 16 },
  doctorAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginBottom: 8, position: 'relative', overflow: 'hidden' },
  doctorImage: { width: 60, height: 60, borderRadius: 30 },
  doctorInitial: { fontSize: 24, fontWeight: '600', color: theme.colors.text },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: theme.colors.success, borderWidth: 2, borderColor: theme.colors.background },
  doctorName: { fontSize: 13, fontWeight: '600', color: theme.colors.text, textAlign: 'center' },
  doctorSpecialty: { fontSize: 11, color: theme.colors.textSecondary, textAlign: 'center' },
  doctorDistance: { marginTop: 4, flexDirection: 'row', alignItems: 'center' },
  distanceText: { fontSize: 10, color: theme.colors.textTertiary },
  healthSummary: { flexDirection: 'row', justifyContent: 'space-around' },
  healthItem: { alignItems: 'center' },
  healthIcon: { fontSize: 24, marginBottom: 8 },
  healthValue: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  healthLabel: { fontSize: 11, color: theme.colors.textSecondary, marginTop: 4 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  actionItem: { width: '25%', alignItems: 'center', marginBottom: 16 },
  actionCircle: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  actionLabel: { fontSize: 11, color: theme.colors.textSecondary },
});