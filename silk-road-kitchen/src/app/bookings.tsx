import { useRouter } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { formatDay, formatUZS } from '@/data/bookingService';
import { useStore } from '@/data/store';
import { colors } from '@/data/theme';
import { BigButton, Body, Card, Screen } from '@/data/ui';

const chip = { confirmed: [colors.okBg, colors.ok], requested: [colors.warnBg, colors.warn], cancelled: [colors.badBg, colors.bad] } as const;

export default function Bookings() {
  const router = useRouter();
  const s = useStore();
  if (s.bookings.length === 0)
    return (
      <Screen>
        <Body>You have no bookings yet.</Body>
        <BigButton label="Book a table" onPress={() => router.push('/book')} />
      </Screen>
    );
  return (
    <Screen>
      {s.bookings.map((b) => {
        const [bg, fg] = chip[b.status];
        return (
          <Card key={b.id}>
            <Body bold>{formatDay(b.date)} · {b.time}</Body>
            <Body>{b.guests} guests · Table {b.table.number}</Body>
            <Body muted>{b.preOrder ? `Pre-order: ${formatUZS(b.preOrder.total())}` : 'No pre-order'}</Body>
            <Text style={{ alignSelf: 'flex-start', backgroundColor: bg, color: fg, fontSize: 16, fontWeight: '700', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 14, overflow: 'hidden' }}>{b.status}</Text>
            {b.status !== 'cancelled' && <BigButton label="Cancel booking" kind="secondary" onPress={() => s.cancelBooking(b.id)} />}
          </Card>
        );
      })}
    </Screen>
  );
}
