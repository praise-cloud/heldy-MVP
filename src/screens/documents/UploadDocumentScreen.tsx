import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../lib/theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function UploadDocumentScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [fileUri, setFileUri] = useState('');
  const { user } = useAuth();

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: '*/*' });
    if (!result.canceled) {
      setFileUri(result.assets[0].uri);
      setName(result.assets[0].name);
    }
  };

  const handleUpload = async () => {
    if (!name || !type || !fileUri) {
      Alert.alert('Error', 'Please fill all fields and pick a file');
      return;
    }

    const { error } = await supabase.from('documents').insert({
      user_id: user?.id,
      name,
      type,
      file_url: fileUri,
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'Document uploaded');
      navigation.goBack();
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Upload Document</Text>
        <Text style={styles.subtitle}>Add a new document to your collection</Text>
      </View>
      
      <TouchableOpacity style={styles.pickerButton} onPress={pickDocument}>
        <Text style={styles.pickerIcon}>📄</Text>
        <Text style={styles.pickerButtonText}>{fileUri ? 'Change File' : 'Pick Document'}</Text>
      </TouchableOpacity>

      {fileUri ? (
        <View style={styles.fileSelected}>
          <Text style={styles.fileSelectedText}>✓ File selected</Text>
        </View>
      ) : null}

      <TextInput
        style={styles.input}
        placeholder="Document Name"
        placeholderTextColor={theme.colors.textMuted}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Document Type (e.g., PDF, Image)"
        placeholderTextColor={theme.colors.textMuted}
        value={type}
        onChangeText={setType}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpload}>
        <Text style={styles.buttonText}>Upload Document</Text>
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
  pickerButton: { 
    backgroundColor: theme.colors.surface, 
    padding: theme.spacing.xl, 
    borderRadius: theme.borderRadius.lg, 
    alignItems: 'center', 
    marginBottom: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  pickerIcon: { fontSize: 48, marginBottom: 12 },
  pickerButtonText: { fontSize: 16, color: theme.colors.text },
  fileSelected: { backgroundColor: theme.colors.success + '20', padding: 12, borderRadius: theme.borderRadius.md, marginBottom: 16 },
  fileSelectedText: { color: theme.colors.success, fontSize: 14, fontWeight: '600', textAlign: 'center' },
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
  button: { backgroundColor: theme.colors.accent, padding: 16, borderRadius: theme.borderRadius.md, alignItems: 'center', marginTop: 8 },
  buttonText: { color: theme.colors.primary, fontSize: 16, fontWeight: '600' },
});
