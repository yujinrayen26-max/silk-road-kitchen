# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template; tab bar Home / Menu / My bookings |
| Data | Mock data in TypeScript files (`src/data/menuData.ts`, tables in `bookingService.ts`) | No server in the MVP; menu items and tables are written by hand and follow the class diagram |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`) | Bookings must stay after the app is closed; simplest storage on the phone |
| State | React context (`src/data/store.tsx`) | Small app, no extra library needed |
| Styling | React Native `StyleSheet`; brand colours terracotta `#b5532f` on cream `#fbf4e6`; body text 18 pt; buttons at least 56 px high | Big and readable for Aziza's parents |
| Images | Placeholder dish photos in `assets/dishes/` shown with `expo-image` | Real photos can replace them later with the same file names |

## Data model
The data model follows the class diagram in `docs/uml/`. Classes live in `src/data/models.ts`:
- `Customer` (name, phone) — makes many `Booking`s
- `Table` (number, seats; `isFree(date, time)`) — has many `Booking`s
- `Booking` (date, time, guests, status, confirmationNumber; `confirm()`, `cancel()`) — reserves one `Table`, has 0..1 `PreOrder`
- `PreOrder` (items; `addItem()`, `total()`, `startCookingAt()`) — cannot exist without its `Booking`
- `OrderItem` (quantity; `subtotal()`) — one `MenuItem` in some quantity
- `MenuItem` (name, category, priceUZS, prepMinutes, description, photo)
- `BookingService` (`src/data/bookingService.ts`) — finds a free table, creates bookings, tells the `Kitchen`; follows the sequence diagram.
- Dates are strings `"YYYY-MM-DD"`, times are strings `"HH:MM"`, prices are whole numbers in UZS.
- Business rules: a table is busy for 2 hours after a booking starts; pre-orders only
  at least 2 hours before the booking; opening hours 11:00–23:00, last booking 21:00.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- Check types with `npx tsc --noEmit`.

## What we are not using
- No backend server or database in the first version
- No state library (Redux, Zustand), no UI kit, no date-picker library
- No login or payment SDK
