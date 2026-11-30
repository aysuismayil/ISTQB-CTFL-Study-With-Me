# Example: Decision Table Testing

## The Requirement (fictional)
In the Demo Booking App:
- **Members** get a 10% discount.
- A valid **coupon** gives a 5% discount.
- If both apply, the customer gets **15%**.
- Otherwise, no discount.

## Conditions and Actions
- **C1:** Is the customer a member? (Y/N)
- **C2:** Does the customer have a valid coupon? (Y/N)
- **Action:** Discount %

## Full Decision Table
2 conditions → 2 × 2 = **4 rules (columns)**

| | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| C1: Member? | Y | Y | N | N |
| C2: Valid coupon? | Y | N | Y | N |
| **Discount** | **15%** | **10%** | **5%** | **0%** |

## Test Cases
To cover the full table, I need **one test per rule = 4 tests**.

| TC | Member | Coupon | Expected Discount |
|---|---|---|---|
| TC-01 | Yes | Valid | 15% |
| TC-02 | Yes | None | 10% |
| TC-03 | No | Valid | 5% |
| TC-04 | No | None | 0% |

## Exam Tip for Myself
The number of rules in a full table = 2^(number of yes/no conditions). With 3 conditions, that's 8 rules. Watch for impossible combinations. Those columns can be removed.
