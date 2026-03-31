import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, Linking, TextInput, ScrollView } from 'react-native';
import { supabase, EmergencyContact } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../lib/theme';
import { AnimatedCard, MicroCard } from '../../components/common/AnimatedComponents';

export default function EmergencyScreen() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '', relationship: '' });

  useEffect(() => { if (user) fetchContacts(); }, [user]);

  const fetchContacts = async () => {
    const { data } = await supabase.from('emergency_contacts').select('*').eq('user_id', user?.id).order('created_at', { ascending: false });
    if (data) setContacts(data);
  };

  const callEmergency = () => Linking.openURL('tel:911');
  const callContact = (phone: string) => Linking.openURL(`tel:${phone}`);

  const addContact = async () => {
    if (!newContact.name || !newContact.phone) { Alert.alert('Required', 'Name and phone are required'); return; }
    await supabase.from('emergency_contacts').insert({ user_id: user?.id, name: newContact.name, phone: newContact.phone, relationship: newContact.relationship });
    setNewContact({ name: '', phone: '', relationship: '' });
    fetchContacts();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Emergency</Text>
        <Text style={styles.subtitle}>Quick access to emergency services</Text>
      </View>

      <AnimatedCard>
        <TouchableOpacity style={styles.emergencyBtn} onPress={callEmergency}>
          <View style={styles.emergencyCircle}><Text style={styles.emergencyIcon}>📞</Text></View>
          <Text style={styles.emergencyText}>Call 911</Text>
        </TouchableOpacity>
      </AnimatedCard>

      <AnimatedCard delay={50}>
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        <View style={styles.addContactForm}>
          <TextInput style={styles.input} placeholder="Name" placeholderTextColor={theme.colors.textTertiary} value={newContact.name} onChangeText={(t) => setNewContact({ ...newContact, name: t })} />
          <TextInput style={styles.input} placeholder="Phone" placeholderTextColor={theme.colors.textTertiary} value={newContact.phone} onChangeText={(t) => setNewContact({ ...newContact, phone: t })} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Relationship" placeholderTextColor={theme.colors.textTertiary} value={newContact.relationship} onChangeText={(t) => setNewContact({ ...newContact, relationship: t })} />
          <TouchableOpacity style={styles.addBtn} onPress={addContact}><Text style={styles.addBtnText}>Add Contact</Text></TouchableOpacity>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <Text style={styles.sectionTitle}>Your Contacts</Text>
        {contacts.length > 0 ? (
          contacts.map((item) => (
            <TouchableOpacity key={item.id} style={styles.contactItem} onPress={() => callContact(item.phone)}>
              <View style={styles.contactAvatar}><Text style={styles.contactInitial}>{item.name.charAt(0)}</Text></View>
              <View style={styles.contactInfo}><Text style={styles.contactName}>{item.name}</Text><Text style={styles.contactPhone}>{item.phone}</Text></View>
              <Text style={styles.callIcon}>📞</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>No contacts added yet</Text>
        )}
      </AnimatedCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 120 },
  header: { paddingTop: 50, marginBottom: theme.spacing.lg },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.danger },
  subtitle: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  emergencyBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.danger, borderRadius: theme.borderRadius.lg, padding: theme.spacing.lg },
  emergencyCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  emergencyIcon: { fontSize: 24 },
  emergencyText: { fontSize: 22, fontWeight: '700', color: theme.colors.primary },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: theme.colors.text, marginBottom: theme.spacing.md },
  addContactForm: { gap: 10 },
  input: { backgroundColor: theme.colors.surface, borderRadius: 12, padding: 14, fontSize: 15, color: theme.colors.text, borderWidth: 1, borderColor: theme.colors.border },
  addBtn: { backgroundColor: theme.colors.accent, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 8 },
  addBtnText: { color: theme.colors.primary, fontWeight: '600', fontSize: 15 },
  contactItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: 12, padding: 14, marginBottom: 8 },
  contactAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  contactInitial: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  contactPhone: { fontSize: 13, color: theme.colors.textSecondary },
  callIcon: { fontSize: 20 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary, textAlign: 'center' },
});
