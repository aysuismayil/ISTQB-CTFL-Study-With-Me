# Example: Equivalence Partitioning + Boundary Value Analysis

## The Requirement (fictional)
In the Demo Booking App, the **Number of guests** field accepts whole numbers from **1 to 10**.

## Step 1 — Find the Partitions (EP)
| Partition | Values | Valid? |
|---|---|---|
| P1 | 0 or less | ❌ Invalid |
| P2 | 1 to 10 | ✅ Valid |
| P3 | 11 or more | ❌ Invalid |

**EP test values (one per partition):** 0 or -3, 5, 15 → **3 tests** for 100% EP coverage.

## Step 2 — Find the Boundaries (BVA)
Boundaries are the edges of each ordered partition: **0 | 1 … 10 | 11**

**2-value BVA** (each boundary value + its closest neighbor):
→ 0, 1, 10, 11 → **4 tests**

**3-value BVA** (each boundary value + both neighbors):
→ 0, 1, 2, 9, 10, 11 → **6 tests**

## Step 3 — Test Cases
| TC | Input | Expected Result |
|---|---|---|
| TC-01 | 0 | Error: "Please enter 1 to 10 guests" |
| TC-02 | 1 | Booking accepted |
| TC-03 | 10 | Booking accepted |
| TC-04 | 11 | Error: "Please enter 1 to 10 guests" |

## Real-Life Note
In real projects I also check things outside this technique: empty field, letters, decimals like 2.5, and very large numbers. These are separate invalid partitions (or error guessing).
