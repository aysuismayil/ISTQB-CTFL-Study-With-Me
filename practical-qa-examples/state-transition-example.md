# Example: State Transition Testing

## The Requirement (fictional)
In the Demo Booking App login:
- The user gets **3 attempts** to enter the right password.
- After **3 wrong attempts** in a row, the account is **locked**.
- A correct password before that logs the user in.

## States
- **S0** — Logged out (0 failed attempts)
- **S1** — 1 failed attempt
- **S2** — 2 failed attempts
- **S3** — Locked
- **S4** — Logged in

## Transitions
| # | From | Event | To |
|---|---|---|---|
| T1 | S0 | Correct password | S4 |
| T2 | S0 | Wrong password | S1 |
| T3 | S1 | Correct password | S4 |
| T4 | S1 | Wrong password | S2 |
| T5 | S2 | Correct password | S4 |
| T6 | S2 | Wrong password | S3 |

## Valid Transitions Coverage
Goal: execute all **6 valid transitions** at least once.

| TC | Steps | Transitions covered | Expected |
|---|---|---|---|
| TC-01 | Correct password | T1 | Logged in |
| TC-02 | Wrong → Correct | T2, T3 | Logged in |
| TC-03 | Wrong → Wrong → Correct | T2, T4, T5 | Logged in |
| TC-04 | Wrong → Wrong → Wrong | T2, T4, T6 | Account locked |

**4 tests cover all 6 valid transitions.**

## Invalid Transition to Try
- In **S3 (Locked)**, enter the correct password → user must **stay locked** (not log in).

## Real-Life Note
Login lockout is a common bug area. For example, the failed-attempt counter might reset after a page refresh. In real testing I'd also check refresh, the back button, and logging in from a second browser.
