import { useRouter } from 'expo-router';
import React from 'react';
import { formatDay, formatUZS } from '@/data/bookingService';
import { useStore } from '@/data/store';
import { BigButton, Body, Card, Screen, Title } from '@/data/ui';

export default function Confirmed() {
  const router = useRouter();
  const b = useStore().lastBooking;
  if (!b) return <Screen><Body>No booking yet.</Body><BigButton label="Home" onPress={() => router.replace('/')} /></Screen>;
  return (
    <Screen>
      <Title>✓ Booking confirmed</Title>
      <Card>
        <Body bold>No. {b.confirmationNumber}</Body>
        <Body>{formatDay(b.date)} · {b.time}</Body>
        <Body>{b.guests} guests · Table {b.table.number}</Body>
        {b.preOrder && (
          <>
            <Body bold>Pre-order</Body>
            {b.preOrder.items.map((i) => <Body key={i.menuItem.id}>{i.quantity} × {i.menuItem.name}</Body>)}
            <Body bold>{formatUZS(b.preOrder.total())}</Body>
            <Body muted>Kitchen starts at {b.preOrder.startCookingAt(b.time)}</Body>
          </>
        )}
      </Card>
      <BigButton label="My bookings" onPress={() => router.replace('/bookings')} />
      <BigButton label="Home" kind="secondary" onPress={() => router.replace('/')} />
    </Screen>
  );
}
