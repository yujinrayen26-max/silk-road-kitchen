# Validation — Pre-order

- [x] `npx tsc --noEmit` passes
- [x] Friday 19:00, 4 guests → "Choose dishes" → add 1 Plov and 2 Achichuk salad → total is 91 000 UZS
- [x] "−" lowers the quantity and removes the dish at 0; the total updates
- [x] "Confirm booking" opens "Booking confirmed" with the 2 dishes, total 91 000 UZS and "Kitchen starts at 18:00"
- [x] Booking for a time less than 2 hours from now: "Choose dishes" is disabled and a message explains why; "Book without dishes" still works
- [x] Buttons are at least 56 px high
