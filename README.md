# DEMO — Appointment & Reminder Agent (Google Apps Script)

**Portfolio demo** by Abdul Saboor. Sample business, sample data — not a real client system.

## The business problem
Clinics, salons, academies and service businesses lose bookings to no-shows, and staff forget to confirm or remind customers.

## What it does
1. Customer submits a Google Form → booking lands in the **Appointments** sheet as `Booked`.
2. Customer instantly gets a confirmation email; owner gets an alert.
3. Every hour the script checks for appointments within the next 24 hours and emails a reminder once, stamping **Reminder Sent At**.
4. Staff update Status to `Done`, `Cancelled` or `No-show` — the sheet becomes the daily booking register.

## Cost
**$0** — runs in the client's own Google account via Apps Script. Google email quotas apply.

## Setup (client's account, ~10 minutes)
1. Google Form questions: `Your name`, `Phone number`, `Email address`, `Which service do you need?`, `Preferred date and time`.
2. Link form responses to Sheets; open **Extensions → Apps Script** and paste `Code.gs`.
3. Edit `CONFIG` (business name, owner email, reminder hours).
4. Run `setupTriggers` once and approve permissions. Optional: run `addSampleData` to test a reminder.

## Price & delivery
Fixed-price packages from **$60**, delivered in 2–4 days, configured with the client's services, wording and reminder timing, plus a handover guide. Client owns the sheet, script and data; no password sharing.
