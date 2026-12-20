import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { formatDay, formatUZS } from '@/data/bookingService';
import { MENU } from '@/data/menuData';
import { useStore } from '@/data/store';
import { BigButton, Body, Card, Round, Screen } from '@/data/ui';

export default function PreOrderScreen() {
  const router = useRouter();
  const s = useStore();
  const [adding, setAdding] = useState(s.preOrder.items.length === 0);
  const items = s.preOrder.items;

  return (
    <Screen>
      <Body muted>{formatDay(s.date)} · {s.time} · {s.guests} guests</Body>
      {items.map((i) => (
        <Card key={i.menuItem.id}>
          <Body bold>{i.menuItem.name}</Body>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Round label="−" onPress={() => s.changeDish(i.menuItem, -1)} />
            <Body bold>{String(i.quantity)}</Body>
            <Round label="+" onPress={() => s.changeDish(i.menuItem, 1)} />
            <Body>{formatUZS(i.subtotal())}</Body>
          </View>
        </Card>
      ))}
      <BigButton label={adding ? 'Hide dishes' : '+ Add dishes'} kind="secondary" onPress={() => setAdding(!adding)} />
      {adding &&
        MENU.map((m) => (
          <Card key={m.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Body bold>{m.name}</Body>
              <Body muted>{formatUZS(m.priceUZS)}</Body>
            </View>
            <Round label="+" onPress={() => s.changeDish(m, 1)} />
          </Card>
        ))}
      <Body bold>Total: {formatUZS(s.preOrder.total())}</Body>
      <BigButton
        label="Confirm booking"
        disabled={items.length === 0}
        onPress={() => {
          if (s.confirmBooking(true)) router.replace('/confirmed');
        }}
      />
    </Screen>
  );
}
