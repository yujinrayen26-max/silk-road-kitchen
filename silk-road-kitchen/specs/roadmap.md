# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Classes `Customer`, `Table`, `Booking` and `BookingService` from the class diagram (`src/data/models.ts`, `bookingService.ts`)
- [x] 6 mock tables with different seats; `Table.isFree(date, time)`
- [x] Book screen: choose date, time and number of guests (as in the wireframe)
- [x] `findFreeTable` as in the sequence diagram; show "Table N is free" or "No free table" with a suggested later time
- [x] "Book without dishes" creates a confirmed booking with a confirmation number
- [x] Booking confirmed screen

## Phase 4 — Pre-order
- [x] Classes `PreOrder`, `OrderItem`; `total()` and `startCookingAt()`
- [x] Pre-order screen: add dishes, change quantities with − and +, total in UZS
- [x] Only allow a pre-order at least 2 hours before the booking
- [x] "Confirm booking" creates the booking with the pre-order and sends it to the (simulated) kitchen
- [x] Booking confirmed screen shows the dishes and total

## Phase 5 — My Bookings
- [x] List of bookings with date, time, guests, table, pre-order total and status
- [x] Cancel a booking (status becomes cancelled, the table is free again)
- [x] Save bookings on the phone (AsyncStorage) so they stay after restart

Later (not planned yet): online payment, reviews, loyalty points, kitchen/admin screen, real server.
