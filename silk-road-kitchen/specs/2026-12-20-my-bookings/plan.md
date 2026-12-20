# Plan — My bookings

1. My bookings screen `src/app/bookings.tsx`: card per booking (date, time, guests, table, pre-order total, status chip)
2. Cancel: `Booking.cancel()` via the service; the table is free again
3. Saving: AsyncStorage key `srk-bookings-v1`; `toSaved()` and restore in `BookingService`
4. Empty state: "You have no bookings yet" and a "Book a table" button
