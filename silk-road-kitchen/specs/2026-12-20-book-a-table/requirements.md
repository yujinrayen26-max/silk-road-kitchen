# Requirements — Book a table

## Scope
Choose a slot and get a confirmed booking without dishes. "Choose dishes" is added in Phase 4.

## Decisions
- A booking keeps a table for 2 hours; two bookings of one table must be at least 2 hours apart.
- Time slots are every 30 minutes from 11:00 to 21:00; past times are disabled.
- Up to 8 guests (largest table).
- One demo customer ("Guest") — no login in the MVP.
- If no table is free, show the next free time as a button ("Try 21:00").

## Context
Sequence diagram steps 1–3 and 5; wireframe 4 and 6; class diagram (`Customer`, `Booking`, `Table`).
