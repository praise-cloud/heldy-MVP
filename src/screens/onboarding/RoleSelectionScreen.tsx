import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../lib/theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = { navigation: NativeStackNavigationProp<any>; };

export default function RoleSelectionScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={28} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Join as</Text>
        <Text style={styles.subtitle}>Choose your role to continue</Text>

        <TouchableOpacity 
          style={styles.roleCard}
          onPress={() => navigation.navigate('Login')}
        >
          <View style={styles.roleIconContainer}>
            <MaterialCommunityIcons name="account" size={28} color={theme.colors.accent} />
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>Patient</Text>
            <Text style={styles.roleDescription}>Access healthcare services, manage records, and connect with doctors</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.roleCard}
          onPress={() => navigation.navigate('Login')}
        >
          <View style={[styles.roleIconContainer, styles.doctorIconContainer]}>
            <MaterialCommunityIcons name="doctor" size={28} color={theme.colors.gold} />
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>Doctor</Text>
            <Text style={styles.roleDescription}>Manage patients, appointments, and provide healthcare services</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.textTertiary} />
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Already have an account? 
        <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}> Login</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A', paddingHorizontal: 20 },
  header: { paddingTop: 50, marginBottom: 20 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  backText: { fontSize: 28, color: theme.colors.text },
  content: { flex: 1, paddingTop: 40 },
  title: { fontSize: 32, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  subtitle: { fontSize: 16, color: theme.colors.textSecondary, marginBottom: 40 },
  roleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: theme.colors.border },
  roleIconContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: theme.colors.accentLight, justifyContent: 'center', alignItems: 'center' },
  doctorIconContainer: { backgroundColor: theme.colors.goldLight },
  roleIcon: { fontSize: 28 },
  roleInfo: { flex: 1, marginLeft: 16 },
  roleTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 4 },
  roleDescription: { fontSize: 13, color: theme.colors.textSecondary, lineHeight: 18 },
  arrow: { fontSize: 20, color: theme.colors.textTertiary },
  footerText: { textAlign: 'center', color: theme.colors.textSecondary, fontSize: 14, paddingBottom: 40 },
  loginLink: { color: theme.colors.accent, fontWeight: '600' },
});