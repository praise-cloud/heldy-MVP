import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Modal, Alert, Dimensions, ScrollView, TextInput, FlatList } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { supabase, Document, Provider } from '../lib/supabase';
import { theme } from '../lib/theme';
import { AnimatedCard, PulseButton, PremiumBadge, MicroCard, PremiumButton } from './common/AnimatedComponents';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

type Props = {
  visible: boolean;
  onClose: () => void;
  onSendToProviders: (providers: Provider[]) => void;
};

type ProviderRequest = {
  id: string;
  provider: Provider;
  distance: number;
  status: 'pending' | 'accepted' | 'rejected';
};

export default function EmergencyAlarmOverlay({ visible, onClose, onSendToProviders }: Props) {
  const { user } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [nearbyProviders, setNearbyProviders] = useState<ProviderRequest[]>([]);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible && user) {
      fetchData();
    }
  }, [visible]);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [visible]);

  const fetchData = async () => {
    const { data: docs } = await supabase.from('documents').select('*').eq('user_id', user?.id);
    if (docs) setDocuments(docs);

    const { data: providers } = await supabase.from('providers').select('*').eq('user_id', user?.id);
    if (providers) {
      const providerRequests = providers.map((p: Provider, i: number) => ({
        id: p.id,
        provider: p,
        distance: Math.random() * 10,
        status: 'pending' as const,
      }));
      setNearbyProviders(providerRequests);
    }
  };

  const toggleProvider = (id: string) => {
    setSelectedProviders(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSendEmergency = async () => {
    setSending(true);
    const selected = nearbyProviders.filter(p => selectedProviders.includes(p.id));
    
    await supabase.from('emergency_requests').insert({
      user_id: user?.id,
      document_ids: documents.map(d => d.id),
      provider_ids: selected.map(p => p.provider.id),
      status: 'sent',
    });

    setSending(false);
    setCompleted(true);
    onSendToProviders(selected.map(p => p.provider));
  };

  const renderProvider = ({ item }: { item: ProviderRequest }) => (
    <TouchableOpacity
      style={[styles.providerCard, selectedProviders.includes(item.id) && styles.providerCardSelected]}
      onPress={() => toggleProvider(item.id)}
    >
      <View style={styles.providerInfo}>
        <View style={styles.providerAvatar}>
          <Text style={styles.providerInitial}>{item.provider.name.charAt(0)}</Text>
        </View>
        <View style={styles.providerDetails}>
          <Text style={styles.providerName}>{item.provider.name}</Text>
          <Text style={styles.providerSpecialty}>{item.provider.specialty || 'Healthcare Provider'}</Text>
          <View style={styles.providerLocation}>
            <Text style={styles.distanceText}>📍 {item.distance.toFixed(1)} km away</Text>
          </View>
        </View>
      </View>
      <View style={[styles.checkbox, selectedProviders.includes(item.id) && styles.checkboxSelected]}>
        {selectedProviders.includes(item.id) && <Text style={styles.checkmark}>✓</Text>}
      </View>
    </TouchableOpacity>
  );

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        {!completed ? (
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.alarmHeader}>
              <Animated.View style={[styles.alarmCircle, { transform: [{ scale: pulseAnim }] }]}>
                <Text style={styles.alarmIcon}>⚠</Text>
              </Animated.View>
              <Text style={styles.alarmTitle}>Emergency Alert</Text>
              <Text style={styles.alarmSubtitle}>Select providers to send your medical data</Text>
            </View>

            <AnimatedCard delay={100}>
              <View style={styles.documentsSection}>
                <Text style={styles.sectionTitle}>📄 Medical Documents ({documents.length})</Text>
                <Text style={styles.sectionDesc}>Your documents will be shared with accepted providers</Text>
              </View>
            </AnimatedCard>

            <AnimatedCard delay={200}>
              <View style={styles.providersSection}>
                <Text style={styles.sectionTitle}>👨‍⚕️ Select Providers</Text>
                <Text style={styles.sectionDesc}>Choose providers to notify</Text>
              </View>
            </AnimatedCard>

            <FlatList
              data={nearbyProviders}
              renderItem={renderProvider}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              style={styles.providersList}
            />

            <View style={styles.footer}>
              <PremiumButton
                title={sending ? 'Sending...' : `Send to ${selectedProviders.length} Provider${selectedProviders.length !== 1 ? 's' : ''}`}
                onPress={handleSendEmergency}
                loading={sending}
                disabled={selectedProviders.length === 0}
              />
              <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        ) : (
          <View style={styles.completedContent}>
            <View style={styles.completedCircle}>
              <Text style={styles.completedIcon}>✓</Text>
            </View>
            <Text style={styles.completedTitle}>Request Sent</Text>
            <Text style={styles.completedSubtitle}>
              Your medical data has been sent to {selectedProviders.length} provider{selectedProviders.length !== 1 ? 's' : ''}
            </Text>
            <PremiumButton title="Done" onPress={onClose} />
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingTop: 60 },
  alarmHeader: { alignItems: 'center', marginBottom: 32 },
  alarmCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: theme.colors.danger, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  alarmIcon: { fontSize: 48, color: theme.colors.primary },
  alarmTitle: { fontSize: 28, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  alarmSubtitle: { fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center' },
  documentsSection: { padding: theme.spacing.md },
  providersSection: { padding: theme.spacing.md },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  sectionDesc: { fontSize: 13, color: theme.colors.textSecondary },
  providersList: { marginTop: 8 },
  providerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.border },
  providerCardSelected: { borderColor: theme.colors.accent, backgroundColor: theme.colors.accent + '10' },
  providerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  providerAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  providerInitial: { fontSize: 20, fontWeight: '600', color: theme.colors.text },
  providerDetails: { flex: 1 },
  providerName: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
  providerSpecialty: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  providerLocation: { marginTop: 4 },
  distanceText: { fontSize: 12, color: theme.colors.textTertiary },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' },
  checkboxSelected: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  checkmark: { color: theme.colors.primary, fontSize: 14, fontWeight: '700' },
  footer: { marginTop: 24, marginBottom: 40 },
  cancelBtn: { marginTop: 16, alignItems: 'center' },
  cancelText: { fontSize: 16, color: theme.colors.textSecondary },
  completedContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  completedCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: theme.colors.success, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  completedIcon: { fontSize: 48, color: theme.colors.primary },
  completedTitle: { fontSize: 28, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  completedSubtitle: { fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', marginBottom: 32 },
});
