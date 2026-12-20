# Requirements — Pre-order

## Scope
One pre-order per booking, created while booking. No payment.

## Decisions
- Malika: pre-orders at least 2 hours before the booking; otherwise the guest can only book without dishes.
- The kitchen gets each dish and its quantity, not just the total (stored as `OrderItem`s).
- Start cooking time = booking time minus the longest preparation time of the chosen dishes (plov: 60 min).
- "Confirm booking" is disabled while the pre-order is empty.

## Context
Sequence diagram steps 4–5 (loop for each dish, confirm); wireframes 5 and 6; class diagram (`PreOrder` ◆ `Booking`, `OrderItem`).
