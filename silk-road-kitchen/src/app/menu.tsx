import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { CATEGORIES, MENU } from '@/data/menuData';
import { formatUZS } from '@/data/bookingService';
import { Body, Card, Chip, Screen } from '@/data/ui';

export default function Menu() {
  const router = useRouter();
  const [category, setCategory] = useState<string>('Plov');
  return (
    <Screen>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
        ))}
      </ScrollView>
      {MENU.filter((m) => m.category === category).map((m) => (
        <Pressable key={m.id} onPress={() => router.push({ pathname: '/dish/[id]', params: { id: m.id } })}>
          <Card style={styles.row}>
            <Image source={m.photo} style={styles.photo} contentFit="cover" />
            <View style={{ flex: 1, gap: 4 }}>
              <Body bold>{m.name}</Body>
              <Body>{formatUZS(m.priceUZS)}</Body>
            </View>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 14 }, photo: { width: 84, height: 84, borderRadius: 10 } });
