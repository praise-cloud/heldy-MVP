import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Image } from 'react-native';
import { theme } from '../lib/theme';
import { AnimatedCard, PremiumButton, PulseButton } from '../components/common/AnimatedComponents';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function ZenBraceletScreen({ navigation }: Props) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Animated.View style={styles.productImageContainer}>
          <View style={styles.productCircle}>
            <Text style={styles.productIcon}>⚙</Text>
          </View>
          <Animated.View style={[styles.pulseRing, { transform: [{ scale: pulseAnim }] }]} />
        </Animated.View>

        <AnimatedCard delay={100}>
          <View style={styles.productInfo}>
            <Text style={styles.badge}>COMING SOON</Text>
            <Text style={styles.productName}>Zen Health Bracelet</Text>
            <Text style={styles.productTagline}>Your health, in sync</Text>
          </View>
        </AnimatedCard>

        <AnimatedCard delay={200}>
          <View style={styles.features}>
            <Text style={styles.featuresTitle}>Features</Text>
            {[
              { icon: '♡', title: 'Heart Rate', desc: '24/7 continuous monitoring' },
              { icon: '⏱', title: 'Stress Detection', desc: 'Real-time stress response alerts' },
              { icon: '😴', title: 'Sleep Tracking', desc: 'Detailed sleep analysis' },
              { icon: '📊', title: 'Activity', desc: 'Steps, calories, and movement' },
            ].map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Text>{feature.icon}</Text>
                </View>
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDesc}>{feature.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </AnimatedCard>

        <AnimatedCard delay={300}>
          <View style={styles.notifySection}>
            <Text style={styles.notifyTitle}>Get Notified</Text>
            <Text style={styles.notifyText}>Be the first to know when Zen is available</Text>
            <PremiumButton title="Notify Me" variant="secondary" onPress={() => {}} />
          </View>
        </AnimatedCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingTop: 50, paddingHorizontal: theme.spacing.md },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 20, color: theme.colors.text },
  content: { padding: theme.spacing.md, paddingBottom: 100 },
  productImageContainer: { alignItems: 'center', marginVertical: theme.spacing.xl },
  productCircle: { width: 160, height: 160, borderRadius: 80, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: theme.colors.accent },
  productIcon: { fontSize: 64, color: theme.colors.accent },
  pulseRing: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 2, borderColor: theme.colors.accent, opacity: 0.3 },
  productInfo: { alignItems: 'center', marginBottom: theme.spacing.xl },
  badge: { fontSize: 12, fontWeight: '700', color: theme.colors.accent, letterSpacing: 2, marginBottom: 12 },
  productName: { fontSize: 32, fontWeight: '700', color: theme.colors.text, textAlign: 'center', marginBottom: 8 },
  productTagline: { fontSize: 16, color: theme.colors.textSecondary },
  features: { padding: theme.spacing.md },
  featuresTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: theme.spacing.md },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.md },
  featureIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  featureDesc: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  notifySection: { alignItems: 'center', padding: theme.spacing.lg },
  notifyTitle: { fontSize: 20, fontWeight: '600', color: theme.colors.text, marginBottom: 8 },
  notifyText: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 16, textAlign: 'center' },
});
