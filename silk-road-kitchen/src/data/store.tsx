import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { BookingService, dateKey, hoursUntil, PRE_ORDER_HOURS } from './bookingService';
import { Booking, MenuItem, PreOrder } from './models';

const KEY = 'srk-bookings-v1';

interface Store {
  service: BookingService;
  date: string;
  time: string;
  guests: number;
  setDate: (d: string) => void;
  setTime: (t: string) => void;
  setGuests: (n: number) => void;
  freeTableNumber: number | null; // null = no free table
  suggestion: string | null;
  canPreOrder: boolean; // at least 2 hours before the booking
  preOrder: PreOrder;
  changeDish: (item: MenuItem, delta: number) => void;
  confirmBooking: (withDishes: boolean) => Booking | null;
  cancelBooking: (id: string) => void;
  lastBooking: Booking | null;
  bookings: Booking[];
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const service = useRef(new BookingService()).current;
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);

  const [date, setDate] = useState(dateKey(new Date()));
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [preOrder, setPreOrder] = useState(new PreOrder());
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  // Load saved bookings once
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((json) => {
        if (!json) return;
        const fresh = new BookingService(JSON.parse(json));
        service.tables = fresh.tables;
        service.bookings = fresh.bookings;
        service.customer = fresh.customer;
        refresh();
      })
      .catch(() => {});
  }, [service]);

  const save = () => AsyncStorage.setItem(KEY, JSON.stringify(service.toSaved())).catch(() => {});

  const table = service.findFreeTable(date, time, guests);
  const suggestion = table ? null : service.suggestTime(date, time, guests);
  const canPreOrder = hoursUntil(date, time) >= PRE_ORDER_HOURS;

  const value: Store = {
      service, date, time, guests, setDate, setTime, setGuests,
      freeTableNumber: table ? table.number : null,
      suggestion, canPreOrder, preOrder,
      changeDish: (item, delta) => {
        preOrder.addItem(item, delta);
        refresh();
      },
      confirmBooking: (withDishes) => {
        if (!service.findFreeTable(date, time, guests)) return null;
        const b = service.createBooking(date, time, guests, withDishes ? preOrder : null);
        save();
        setLastBooking(b);
        setPreOrder(new PreOrder());
        refresh();
        return b;
      },
      cancelBooking: (id) => {
        service.cancelBooking(id);
        save();
        refresh();
      },
      lastBooking,
      bookings: service.mine(),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
