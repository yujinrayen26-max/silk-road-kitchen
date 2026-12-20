import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { BUTTON_HEIGHT, colors, TEXT } from './theme';

export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.screen}>
      {children}
    </ScrollView>
  );
}

export function BigButton({
  label, onPress, kind = 'primary', disabled = false,
}: { label: string; onPress: () => void; kind?: 'primary' | 'secondary'; disabled?: boolean }) {
  const primary = kind === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.btn, primary ? styles.btnPrimary : styles.btnSecondary, disabled && { opacity: 0.4 }]}>
      <Text style={[styles.btnText, { color: primary ? '#fff' : colors.brand }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress, disabled }: { label: string; selected: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[styles.chip, selected && { backgroundColor: colors.brand, borderColor: colors.brand }, disabled && { opacity: 0.35 }]}>
      <Text style={{ fontSize: TEXT, color: selected ? '#fff' : colors.text, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function Round({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable disabled={disabled} onPress={onPress} style={[styles.round, disabled && { opacity: 0.35 }]}>
      <Text style={{ fontSize: 28, color: colors.brand, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export const Title = ({ children }: { children: React.ReactNode }) => <Text style={styles.title}>{children}</Text>;
export const Body = ({ children, bold, muted }: { children: React.ReactNode; bold?: boolean; muted?: boolean }) => (
  <Text style={{ fontSize: TEXT, color: muted ? colors.muted : colors.text, fontWeight: bold ? '700' : '400' }}>{children}</Text>
);

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 14 },
  btn: { minHeight: BUTTON_HEIGHT, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  btnPrimary: { backgroundColor: colors.brand },
  btnSecondary: { backgroundColor: '#fff', borderWidth: 2, borderColor: colors.brand },
  btnText: { fontSize: TEXT, fontWeight: '700' },
  chip: { minHeight: 48, paddingHorizontal: 16, borderRadius: 24, borderWidth: 2, borderColor: colors.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  round: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: colors.brand, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.line, gap: 8 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
});
