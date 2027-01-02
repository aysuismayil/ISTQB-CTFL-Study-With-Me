# Coach review: Chapter 04 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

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

**Main explanation:** The coverage items are 0, 1, 99 and 100. The tests use three of these four values.

**Step by step:**

1. Boundary values: 0 is the last invalid value, 1 and 99 are the limits of the valid range, 100 is the first invalid value.
2. The coverage items are 0, 1, 99 and 100.
3. The tests use 0, 1 and 99. The value 50 is not a boundary.
4. 3 of 4 items are covered: 75%.

Calculation: 3 ÷ 4 × 100 = 75

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q002 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** A form accepts an age from 18 to 65. Only whole numbers are possible. A tester already used the ages 17, 18, 65 and 66. Which ages are still missing for full 3-value boundary value coverage?

| | Option | Explanation |
|---|---|---|
| ✅ A | 16, 19, 64 and 67 | Correct. Each boundary value also needs both of its neighbors. |
| B | Only 16 and 67 | Wrong. The neighbors inside the range, 19 and 64, are missing too. |
| C | Only 19 and 64 | Wrong. 17 and 66 are boundary values too, so their neighbors 16 and 67 are needed. |
| D | 15, 20, 63 and 68 | Wrong. These values are not next to a boundary value. |

**Main explanation:** The boundary values are 17, 18, 65 and 66. With their neighbors, the full list is 16, 17, 18, 19, 64, 65, 66 and 67.

**Step by step:**

1. Boundary values: 17, 18, 65 and 66.
2. Add both neighbors of each one: 16–18, 17–19, 64–66, 65–67.
3. Without repeats: 16, 17, 18, 19, 64, 65, 66, 67.
4. Remove the tested ages. 16, 19, 64 and 67 are left.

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

**Step by step:**

1. Member is F, so look at R3 and R4.
2. $80 is $50 or more, so the rule is R3.
3. R3 has an X at "Free delivery" and no X at "5% discount".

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

**Main explanation:** Coverage counts only the rules that are possible. Eight rules minus two gives six. Three of them are tested.

**Step by step:**

1. The table has 8 rules.
2. R5 and R6 are not possible: 8 − 2 = 6.
3. The tests cover R1, R2 and R7: 3 rules.
4. 3 of 6 is 50%.

Calculation: 3 ÷ (8 - 2) × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q005 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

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

**Step by step:**

1. Find the ways to an end state: pay → ship, pay → cancel, cancel.
2. Each way has one transition that the other two do not have.
3. So no way can be left out: 3 test cases.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q006 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** A subscription knows four events: pay, pause, resume and cancel. The tests can attempt all four events in every state, also in the final state Ended. If a state has no arrow for an event, this is an invalid transition. How many invalid transitions must the tests attempt for 100% all transitions coverage?

*State transition diagram of a subscription. Start: Trial*

| From | Event | To |
|---|---|---|
| Trial | pay | Active |
| Active | pause | Paused |
| Paused | resume | Active |
| Trial | cancel | Ended |
| Active | cancel | Ended |
| Paused | cancel | Ended |

| | Option | Explanation |
|---|---|---|
| A | 6 | Wrong. This is the number of valid transitions. |
| B | 8 | Wrong. Count each state with each event. In the state Ended, all four events are invalid, and the tests attempt them too. |
| ✅ C | 10 | Correct. The state table has 16 cells, and six of them are valid. |
| D | 16 | Wrong. This is the number of all cells, with the valid ones. |

**Main explanation:** All transitions coverage needs each valid transition and an attempt of each invalid one. Invalid transitions are the empty cells of the state table.

**Step by step:**

1. All four events can be attempted in all four states: 4 × 4 = 16 cells in the state table.
2. The diagram has 6 valid transitions.
3. 16 − 6 = 10 invalid transitions: Trial 2, Active 2, Paused 2 and Ended 4.

Calculation: 4 × 4 - 6 = 10

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q007 · priority A

**FL-4.1.1 (K2)** Distinguish black-box test techniques, white-box test techniques and experience-based test techniques  
**Syllabus v4.0.1:** section 4.1.1, page 39  
**Why review:** New draft, not published

**Question:** Three testers prepare tests for a flight search. Ana uses the rules in the user story. Ben looks at which code branches have not run yet. Cleo uses what she knows about defects in similar apps. Which types of techniques do they use?

| | Option | Explanation |
|---|---|---|
| A | Ana: white-box, Ben: black-box, Cleo: experience-based | Wrong. Ana uses the specification, and Ben uses the code. |
| ✅ B | Ana: black-box, Ben: white-box, Cleo: experience-based | Correct. The sources are the specification, the code and the tester's knowledge. |
| C | Ana: experience-based, Ben: white-box, Cleo: black-box | Wrong. Ana uses a written rule, and Cleo uses her experience. |
| D | Ana: black-box, Ben: experience-based, Cleo: white-box | Wrong. Ben looks at the code, and Cleo does not. |

**Main explanation:** Ask where the tests come from: the specified behavior (black-box), the internal structure (white-box) or the knowledge of the tester (experience-based).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q008 · priority A

**FL-4.1.1 (K2)** Distinguish black-box test techniques, white-box test techniques and experience-based test techniques  
**Syllabus v4.0.1:** section 4.1.1, page 39  
**Why review:** New draft, not published

**Question:** Developers rewrite the code of a price module. The required behavior stays the same. Which existing tests are MOST likely to stay useful without changes?

| | Option | Explanation |
|---|---|---|
| A | White-box tests, because they check the implementation | Wrong. These tests depend on the code, and the code changes. |
| B | White-box tests, because they measure the coverage | Wrong. The coverage of the old code says little about the new code. |
| ✅ C | Black-box tests, because the behavior is the same | Correct. They are based on the specified behavior, not on the code. |
| D | Experience-based tests, because they need no expected result | Wrong. These tests need expected behavior too, and this is not the reason. |

**Main explanation:** Black-box tests are independent of how the software is implemented. They stay useful when the code changes and the behavior does not.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q009 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A delivery service uses the weight rules in the table. The tests so far use 3, 5, 12 and 40 kg. Which TWO values complete the equivalence partitioning coverage of all partitions? Select TWO options.

*Weight rules (whole kilograms)*

| Weight | Result |
|---|---|
| 0 or less | Not accepted |
| 1 to 5 | $8 |
| 6 to 15 | $12 |
| 16 to 30 | $20 |
| More than 30 | Not accepted |

| | Option | Explanation |
|---|---|---|
| ✅ A | 0 kg | Correct. It covers the invalid partition "0 or less". |
| B | 1 kg | Wrong. The partition 1 to 5 is already covered by 3 and 5. |
| C | 6 kg | Wrong. The partition 6 to 15 is already covered by 12. |
| ✅ D | 20 kg | Correct. It covers the partition 16 to 30. |
| E | 31 kg | Wrong. The partition "more than 30" is already covered by 40. |

**Main explanation:** Each partition, valid or invalid, needs at least one value. A second value from the same partition does not add coverage.

**Step by step:**

1. The table has 5 partitions.
2. 3 and 5 are in the same partition: 1 to 5.
3. 12 covers 6 to 15, and 40 covers "more than 30".
4. Still open: "0 or less" and "16 to 30".

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q010 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A booking form has three fields. Each value in the table is its own partition, and all combinations are possible. What is the smallest number of test cases for full Each Choice coverage?

*Fields and partitions*

| Field | Partitions |
|---|---|
| Room | Standard, Suite |
| Payment | Card, Gift card, Invoice |
| Guest | New, Member |

| | Option | Explanation |
|---|---|---|
| A | 2 | Wrong. Two test cases can use only two of the three payment types. |
| ✅ B | 3 | Correct. Three test cases are enough to use each value at least once. |
| C | 7 | Wrong. This is the number of all partitions. One test case covers one partition from each field. |
| D | 12 | Wrong. This is the number of all combinations. Each Choice does not need them. |

**Main explanation:** Each Choice coverage needs each partition of each field at least once. It does not need combinations, so the field with the most partitions decides.

**Step by step:**

1. Room has 2 partitions, Payment has 3, Guest has 2.
2. One test case uses one partition from each field.
3. Payment needs 3 test cases. The other fields fit into them.
4. Example: Standard/Card/New, Suite/Gift card/Member, Suite/Invoice/New.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q011 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A museum sells tickets by age. The age is always a whole number. There are four valid partitions, one for each ticket type in the table, and two invalid partitions: ages less than 0, and ages more than 120. The tests use the ages 5, 9, 15, 17, 30 and 64. What is the equivalence partitioning coverage of all six partitions?

*Ticket types*

| Age | Ticket |
|---|---|
| 0 to 12 | Child |
| 13 to 17 | Youth |
| 18 to 64 | Adult |
| 65 to 120 | Senior |

| | Option | Explanation |
|---|---|---|
| ✅ A | 50% | Correct. The tests cover 3 of the 6 partitions. |
| B | 67% | Wrong. 64 is still an adult, so the senior partition is not covered. |
| C | 75% | Wrong. This is 3 of the 4 valid partitions. The two invalid ones count too. |
| D | 100% | Wrong. Six tests do not cover six partitions. Some are in the same partition. |

**Main explanation:** Count the partitions, not the tests. Two values from one partition cover it only once.

**Step by step:**

1. All partitions: child, youth, adult, senior, less than 0, and more than 120. That is 6.
2. 5 and 9 are child, 15 and 17 are youth, 30 and 64 are adult.
3. Senior and the two invalid partitions have no test.
4. 3 of 6 partitions are covered: 50%.

Calculation: 3 ÷ 6 × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q012 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A password must have 8 to 20 characters and at least one digit. The table shows the tests so far. Which extra test completes Each Choice coverage of all valid and invalid partitions?

*Tests so far*

| Test | Length | Has a digit |
|---|---|---|
| T1 | 10 | Yes |
| T2 | 5 | Yes |
| T3 | 25 | Yes |

| | Option | Explanation |
|---|---|---|
| A | 8 characters, with a digit | Wrong. Both partitions are already covered by T1. |
| B | 7 characters, with a digit | Wrong. "Too short" is already covered by T2. |
| C | 21 characters, with a digit | Wrong. "Too long" is already covered by T3. |
| ✅ D | 12 characters, without a digit | Correct. "No digit" is the only partition that is still open. |

**Main explanation:** There are two sets of partitions: the length (too short, valid, too long) and the digit (yes, no). Each Choice needs each of these five partitions once.

**Step by step:**

1. Length: less than 8, 8 to 20, more than 20. All three are covered.
2. Digit: yes, no. Only "yes" is covered.
3. The extra test needs a password without a digit.
4. A valid length is a good choice. Then only one thing is wrong, and the cause of an error is clear.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q013 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** An admin can enter a discount from 10 to 50 percent, in whole numbers. A tester has tried 9, 10, 11 and 50. How much 3-value BVA coverage does she have?

| | Option | Explanation |
|---|---|---|
| A | 33% | Wrong. This counts 12 items. Values that belong to two boundaries are counted once. |
| ✅ B | 50% | Correct. The tests cover 4 of the 8 coverage items. |
| C | 75% | Wrong. This is the 2-value coverage: 9, 10 and 50 of 9, 10, 50 and 51. |
| D | 100% | Wrong. Values such as 8, 49, 51 and 52 are still missing. |

**Main explanation:** In 3-value BVA, the items are each boundary value and both of its neighbors.

**Step by step:**

1. Boundary values: 9, 10, 50 and 51.
2. With both neighbors: 8, 9, 10, 11, 49, 50, 51, 52. That is 8 items.
3. The tests use 9, 10, 11 and 50. All four are in the list.
4. 4 of 8 is 50%.

Calculation: 4 ÷ 8 × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q014 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** A heater must be on when the temperature is below 18 °C. By mistake, the developer wrote "on if temperature = 17". Only whole degrees are possible. Which test value shows this defect?

| | Option | Explanation |
|---|---|---|
| ✅ A | 16 °C | Correct. The heater must be on, but the code leaves it off. |
| B | 17 °C | Wrong. The heater is on, as it should be. The defect stays hidden. |
| C | 18 °C | Wrong. The heater is off, as it should be. The defect stays hidden. |
| D | 19 °C | Wrong. The heater is off, as it should be. The defect stays hidden. |

**Main explanation:** 2-value BVA uses 17 and 18 here, and both tests pass. 3-value BVA also uses 16, so it finds this defect.

**Step by step:**

1. Write the correct result for each value: 16 on, 17 on, 18 off, 19 off.
2. Write the result of the wrong code: 16 off, 17 on, 18 off, 19 off.
3. Only 16 gives a different result.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q015 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** A sensor can send only whole numbers from 0 to 200. The app shows no warning for 0–50, a yellow warning for 51–80 and a red warning for 81–200. Which set of values gives full 2-value boundary value coverage?

| | Option | Explanation |
|---|---|---|
| A | 25, 65, 140 | Wrong. These values are in the middle of the partitions. This is equivalence partitioning. |
| B | 50, 51, 80, 81 | Wrong. 0 and 200 are boundary values of their partitions too. |
| C | 0, 51, 81, 200 | Wrong. The last values of the first two partitions, 50 and 80, are missing. |
| ✅ D | 0, 50, 51, 80, 81, 200 | Correct. These are the first and last values of all three partitions. |

**Main explanation:** The boundary values of a partition are its smallest and its largest value. The neighbor in the next partition is in this list too.

**Step by step:**

1. Write the limits of each partition: 0 and 50, 51 and 80, 81 and 200.
2. The neighbor of 50 is 51, and the neighbor of 80 is 81. Both are already in the list.
3. 0 and 200 have no neighbor in another partition, because the sensor cannot send other values.
4. Full set: 0, 50, 51, 80, 81, 200.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q016 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A library uses the decision table for returned books. Which action does the table give for a member whose book is late AND lost?

*Decision table: returned books (T = true, F = false, – = not relevant, X = the action happens)*

|  | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Book is lost | T | F | F | F |
| Book is late | – | T | T | F |
| Person is a member | – | T | F | – |
| Pay the full price | X |  |  |  |
| Pay a $1 late fee |  | X |  |  |
| Pay a $3 late fee |  |  | X |  |

| | Option | Explanation |
|---|---|---|
| A | A $1 late fee | Wrong. This is R2, but R2 is only for books that are not lost. |
| B | The full price and a $1 late fee | Wrong. R1 has only one X. Rules are not added together. |
| ✅ C | The full price of the book | Correct. R1 is for each lost book. The dash means that the value does not matter. |
| D | No action, because no rule fits | Wrong. R1 fits. A dash is not the same as F. |

**Main explanation:** A dash (–) means that the condition is not relevant for the result. R1 covers a lost book, late or not, for members and for other people.

**Step by step:**

1. The book is lost: only R1 has T in the first row.
2. "Late" and "member" have a dash in R1, so they do not change the result.
3. R1 has an X at "Pay the full price".

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q017 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A shop plans the rules in the table for a free gift. For which customer do two rules give different results?

*Planned rules (T = true, F = false, – = not relevant, X = the action happens)*

|  | R1 | R2 | R3 |
|---|---|---|---|
| Premium customer | T | – | F |
| Cart over $100 | – | T | F |
| Free gift | X |  |  |
| No gift |  | X | X |

| | Option | Explanation |
|---|---|---|
| A | Premium customer, cart of $40 | Wrong. Only R1 fits: the customer gets a gift. |
| B | Regular customer, cart of $150 | Wrong. Only R2 fits: no gift. |
| C | Regular customer, cart of $40 | Wrong. Only R3 fits: no gift. |
| ✅ D | Premium customer, cart of $150 | Correct. R1 gives a gift, and R2 gives no gift. |

**Main explanation:** Decision tables help to find conflicts in the rules before coding. Here two rules fit the same customer.

**Step by step:**

1. Check each customer against all three rules.
2. Premium and $150: R1 fits (premium), and R2 fits too (over $100).
3. R1 says "free gift", R2 says "no gift". The rules contradict each other.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q018 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A decision table has four conditions. Each one is true or false. The full table has one rule for each combination, and 6 of these combinations are not possible. Tests already cover 4 possible rules, and each test covers one rule. How many more test cases are needed for 100% coverage?

| | Option | Explanation |
|---|---|---|
| ✅ A | 6 | Correct. Ten rules are possible, and four of them are already covered. |
| B | 10 | Wrong. This is the number of possible rules. Four of them are already covered. |
| C | 12 | Wrong. This forgets that 6 combinations are not possible. |
| D | 16 | Wrong. This is the number of all combinations. |

**Main explanation:** Coverage needs each possible rule at least once. Combinations that are not possible do not count.

**Step by step:**

1. Four conditions with two values: 2 × 2 × 2 × 2 = 16 rules.
2. 6 are not possible: 16 − 6 = 10.
3. 4 are already tested: 10 − 4 = 6.

Calculation: 2 × 2 × 2 × 2 - 6 - 4 = 6

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q019 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** One test case starts in the state Logged out and uses these events: valid PIN, log out, wrong PIN. What is the valid transitions coverage?

*State transition diagram of a login with a PIN. Start: Logged out*

| From | Event | To |
|---|---|---|
| Logged out | valid PIN | Logged in |
| Logged in | log out | Logged out |
| Logged out | wrong PIN | Retry |
| Retry | valid PIN | Logged in |
| Retry | wrong PIN | Locked |
| Locked | reset | Logged out |

| | Option | Explanation |
|---|---|---|
| A | 19% | Wrong. This uses all 16 cells of the state table. Valid transitions coverage counts only the valid ones. |
| ✅ B | 50% | Correct. The test covers 3 of the 6 valid transitions. |
| C | 75% | Wrong. This is the all states coverage: 3 of 4 states. |
| D | 100% | Wrong. For example, the transition from Locked with reset is not covered. |

**Main explanation:** For this criterion, the coverage items are the single valid transitions in the diagram.

**Step by step:**

1. Count the arrows between the states: 6 valid transitions.
2. Follow the test: Logged out → Logged in → Logged out → Retry.
3. These are 3 different transitions.
4. 3 of 6 is 50%.

Calculation: 3 ÷ 6 × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q020 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** Each test case starts in the state Draft. Which single test case reaches 100% all states coverage?

*State transition diagram of a document. Start: Draft*

| From | Event | To |
|---|---|---|
| Draft | send | In review |
| In review | reject | Draft |
| In review | approve | Approved |
| Approved | edit | Draft |
| Approved | archive | Archived |

| | Option | Explanation |
|---|---|---|
| ✅ A | send, approve, archive | Correct. It visits Draft, In review, Approved and Archived. |
| B | send, reject, send, approve | Wrong. It never reaches Archived. |
| C | send, approve, edit, send | Wrong. It never reaches Archived. |
| D | send, reject, send, reject | Wrong. It never reaches Approved and Archived. |

**Main explanation:** All states coverage needs each state at least once. It does not need each transition. Here "reject" and "edit" are not used.

**Step by step:**

1. Write down the state after each event.
2. send: In review. approve: Approved. archive: Archived.
3. With the start state Draft, all four states are visited.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q021 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** The table shows a music player. An empty cell is an invalid transition, and the state then stays the same. Each test starts in Stopped. Which test checks exactly ONE invalid transition?

*State table of a music player*

| State | play | pause | stop |
|---|---|---|---|
| Stopped | Playing |  |  |
| Playing |  | Paused | Stopped |
| Paused | Playing |  | Stopped |

| | Option | Explanation |
|---|---|---|
| A | play, pause, play, stop | Wrong. All four transitions are valid. |
| B | pause, play, play | Wrong. It has two invalid transitions: pause in Stopped, and play in Playing. |
| C | play, stop, play, pause | Wrong. All four transitions are valid. |
| ✅ D | play, pause, pause | Correct. Only the second pause, in the state Paused, is invalid. |

**Main explanation:** Test only one invalid transition in one test case. With more than one, a first defect can hide the next one (defect masking).

**Step by step:**

1. Follow each event in the table.
2. play: Stopped → Playing (valid). pause: Playing → Paused (valid).
3. pause in Paused: the cell is empty, so this is invalid.
4. Total: one invalid transition.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q022 · priority A

**FL-4.3.1 (K2)** Explain statement testing  
**Syllabus v4.0.1:** section 4.3.1, page 42  
**Why review:** New draft, not published

**Question:** The only test uses the quantity 12. What does this test reach?

*Code of a price function*

| Line | Code |
|---|---|
| 1 | read quantity |
| 2 | total = quantity * 5 |
| 3 | if quantity > 10 then |
| 4 |     total = total - 3 |
| 5 | print total |

| | Option | Explanation |
|---|---|---|
| ✅ A | 100% statement coverage, but the false result of line 3 is not tested | Correct. All five lines run, but a quantity of 10 or less is not tested. |
| B | 100% statement coverage, and both results of line 3 are tested | Wrong. With 12, the condition is true. The false result is not tested. |
| C | 80% statement coverage, because one result of line 3 is not tested | Wrong. Statement coverage counts lines that run, not results of decisions. |
| D | 50% statement coverage, because one of two results is tested | Wrong. This mixes statement coverage with branch coverage. |

**Main explanation:** Statement coverage is the number of executed statements divided by all executable statements. It can be 100% although a decision was tested in only one way.

**Step by step:**

1. Line 3: 12 is more than 10, so line 4 runs.
2. Lines 1, 2, 3, 4 and 5 run: 5 of 5 statements.
3. The way from line 3 directly to line 5 was not used.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q023 · priority A

**FL-4.3.1 (K2)** Explain statement testing  
**Syllabus v4.0.1:** section 4.3.1, page 42  
**Why review:** New draft, not published

**Question:** The tests of a component reach 100% statement coverage, and all of them pass. Which conclusion is correct?

| | Option | Explanation |
|---|---|---|
| A | Each decision was tested with true and with false | Wrong. This needs branch coverage. |
| ✅ B | Each executable statement ran at least once | Correct. This is exactly what 100% statement coverage means. |
| C | Each requirement of the component is implemented | Wrong. The tests look at the code that exists. Missing code is not visible. |
| D | Each statement gives the right result for all data | Wrong. A statement can fail with other data, for example a division by zero. |

**Main explanation:** 100% statement coverage shows that each executable statement ran at least once. It does not show that the code is free of defects.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q024 · priority A

**FL-4.3.2 (K2)** Explain branch testing  
**Syllabus v4.0.1:** section 4.3.2, page 43  
**Why review:** New draft, not published

**Question:** The two conditions in the code do not depend on each other. What is the smallest number of test cases for 100% branch coverage?

*Code of a checkout function*

| Line | Code |
|---|---|
| 1 | if customer is a member then |
| 2 |     add 5 points |
| 3 | if cart is over $100 then |
| 4 |     add a free gift |
| 5 | print the receipt |

| | Option | Explanation |
|---|---|---|
| A | 1 | Wrong. One test with both conditions true gives 100% statement coverage, but no false branch. |
| ✅ B | 2 | Correct. One test makes both conditions true, and one test makes both false. |
| C | 3 | Wrong. Two tests are already enough. |
| D | 4 | Wrong. Four tests cover all combinations. Branch coverage does not need them. |

**Main explanation:** Branch coverage needs each branch at least once. One test case can cover a branch of both decisions.

**Step by step:**

1. Each decision has two branches: true and false.
2. Test 1: member, cart of $120. Both true branches are covered.
3. Test 2: not a member, cart of $20. Both false branches are covered.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q025 · priority A

**FL-4.3.2 (K2)** Explain branch testing  
**Syllabus v4.0.1:** section 4.3.2, page 43  
**Why review:** New draft, not published

**Question:** A team compares statement coverage and branch coverage. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | 100% statement coverage also means 100% branch coverage | Wrong. An "if" without an "else" can have a false branch that no test uses. |
| B | 100% branch coverage means that all paths were tested | Wrong. A path is a complete way through the code. There can be more paths than branches. |
| ✅ C | 100% branch coverage also means 100% statement coverage | Correct. A test set that uses all branches also runs all statements. |
| D | 100% branch coverage counts only decisions, not other branches | Wrong. Unconditional branches are coverage items too. |

**Main explanation:** Branch coverage subsumes statement coverage. It does not work the other way around.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q026 · priority A

**FL-4.3.3 (K2)** Explain the value of white-box testing  
**Syllabus v4.0.1:** section 4.3.3, page 43  
**Why review:** New draft, not published

**Question:** The specification of an old module is out of date. What is an advantage of white-box testing in this situation?

| | Option | Explanation |
|---|---|---|
| A | It shows if the users are happy with the module | Wrong. This needs feedback from users. |
| B | It shows which business rules were never built | Wrong. Missing code is a weak point of white-box testing. |
| C | It needs no expected results for its test cases | Wrong. Each test case needs an expected result. |
| ✅ D | It can find defects by using the code itself | Correct. The whole implementation is used, so a weak specification is less of a problem. |

**Main explanation:** White-box testing takes the entire implementation into account. This helps when the specification is vague, out of date or incomplete.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q027 · priority A

**FL-4.3.3 (K2)** Explain the value of white-box testing  
**Syllabus v4.0.1:** section 4.3.3, page 43  
**Why review:** New draft, not published

**Question:** A requirement says that orders over $500 need an approval. The developer forgot to build this rule. The white-box tests reach 100% branch coverage, and all of them pass. Why did they not find the problem?

| | Option | Explanation |
|---|---|---|
| ✅ A | They are based on the code, and this rule is not in the code | Correct. A missing feature has no statements and no branches. |
| B | They reached branch coverage, but not statement coverage | Wrong. 100% branch coverage includes 100% statement coverage. |
| C | They can be used in component testing, but not for orders | Wrong. White-box testing can be used at each test level. |
| D | They were run dynamically, and this needs static testing | Wrong. Black-box tests of the running software could find this problem. |

**Main explanation:** If the software does not implement a requirement, white-box testing may not find this omission. That is why it should be combined with black-box testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q028 · priority A

**FL-4.4.1 (K2)** Explain error guessing  
**Syllabus v4.0.1:** section 4.4.1, page 43–44  
**Why review:** New draft, not published

**Question:** A tester knows that the developers of a search page often forget empty results and special characters. She designs tests for exactly these mistakes. Which technique does she use?

| | Option | Explanation |
|---|---|---|
| A | Boundary value analysis | Wrong. It uses the limits of ordered partitions. |
| B | Exploratory testing | Wrong. Here tests are designed, run and evaluated while the tester learns. |
| ✅ C | Error guessing | Correct. She uses knowledge about typical mistakes of the developers. |
| D | Checklist-based testing | Wrong. She does not work with a list of test conditions. |

**Main explanation:** Error guessing uses knowledge about how the application worked before, typical mistakes of developers and failures in similar applications.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q029 · priority A

**FL-4.4.1 (K2)** Explain error guessing  
**Syllabus v4.0.1:** section 4.4.1, page 43–44  
**Why review:** New draft, not published

**Question:** A team wants to use error guessing in a methodical way, with fault attacks. What should it do?

| | Option | Explanation |
|---|---|---|
| A | Test without a plan for one hour, and then discuss the results | Wrong. This is closer to a session of exploratory testing. |
| B | Divide the input data into groups, and test one value from each | Wrong. This is equivalence partitioning. |
| C | Ask the users to work with the product and report problems | Wrong. This can give useful information, but it is not a fault attack. |
| ✅ D | List possible errors and failures, and design tests to cause them | Correct. The list can come from experience, defect data or common knowledge. |

**Main explanation:** Fault attacks start with a list of possible errors, defects and failures. Then tests are designed to find the defects or cause the failures.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q030 · priority A

**FL-4.4.2 (K2)** Explain exploratory testing  
**Syllabus v4.0.1:** section 4.4.2, page 44  
**Why review:** New draft, not published

**Question:** A feature goes live tomorrow. The specification has only two lines, and an experienced tester knows the product well. Which approach fits BEST?

| | Option | Explanation |
|---|---|---|
| ✅ A | Exploratory testing, because there is little time and information | Correct. It is useful with few specifications or a lot of time pressure. |
| B | Decision table testing, because the rules are not written down | Wrong. A decision table needs the rules. |
| C | Statement testing, because it replaces the missing requirements | Wrong. The code shows what was built, not what was needed. |
| D | ATDD, because acceptance tests are written after the feature | Wrong. In ATDD, the tests are written before the feature is built. |

**Main explanation:** Exploratory testing is useful when specifications are missing or poor, or when time is short. It works better with an experienced tester.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q031 · priority A

**FL-4.4.2 (K2)** Explain exploratory testing  
**Syllabus v4.0.1:** section 4.4.2, page 44  
**Why review:** New draft, not published

**Question:** A team runs session-based exploratory testing with sessions of 60 minutes. What does the test charter do?

| | Option | Explanation |
|---|---|---|
| A | It lists each step and each expected result of the session | Wrong. This is a detailed test case. A charter leaves room to explore. |
| ✅ B | It gives the test objectives that guide the session | Correct. The tester knows what to explore, but chooses the steps. |
| C | It records the problems that were found in the session | Wrong. This is written in the session notes or session sheet. |
| D | It sets the exit criteria for the whole test level | Wrong. Exit criteria are part of the test plan. |

**Main explanation:** In session-based testing, a time box limits the session and a charter with test objectives guides it. A debriefing follows.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q032 · priority A

**FL-4.4.3 (K2)** Explain checklist-based testing  
**Syllabus v4.0.1:** section 4.4.3, page 44–45  
**Why review:** New draft, not published

**Question:** Which item fits BEST in a checklist for testing web forms?

| | Option | Explanation |
|---|---|---|
| A | Does the form have a good quality? | Wrong. This is too general. Two testers would check different things. |
| B | Have all the planned test cases been run? | Wrong. This is an exit criterion, not a test condition for the form. |
| ✅ C | Does each error message say how to fix the problem? | Correct. It is a clear question, and a person can check it. |
| D | Does the HTML code follow the coding standard? | Wrong. A tool can check this automatically. |

**Main explanation:** A checklist should not contain items that a tool can check, items that are better as entry or exit criteria, or items that are too general.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q033 · priority A

**FL-4.4.3 (K2)** Explain checklist-based testing  
**Syllabus v4.0.1:** section 4.4.3, page 44–45  
**Why review:** New draft, not published

**Question:** A team has used the same checklist for two years. It finds fewer and fewer new defects. What is the BEST solution?

| | Option | Explanation |
|---|---|---|
| A | Add new items each month, and keep all the old ones | Wrong. The checklist becomes too long. |
| B | Use it in more test sessions, but do not change it | Wrong. The same items find fewer and fewer new defects. |
| C | Write the exact steps for each item in the checklist | Wrong. The tests become more repeatable, but they still look at the same things. |
| ✅ D | Update it regularly, based on the analysis of defects | Correct. Old items lose their value, and new defects show what is missing. |

**Main explanation:** Developers learn to avoid the same errors, so some items become less useful. Checklists should be updated after a defect analysis, but they should not become too long.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q034 · priority A

**FL-4.5.1 (K2)** Explain how to write user stories in collaboration with developers and business representatives  
**Syllabus v4.0.1:** section 4.5.1, page 45  
**Why review:** New draft, not published

**Question:** A product owner writes a user story in Jira. Then the team talks about how the feature will be used. At the end, they agree on the acceptance criteria. Which of the "3 C's" are the acceptance criteria?

| | Option | Explanation |
|---|---|---|
| A | Card | Wrong. The card is the medium that describes the story, here the Jira ticket. |
| ✅ B | Confirmation | Correct. The acceptance criteria confirm when the story is done as expected. |
| C | Conversation | Wrong. The conversation explains how the software will be used. |
| D | Collaboration | Wrong. Collaboration is important, but it is not one of the 3 C's. |

**Main explanation:** The three parts of a user story are card, conversation and confirmation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q035 · priority A

**FL-4.5.1 (K2)** Explain how to write user stories in collaboration with developers and business representatives  
**Syllabus v4.0.1:** section 4.5.1, page 45  
**Why review:** New draft, not published

**Question:** A story says: "As a shopper, I want the search to be good, so that I find products faster." The tester cannot decide when this story is done. Which INVEST property is clearly missing?

| | Option | Explanation |
|---|---|---|
| A | Independent | Wrong. The story does not depend on another story. |
| B | Negotiable | Wrong. The team can still discuss the details. |
| C | Valuable | Wrong. The story names a value: to find products faster. |
| ✅ D | Testable | Correct. "Good" cannot be checked. The story needs clear criteria. |

**Main explanation:** INVEST means independent, negotiable, valuable, estimable, small and testable. If nobody knows how to test a story, it may not be clear enough.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q036 · priority A

**FL-4.5.2 (K2)** Classify the different options for writing acceptance criteria  
**Syllabus v4.0.1:** section 4.5.2, page 45–46  
**Why review:** New draft, not published

**Question:** The acceptance criteria of a tax calculator are written as a table with input values and expected results. Which format is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Rule-oriented format | Correct. A list of rules to check, or a table of inputs and outputs, is rule-oriented. |
| B | Scenario-oriented format | Wrong. This format describes a situation, often with Given/When/Then. |
| C | Session-oriented format | Wrong. Sessions belong to exploratory testing. |
| D | Risk-oriented format | Wrong. Risk decides what to test first. It is not a format for these criteria. |

**Main explanation:** The two most common formats are scenario-oriented, such as Given/When/Then, and rule-oriented, such as a checklist or a table of inputs and outputs.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q037 · priority A

**FL-4.5.2 (K2)** Classify the different options for writing acceptance criteria  
**Syllabus v4.0.1:** section 4.5.2, page 45–46  
**Why review:** New draft, not published

**Question:** Which acceptance criterion is written in the SCENARIO-oriented format?

| | Option | Explanation |
|---|---|---|
| A | The password has 8 to 20 characters, and one of them is a digit | Wrong. This is a rule, so it is rule-oriented. |
| B | Input: 7 characters. Output: the message "Password is too short" | Wrong. An input with its output is rule-oriented. |
| ✅ C | Given a locked account, when the user resets the PIN, then it opens | Correct. Given/When/Then describes a scenario. |
| D | The reset link works for 24 hours, and a user can use it once | Wrong. These are two rules, so it is rule-oriented. |

**Main explanation:** Given/When/Then describes the start situation, the action and the expected result. It comes from behavior-driven development (BDD).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q038 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** A team uses ATDD for the story in the table. It wants to start, as usual, with a test case that confirms the correct behavior. Which test case fits?

*Story: As a member, I want to cancel my booking online, so that I do not have to call*

| Criterion | Text |
|---|---|
| AC1 | More than 24 hours before the start: full refund |
| AC2 | 24 hours or less before the start: no refund |
| AC3 | Members can cancel only their own bookings |

| | Option | Explanation |
|---|---|---|
| A | A member tries to cancel the booking of another member and sees an error | Wrong. It checks that something is refused. This is a negative test. |
| ✅ B | A member cancels her own booking 3 days before the start and gets the full refund | Correct. It shows the normal way through the story and fits AC1. |
| C | 1,000 members cancel at the same moment, and each page opens within 2 seconds | Wrong. It checks the speed. This is a non-functional test, and the story has no such criterion. |
| D | A visitor without an account opens the link to cancel a booking and sees an error | Wrong. It checks that something is refused. This is a negative test. |

**Main explanation:** In ATDD, the first test cases are typically positive: they confirm the correct behavior without errors. Negative and non-functional tests typically follow. This is a common order, not a strict rule.

**Step by step:**

1. Ask for each option: does it show the normal way, a refusal, or a quality such as speed?
2. Two options end with an error: negative. One is about speed: non-functional.
3. One option shows the normal way, and its result follows from AC1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q039 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** A team writes acceptance tests for the story in the table. Which test case goes BEYOND the story?

*Story: As a member, I want to change my profile photo, so that friends recognize me*

| Criterion | Text |
|---|---|
| AC1 | JPG and PNG files are accepted, other files are refused with a message |
| AC2 | A file over 5 MB is refused, and the app asks for a smaller file |
| AC3 | Without a photo, the app shows the initials of the member |

| | Option | Explanation |
|---|---|---|
| A | Upload a JPG photo of 4 MB: the new photo is shown | Wrong. It belongs to the story: it tests AC1. |
| B | Upload a PDF file: the app shows an error message | Wrong. It belongs to the story: it is a negative test for AC1. |
| C | Upload a photo of 6 MB: the app asks for a smaller file | Wrong. It belongs to the story: it tests AC2. |
| ✅ D | Upload a photo and add a color filter: the filter is shown | Correct. No criterion speaks about filters. This would be a new story. |

**Main explanation:** The test cases must cover all the characteristics of the user story, but they should not go beyond the story. New wishes need their own story.

**Step by step:**

1. Compare each test case with the criteria.
2. JPG and PDF belong to AC1, and 6 MB belongs to AC2.
3. Nothing in the criteria is about filters.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH04-Q040 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** Which test case has the correct expected result for the acceptance criteria in the table?

*Story: As a customer, I want to use a voucher, so that I pay less*

| Criterion | Text |
|---|---|
| AC1 | A voucher takes $10 off an order of $50 or more |
| AC2 | One voucher can be used for each order |
| AC3 | An expired voucher has no effect |

| | Option | Explanation |
|---|---|---|
| ✅ A | Order of $50 with one valid voucher: the customer pays $40 | Correct. $50 is enough for the voucher: 50 − 10 = 40. |
| B | Order of $45 with one valid voucher: the customer pays $35 | Wrong. The order is under $50, so the customer pays $45. |
| C | Order of $80 with two valid vouchers: the customer pays $60 | Wrong. Only one voucher counts, so the customer pays $70. |
| D | Order of $60 with one expired voucher: the customer pays $50 | Wrong. An expired voucher does not count, so the customer pays $60. |

**Main explanation:** In ATDD, test cases are examples of how the software must work. Each expected result must follow from the acceptance criteria.

**Step by step:**

1. $50 is "$50 or more", so the voucher works: $40.
2. $45 is too little: $45.
3. Two vouchers count as one: 80 − 10 = $70.
4. Expired voucher: $60.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
