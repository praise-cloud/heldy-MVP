import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../lib/theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function AddProviderScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const { user } = useAuth();

  const handleSave = async () => {
    if (!name) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    const { error } = await supabase.from('providers').insert({
      user_id: user?.id,
      name,
      specialty,
      phone,
      email,
      address,
      notes,
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'Provider added');
      navigation.goBack();
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Add Provider</Text>
        <Text style={styles.subtitle}>Save a healthcare provider</Text>
      </View>

      <TextInput 
        style={styles.input} 
        placeholder="Name *" 
        placeholderTextColor={theme.colors.textMuted} 
        value={name} 
        onChangeText={setName} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Specialty" 
        placeholderTextColor={theme.colors.textMuted} 
        value={specialty} 
        onChangeText={setSpecialty} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Phone" 
        placeholderTextColor={theme.colors.textMuted} 
        value={phone} 
        onChangeText={setPhone} 
        keyboardType="phone-pad" 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        placeholderTextColor={theme.colors.textMuted} 
        value={email} 
        onChangeText={setEmail} 
        keyboardType="email-address" 
        autoCapitalize="none" 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Address" 
        placeholderTextColor={theme.colors.textMuted} 
        value={address} 
        onChangeText={setAddress} 
      />
      <TextInput 
        style={[styles.input, styles.textArea]} 
        placeholder="Notes" 
        placeholderTextColor={theme.colors.textMuted} 
        value={notes} 
        onChangeText={setNotes} 
        multiline 
        numberOfLines={4} 
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Provider</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 100 },
  header: { marginTop: 50, marginBottom: theme.spacing.lg },
  title: { fontSize: 32, fontWeight: '700', color: theme.colors.text },
  subtitle: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 },
  input: { 
    backgroundColor: theme.colors.surface, 
    padding: 16, 
    borderRadius: theme.borderRadius.md, 
    marginBottom: 16, 
    fontSize: 16, 
    color: theme.colors.text,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: theme.colors.accent, padding: 16, borderRadius: theme.borderRadius.md, alignItems: 'center', marginTop: 8 },
  buttonText: { color: theme.colors.primary, fontSize: 16, fontWeight: '600' },
});
