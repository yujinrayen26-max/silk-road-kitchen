import { MENU } from './menuData';
import { Booking, Customer, PreOrder, Table, toMinutes, toTime, BOOKING_LENGTH_MIN } from './models';

export const OPEN_FROM = '11:00';
export const LAST_BOOKING = '21:00';
export const PRE_ORDER_HOURS = 2; // Malika: pre-orders at least 2 hours before

// Format a Date as "YYYY-MM-DD" in local time
export function dateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}
export function formatDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
export function formatUZS(n: number): string {
  return n.toLocaleString('en-US').replace(/,/g, ' ') + ' UZS';
}
export function bookingDate(date: string, time: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  const min = toMinutes(time);
  return new Date(y, m - 1, d, Math.floor(min / 60), min % 60);
}
// Hours until the booking starts (negative = in the past)
export function hoursUntil(date: string, time: string, now = new Date()): number {
  return (bookingDate(date, time).getTime() - now.getTime()) / 3600000;
}

export class Kitchen {
  sendPreOrder(preOrder: PreOrder, bookingTime: string): void {
    preOrder.sentToKitchen = true;
    // In the first version the kitchen is simulated.
    console.log('Kitchen: start cooking at', preOrder.startCookingAt(bookingTime));
  }
}

export interface SavedBooking {
  id: string;
  tableNumber: number;
  date: string;
  time: string;
  guests: number;
  status: 'requested' | 'confirmed' | 'cancelled';
  confirmationNumber: string;
  items: { menuId: string; quantity: number }[] | null;
}

export class BookingService {
  tables = [new Table(1, 2), new Table(2, 2), new Table(3, 4), new Table(4, 4), new Table(5, 6), new Table(6, 8)];
  bookings: Booking[] = [];
  customer = new Customer('Guest', '+998 90 000 00 00'); // no login in the MVP
  kitchen = new Kitchen();
  private counter = 1040;

  constructor(saved: SavedBooking[] = []) {
    this.addSeedBookings();
    saved.forEach((s) => this.restore(s));
    this.counter = Math.max(this.counter, ...saved.map((s) => Number(s.confirmationNumber.slice(4))));
  }

  // Demo data: every Saturday 19:00 the tables for 4+ people are taken,
  // so you can see the "no free table" path.
  private addSeedBookings() {
    const day = new Date();
    for (let i = 0; i < 60; i++) {
      if (day.getDay() === 6) {
        for (const n of [3, 4, 5, 6]) {
          const t = this.tables.find((x) => x.number === n)!;
          const b = new Booking(`seed-${dateKey(day)}-${n}`, new Customer('Other guest', ''), t, dateKey(day), '19:00', 4, 'SRK-0000');
          b.confirm();
          t.bookings.push(b);
        }
      }
      day.setDate(day.getDate() + 1);
    }
  }

  // Step 2-3 of the sequence diagram: ask the tables, pick the smallest that fits.
  findFreeTable(date: string, time: string, guests: number): Table | null {
    const fitting = this.tables.filter((t) => t.seats >= guests).sort((a, b) => a.seats - b.seats);
    return fitting.find((t) => t.isFree(date, time)) ?? null;
  }

  // Next time later the same day with a free table (for "Try 21:00")
  suggestTime(date: string, time: string, guests: number): string | null {
    for (let m = toMinutes(time) + 30; m <= toMinutes(LAST_BOOKING); m += 30) {
      if (this.findFreeTable(date, toTime(m), guests)) return toTime(m);
    }
    return null;
  }

  // Step 5: create booking and pre-order, notify kitchen, return the confirmation number.
  createBooking(date: string, time: string, guests: number, preOrder: PreOrder | null): Booking {
    const table = this.findFreeTable(date, time, guests);
    if (!table) throw new Error('No free table');
    this.counter += 1;
    const b = new Booking(`b-${this.counter}`, this.customer, table, date, time, guests, `SRK-${this.counter}`);
    if (preOrder && preOrder.items.length > 0) {
      b.preOrder = preOrder;
      this.kitchen.sendPreOrder(preOrder, time);
    }
    b.confirm();
    table.bookings.push(b);
    this.customer.bookings.push(b);
    this.bookings.push(b);
    return b;
  }

  cancelBooking(id: string) {
    this.bookings.find((b) => b.id === id)?.cancel();
  }

  mine(): Booking[] {
    return [...this.bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }

  toSaved(): SavedBooking[] {
    return this.bookings.map((b) => ({
      id: b.id, tableNumber: b.table.number, date: b.date, time: b.time, guests: b.guests,
      status: b.status, confirmationNumber: b.confirmationNumber,
      items: b.preOrder ? b.preOrder.items.map((i) => ({ menuId: i.menuItem.id, quantity: i.quantity })) : null,
    }));
  }

  private restore(s: SavedBooking) {
    const table = this.tables.find((t) => t.number === s.tableNumber)!;
    const b = new Booking(s.id, this.customer, table, s.date, s.time, s.guests, s.confirmationNumber);
    b.status = s.status;
    if (s.items) {
      const po = new PreOrder();
      s.items.forEach((i) => {
        const m = MENU.find((x) => x.id === i.menuId);
        if (m) po.addItem(m, i.quantity);
      });
      po.sentToKitchen = true;
      b.preOrder = po;
    }
    table.bookings.push(b);
    this.customer.bookings.push(b);
    this.bookings.push(b);
  }
}

export { BOOKING_LENGTH_MIN };
