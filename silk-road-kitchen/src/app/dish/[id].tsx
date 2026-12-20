import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { MENU } from '@/data/menuData';
import { formatUZS } from '@/data/bookingService';
import { BigButton, Body, Screen, Title } from '@/data/ui';

export default function Dish() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const m = MENU.find((x) => x.id === id);
  if (!m) return <Screen><Body>Dish not found</Body></Screen>;
  return (
    <Screen>
      <BigButton label="‹ Menu" kind="secondary" onPress={() => router.replace('/menu')} />
      <Image source={m.photo} style={styles.photo} contentFit="cover" />
      <Title>{m.name}</Title>
      <Body>{m.description}</Body>
      <Body bold>{formatUZS(m.priceUZS)}</Body>
      <Body muted>Ready in {m.prepMinutes} min</Body>
      <BigButton label="Book a table" onPress={() => router.push('/book')} />
    </Screen>
  );
}
const styles = StyleSheet.create({ photo: { width: '100%', aspectRatio: 3 / 2, borderRadius: 14 } });
