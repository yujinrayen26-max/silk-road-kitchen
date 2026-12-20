# Plan — Home screen

1. Clean the project
   1. Delete the Expo template example code (components, hooks, explore screen)
   2. Set web output to `single` in `app.json` so `npm run web` works without a server
2. Tabs
   1. `src/app/_layout.tsx` with Expo Router `Tabs`: Home, Menu, My bookings
   2. Hidden routes (no tab button): dish details, book, preorder, confirmed
3. Theme and shared UI
   1. `src/data/theme.ts` (colours, button height 56, text 18)
   2. `src/data/ui.tsx` (`BigButton`, `Chip`, `Card`, `Screen`)
4. Home screen `src/app/index.tsx`
   1. Name, photo, opening hours, "Book a table" and "View menu"
