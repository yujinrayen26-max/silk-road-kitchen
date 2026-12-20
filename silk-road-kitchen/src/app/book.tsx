import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { dateKey, formatDay, hoursUntil, LAST_BOOKING, OPEN_FROM, PRE_ORDER_HOURS } from '@/data/bookingService';
import { toMinutes, toTime } from '@/data/models';
import { useStore } from '@/data/store';
import { colors } from '@/data/theme';
import { BigButton, Body, Card, Chip, Round, Screen } from '@/data/ui';

const days = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return dateKey(d);
});
const times: string[] = [];
for (let m = toMinutes(OPEN_FROM); m <= toMinutes(LAST_BOOKING); m += 30) times.push(toTime(m));

export default function Book() {
  const router = useRouter();
  const s = useStore();
  const available = s.freeTableNumber !== null;
  const inPast = hoursUntil(s.date, s.time) < 0;

  return (
    <Screen>
      <Body bold>Date</Body>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {days.map((d) => (
          <Chip key={d} label={formatDay(d)} selected={d === s.date} onPress={() => s.setDate(d)} />
        ))}
      </ScrollView>

      <Body bold>Time</Body>
      <View style={styles.wrap}>
        {times.map((t) => (
          <Chip key={t} label={t} selected={t === s.time} disabled={hoursUntil(s.date, t) < 0} onPress={() => s.setTime(t)} />
        ))}
      </View>

      <Body bold>Guests</Body>
      <View style={styles.guests}>
        <Round label="−" disabled={s.guests <= 1} onPress={() => s.setGuests(s.guests - 1)} />
        <Body bold>{String(s.guests)}</Body>
        <Round label="+" disabled={s.guests >= 8} onPress={() => s.setGuests(s.guests + 1)} />
      </View>

      <Card style={{ backgroundColor: inPast ? colors.badBg : available ? colors.okBg : colors.warnBg }}>
        {inPast ? (
          <Body>This time has already passed. Please choose a later time.</Body>
        ) : available ? (
          <Body bold>✓ Table {s.freeTableNumber} is free at {s.time}</Body>
        ) : (
          <>
            <Body bold>No free table at {s.time}.</Body>
            {s.suggestion ? <BigButton label={`Try ${s.suggestion}`} kind="secondary" onPress={() => s.setTime(s.suggestion!)} /> : <Body>No free table later today. Try another day.</Body>}
          </>
        )}
      </Card>

      <BigButton label="Choose dishes" disabled={!available || inPast || !s.canPreOrder} onPress={() => router.push('/preorder')} />
      {available && !inPast && !s.canPreOrder && <Body muted>Pre-orders must be made at least {PRE_ORDER_HOURS} hours before the booking.</Body>}
      <BigButton
        label="Book without dishes"
        kind="secondary"
        disabled={!available || inPast}
        onPress={() => {
          if (s.confirmBooking(false)) router.push('/confirmed');
        }}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({ wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, guests: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 } });
