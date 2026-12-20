# Plan — Book a table

1. Model classes (`src/data/models.ts`): `Customer`, `Table`, `Booking`, status values, time helpers
2. `BookingService` (`src/data/bookingService.ts`)
   1. 6 tables (2, 2, 4, 4, 6, 8 seats)
   2. `findFreeTable(date, time, guests)`: smallest table that fits and `isFree`
   3. `suggestTime(...)`: next free time the same day
   4. `createBooking(...)`: status confirmed, confirmation number `SRK-xxxx`
   5. Seed data: every Saturday 19:00 the tables for 4+ people are taken
3. State (`src/data/store.tsx`): chosen date, time, guests, free table, suggestion
4. Book screen `src/app/book.tsx`: date chips (14 days), time chips (11:00–21:00 every 30 min), guests − / +, availability box, "Choose dishes", "Book without dishes"
5. Confirmed screen `src/app/confirmed.tsx`
