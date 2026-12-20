# Plan — Pre-order

1. Classes `OrderItem` (`subtotal()`) and `PreOrder` (`addItem()`, `total()`, `startCookingAt()`)
2. `Kitchen.sendPreOrder()` (simulated) in `bookingService.ts`
3. Store: current pre-order, `changeDish`, `confirmBooking(withDishes)`; rule `canPreOrder` = booking at least 2 hours from now
4. Pre-order screen `src/app/preorder.tsx`: chosen dishes with − / +, "+ Add dishes" list, total in UZS, "Confirm booking"
5. Book screen: "Choose dishes" button disabled when the pre-order is too late (with a message)
6. Confirmed screen: dishes, total and "Kitchen starts at HH:MM"
