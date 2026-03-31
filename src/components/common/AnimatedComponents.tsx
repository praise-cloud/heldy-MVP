import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TextInput, ActivityIndicator } from 'react-native';
import { theme } from '../../lib/theme';

export function AnimatedCard({ children, style, delay = 0 }: { children: React.ReactNode; style?: any; delay?: number }) {
  const animated = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(animated, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.glassCard, style, { transform: [{ translateY: animated.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }], opacity }]}>
      {children}
    </Animated.View>
  );
}

export function PulseButton({ onPress, children, color = theme.colors.accent, size = 64 }: { onPress: () => void; children?: React.ReactNode; color?: string; size?: number }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulseAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    );
    pulseAnim.start();
    return () => pulseAnim.stop();
  }, []);

  const handlePressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale: pulse }] }}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.pulseButton, { width: size, height: size, borderRadius: size / 2, backgroundColor: color, transform: [{ scale }] }]}>
          {children}
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export function MicroCard({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;
  const handlePressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start();

  const content = <Animated.View style={[styles.glassCard, { transform: [{ scale }] }]}>{children}</Animated.View>;
  if (onPress) {
    return <TouchableOpacity activeOpacity={1} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>{content}</TouchableOpacity>;
  }
  return content;
}

export function PremiumInput({ placeholder, value, onChangeText, keyboardType, secureTextEntry }: {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.inputContainer, focused && styles.inputFocused]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </View>
  );
}

export function PremiumButton({ title, onPress, variant = 'primary', loading = false, disabled = false, style }: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  style?: any;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const handlePressIn = () => { if (!disabled) Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start(); };
  const handlePressOut = () => { if (!disabled) Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start(); };

  const variantStyles = {
    primary: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
    secondary: { backgroundColor: theme.colors.surfaceGlass, borderColor: theme.colors.border },
    danger: { backgroundColor: theme.colors.danger, borderColor: theme.colors.danger },
    ghost: { backgroundColor: 'transparent', borderColor: 'transparent' },
  };

  return (
    <TouchableOpacity activeOpacity={1} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} disabled={disabled || loading}>
      <Animated.View style={[styles.button, variantStyles[variant], { transform: [{ scale }] }, disabled && styles.buttonDisabled, style]}>
        {loading ? <ActivityIndicator color={variant === 'primary' ? theme.colors.primary : theme.colors.text} /> : <Text style={[styles.buttonText, styles[`buttonText_${variant}`]]}>{title}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
}

export function PremiumBadge({ text, color = theme.colors.success }: { text: string; color?: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: color + '20' }]}>
      <Text style={[styles.badgeText, { color }]}>{text}</Text>
    </View>
  );
}

export function GlassCard({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  glassCard: {
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: 1,
    borderColor: theme.colors.surfaceGlassBorder,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  pulseButton: {
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.glow,
  },
  inputContainer: {
    backgroundColor: theme.colors.surfaceGlass,
    borderWidth: 1,
    borderColor: theme.colors.surfaceGlassBorder,
    borderRadius: theme.borderRadius.md,
  },
  inputFocused: {
    borderColor: theme.colors.accent,
  },
  input: {
    padding: 16,
    fontSize: 16,
    color: theme.colors.text,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonText_primary: { color: theme.colors.primary },
  buttonText_secondary: { color: theme.colors.text },
  buttonText_danger: { color: theme.colors.primary },
  buttonText_ghost: { color: theme.colors.accent },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
