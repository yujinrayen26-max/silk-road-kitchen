// Classes follow the class diagram in docs/uml/class-diagram.png

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type Category = 'Plov' | 'Salads' | 'Mains' | 'Drinks';

// "HH:MM" -> minutes since midnight, and back
export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}
export function toTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export const BOOKING_LENGTH_MIN = 120; // a table is busy for 2 hours

export class MenuItem {
  constructor(
    public id: string,
    public name: string,
    public category: Category,
    public priceUZS: number,
    public prepMinutes: number,
    public description: string,
    public photo: number, // require('...png')
  ) {}
}

export class OrderItem {
  constructor(public menuItem: MenuItem, public quantity: number) {}
  subtotal(): number {
    return this.quantity * this.menuItem.priceUZS;
  }
}

export class PreOrder {
  items: OrderItem[] = [];
  sentToKitchen = false;

  addItem(menuItem: MenuItem, quantity: number): void {
    const found = this.items.find((i) => i.menuItem.id === menuItem.id);
    if (found) found.quantity += quantity;
    else if (quantity > 0) this.items.push(new OrderItem(menuItem, quantity));
    this.items = this.items.filter((i) => i.quantity > 0);
  }
  quantityOf(menuItem: MenuItem): number {
    return this.items.find((i) => i.menuItem.id === menuItem.id)?.quantity ?? 0;
  }
  total(): number {
    return this.items.reduce((sum, i) => sum + i.subtotal(), 0);
  }
  // The kitchen starts when the slowest dish needs to start.
  startCookingAt(bookingTime: string): string {
    const longest = Math.max(0, ...this.items.map((i) => i.menuItem.prepMinutes));
    return toTime(Math.max(0, toMinutes(bookingTime) - longest));
  }
}

export class Customer {
  bookings: Booking[] = [];
  constructor(public name: string, public phone: string) {}
}

export class Table {
  bookings: Booking[] = [];
  constructor(public number: number, public seats: number) {}

  isFree(date: string, time: string): boolean {
    const start = toMinutes(time);
    return !this.bookings.some(
      (b) =>
        b.status !== 'cancelled' &&
        b.date === date &&
        Math.abs(toMinutes(b.time) - start) < BOOKING_LENGTH_MIN,
    );
  }
}

export class Booking {
  preOrder: PreOrder | null = null;
  status: BookingStatus = 'requested';
  constructor(
    public id: string,
    public customer: Customer,
    public table: Table,
    public date: string, // "YYYY-MM-DD"
    public time: string, // "HH:MM"
    public guests: number,
    public confirmationNumber: string,
  ) {}
  confirm(): void {
    this.status = 'confirmed';
  }
  cancel(): void {
    this.status = 'cancelled';
  }
}
