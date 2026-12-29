# Coach review: Chapter 04

Made by `node tools/build-review-pack.js`. Not independently validated yet.

### CH04-Q001 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** A shop accepts a quantity from 1 to 99. Only whole numbers are possible. The table shows the tests so far. What is the 2-value boundary value coverage?

*Tests for the quantity field*

| Test | Quantity | Expected result |
|---|---|---|
| T1 | 0 | Error |
| T2 | 1 | Accepted |
| T3 | 50 | Accepted |
| T4 | 99 | Accepted |

| | Option | Explanation |
|---|---|---|
| A | 25% | Wrong. The tests use more than one boundary value. |
| B | 50% | Wrong. Count 0, 1 and 99. The value 50 is not a boundary. |
| ✅ C | 75% | Correct. The tests use 0, 1 and 99. Only 100 is missing. |
| D | 100% | Wrong. The value 100 is not tested yet. |

**Main explanation:** The coverage items are 0, 1, 99 and 100. The tests use three of these four values. Calculation: 3 ÷ 4 × 100 = 75

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q002 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published; K3 question with numbers and no "calculation" field: check the numbers by hand

**Question:** A form accepts an age from 18 to 65. Only whole numbers are possible. A tester already used the ages 17, 18, 65 and 66. Which ages are still missing for full 3-value boundary value coverage?

| | Option | Explanation |
|---|---|---|
| ✅ A | 16, 19, 64 and 67 | Correct. Each boundary value also needs both of its neighbors. |
| B | Only 16 and 67 | Wrong. The neighbors inside the range, 19 and 64, are missing too. |
| C | Only 19 and 64 | Wrong. 17 and 66 are boundary values too, so their neighbors 16 and 67 are needed. |
| D | 15, 20, 63 and 68 | Wrong. These values are not next to a boundary value. |

**Main explanation:** The boundary values are 17, 18, 65 and 66. With their neighbors, the full list is 16, 17, 18, 19, 64, 65, 66 and 67.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q003 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A shop uses the rules in the table. A customer who is not a member places an order for $80. What should happen?

*Decision table: delivery and discount (T = true, F = false, X = the action happens)*

|  | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Member | T | T | F | F |
| Order of $50 or more | T | F | T | F |
| Free delivery | X |  | X |  |
| 5% discount | X | X |  |  |

| | Option | Explanation |
|---|---|---|
| A | Free delivery and a 5% discount | Wrong. This is rule R1, for members. |
| B | A 5% discount, but no free delivery | Wrong. This is rule R2, for a member with a small order. |
| C | No discount and no free delivery | Wrong. This is rule R4, for an order under $50. |
| ✅ D | Free delivery, but no discount | Correct. This is rule R3: not a member, order of $50 or more. |

**Main explanation:** Find the column where Member is F and Order of $50 or more is T. That is R3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q004 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** The decision table has eight rules. A person without an account cannot be logged in, so two rules are not possible (N/A). The tests cover R1, R2 and R7. What is the decision table coverage?

*Decision table: checkout (T = true, F = false, X = the action happens, N/A = not possible)*

|  | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| Has an account | T | T | T | T | F | F | F | F |
| Is logged in | T | T | F | F | T | T | F | F |
| Cart has items | T | F | T | F | T | F | T | F |
| Checkout is open | X |  |  |  | N/A | N/A |  |  |
| Login page is shown |  |  | X | X | N/A | N/A | X | X |

| | Option | Explanation |
|---|---|---|
| A | 37.5% | Wrong. This counts all eight rules, also the two that are not possible. |
| ✅ B | 50% | Correct. Three of the six possible rules are tested. |
| C | 60% | Wrong. There are six possible rules, not five. |
| D | 75% | Wrong. The tests cover three rules, not six of eight. |

**Main explanation:** Coverage counts only the rules that are possible. Eight rules minus two gives six. Three of them are tested. Calculation: 3 ÷ (8 - 2) × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q005 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41  
**Why review:** New draft, not published; K3 question with numbers and no "calculation" field: check the numbers by hand

**Question:** Every test case starts in the state New and ends in Shipped or Cancelled. What is the smallest number of test cases for full valid transitions coverage?

*State transition diagram of an order. Start: New*

| From | Event | To |
|---|---|---|
| New | pay | Paid |
| Paid | ship | Shipped |
| New | cancel | Cancelled |
| Paid | cancel | Cancelled |

| | Option | Explanation |
|---|---|---|
| A | 2 | Wrong. Two test cases leave one valid transition out. |
| ✅ B | 3 | Correct. For example: pay and ship, then pay and cancel, then cancel. |
| C | 4 | Wrong. There are four transitions, but one test case can cover two of them. |
| D | 8 | Wrong. This is the number of invalid transitions. |

**Main explanation:** There are three ways to an end state: pay then ship, pay then cancel, and cancel at once. Each one has a transition that the others do not have.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q006 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41  
**Why review:** New draft, not published

**Question:** The order can receive three events: pay, ship and cancel. How many invalid transitions must the tests try for full all transitions coverage?

*State transition diagram of an online order. Start: New*

| From | Event | To |
|---|---|---|
| New | pay | Paid |
| Paid | ship | Shipped |
| New | cancel | Cancelled |
| Paid | cancel | Cancelled |

| | Option | Explanation |
|---|---|---|
| A | 4 | Wrong. This is the number of valid transitions. |
| B | 6 | Wrong. Count every state with every event, also for Shipped and Cancelled. |
| ✅ C | 8 | Correct. The state table has 12 cells, and four of them are valid. |
| D | 12 | Wrong. This is the number of all cells, with the valid ones. |

**Main explanation:** Four states and three events give 12 cells in the state table. Four cells are valid transitions, so eight are invalid. Calculation: 4 × 3 - 4 = 8

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
