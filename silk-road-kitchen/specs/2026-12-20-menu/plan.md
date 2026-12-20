# Plan — Menu

1. Data
   1. `MenuItem` class in `src/data/models.ts`
   2. `src/data/menuData.ts`: 9 dishes in 4 categories (Plov, Salads, Mains, Drinks) with price, preparation time, description, photo
   3. Placeholder photos in `assets/dishes/`
2. Menu screen `src/app/menu.tsx`
   1. Category chips; list of dishes (photo, name, price in UZS)
   2. Tap a dish opens Dish details
3. Dish details `src/app/dish/[id].tsx`
   1. Photo, name, description, price, "Ready in N min", "Book a table" button, back button
