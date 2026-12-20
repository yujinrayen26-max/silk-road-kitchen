import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { BigButton, Body, Screen, Title } from '@/data/ui';

export default function Home() {
  const router = useRouter();
  return (
    <Screen>
      <Title>Silk Road Kitchen</Title>
      <Image source={require('../../assets/dishes/hero.png')} style={styles.hero} contentFit="cover" />
      <Body>Open daily 11:00–23:00</Body>
      <BigButton label="Book a table" onPress={() => router.push('/book')} />
      <BigButton label="View menu" kind="secondary" onPress={() => router.push('/menu')} />
    </Screen>
  );
}
const styles = StyleSheet.create({ hero: { width: '100%', aspectRatio: 16 / 9, borderRadius: 14 } });
