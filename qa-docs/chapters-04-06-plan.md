# Development plan: Chapters 04, 05 and 06

**Status:** released on January 1, 2027 as unofficial, AI-assisted study material: Chapter 04 (5 lessons, 40 questions), Chapter 05 (5 lessons, 40 questions) and Chapter 06 (2 lessons, 10 questions). The project owner approved the release. No independent coach has approved the content yet, and the site says so. Numbers of exam questions and K-levels come from the ISTQB Exam Structures & Rules Tables (CTFL v4.0). Next: coach review, see the [release guide](release-guide.md).

## Size

| Chapter | Learning objectives | K1 / K2 / K3 | In the real exam | Practice questions planned |
|---|---|---|---|---|
| 04 Test Analysis and Design | 14 | 0 / 9 / 5 | 11 of 40 (6 K2, 5 K3) | 40 |
| 05 Managing the Test Activities | 16 | 4 / 9 / 3 | 9 of 40 (1 K1, 5 K2, 3 K3) | 40 |
| 06 Test Tools | 2 | 1 / 1 / 0 | 2 of 40 (1 K1, 1 K2) | 10 |

Chapter 06 has only two learning objectives. Forty questions would repeat the same ideas, so 10 good ones are enough.

All 8 K3 questions of the exam come from Chapters 04 and 05. K3 means that the student has to use a technique, not only recognize it.

## What the site needs (ready)

The format is described at the top of `docs/assets/js/figures.js`. Reviewers can see the drafts with `?review=1`.

1. **Tables in questions.** Decision tables, state tables, test schedules and defect reports need a real table that works on a phone and with a screen reader.
2. **Simple diagrams.** State diagrams need a picture and a text version with the same information.
3. **The `calculation` field.** It is ready. The checker compares the formula with the right answer.

## Chapter 04

| Objective | K | Questions | What to practice |
|---|---|---|---|
| FL-4.1.1 Technique groups | K2 | 2 | Tell black-box, white-box and experience-based techniques apart |
| FL-4.2.1 Equivalence partitioning | K3 | 4 | Find valid and invalid partitions, count the minimum tests, Each Choice coverage |
| FL-4.2.2 Boundary value analysis | K3 | 5 | 2-value and 3-value items, coverage, gaps in a test set |
| FL-4.2.3 Decision tables | K3 | 5 | Find the action for a case, infeasible rules, merged rules, coverage |
| FL-4.2.4 State transitions | K3 | 5 | Valid and invalid transitions, all states, valid transitions, all transitions |
| FL-4.3.1 Statement testing | K2 | 2 | Statement coverage and what it cannot show |
| FL-4.3.2 Branch testing | K2 | 2 | Conditional and unconditional branches, link to statement coverage |
| FL-4.3.3 Value of white-box testing | K2 | 2 | Finds problems when the specification is weak, misses missing features |
| FL-4.4.1 Error guessing | K2 | 2 | Typical errors, fault attacks |
| FL-4.4.2 Exploratory testing | K2 | 2 | Sessions, charters, when it is useful |
| FL-4.4.3 Checklist-based testing | K2 | 2 | Good and bad checklist items, keeping a list useful |
| FL-4.5.1 User stories | K2 | 2 | Card, conversation, confirmation, INVEST |
| FL-4.5.2 Acceptance criteria | K2 | 2 | Scenario format and rule format |
| FL-4.5.3 ATDD | K3 | 3 | Choose tests that fit the criteria: positive, negative, non-functional |

**Typical mistakes to use as wrong options**

- BVA: testing only the valid side, mixing 2-value and 3-value, using BVA on partitions without an order.
- EP: counting one test for several invalid values, forgetting "Each Choice".
- Decision tables: counting infeasible rules in the coverage, reading "–" as "false".
- State transitions: mixing "all states" with "valid transitions", testing several invalid transitions in one test case.
- White-box: thinking that 100% statement coverage means 100% branch coverage.

## Chapter 05

| Objective | K | Questions | What to practice |
|---|---|---|---|
| FL-5.1.1 Test plan | K2 | 2 | Purpose and content |
| FL-5.1.2 Release and iteration planning | K1 | 2 | What a tester adds in each |
| FL-5.1.3 Entry and exit criteria | K2 | 3 | Sort examples, Definition of Ready and Definition of Done |
| FL-5.1.4 Estimation | K3 | 5 | Ratios, extrapolation, Wideband Delphi, three-point estimation |
| FL-5.1.5 Prioritization | K3 | 4 | Risk, coverage and requirements order, with dependencies |
| FL-5.1.6 Test pyramid | K1 | 2 | Layers, speed and isolation |
| FL-5.1.7 Testing quadrants | K2 | 2 | Match tests to a quadrant |
| FL-5.2.1 Risk level | K1 | 2 | Likelihood and impact |
| FL-5.2.2 Project and product risks | K2 | 3 | Sort realistic risks |
| FL-5.2.3 Product risk analysis | K2 | 2 | How risk changes scope and depth |
| FL-5.2.4 Product risk control | K2 | 3 | Mitigate, accept, transfer, contingency plan |
| FL-5.3.1 Test metrics | K1 | 2 | Which metric answers which question |
| FL-5.3.2 Test reports | K2 | 2 | Progress report and completion report |
| FL-5.3.3 Test status | K2 | 2 | Choose a way to communicate |
| FL-5.4.1 Configuration management | K2 | 2 | Why testware needs versions |
| FL-5.5.1 Defect reports | K3 | 2 | Find what is missing in a report |

**Typical mistakes to use as wrong options**

- Three-point: a simple average instead of (a + 4m + b) / 6, or the deviation added twice.
- Ratios: turning the ratio around.
- Risk: mixing project and product risks, looking at impact only.
- Prioritization: ignoring a dependency because the priority is higher.

## Chapter 06

| Objective | K | Questions | What to practice |
|---|---|---|---|
| FL-6.1.1 Tool types | K2 | 5 | Match a tool to a test activity |
| FL-6.2.1 Benefits and risks of automation | K1 | 5 | Sort benefits and risks |

## Checked examples

These are original examples for the lessons. A unit test calculates every row again (`tests/check-questions.test.js`).

| Topic | Example | Calculation | Result |
|---|---|---|---|
| Three-point estimate | Best 4 h, likely 7 h, worst 16 h | `(4 + 4 * 7 + 16) / 6` | 8 |
| Standard deviation | Same task, so 6 to 10 hours | `(16 - 4) / 6` | 2 |
| Estimation by ratio | Last project: 600 h development, 200 h testing. Now 450 h development | `450 * 200 / 600` | 150 |
| Extrapolation | Last three sprints needed 30, 34 and 32 hours | `(30 + 34 + 32) / 3` | 32 |
| Risk level | 20% likelihood, $50,000 loss | `20 / 100 * 50000` | 10000 |
| 2-value BVA | Quantity 1 to 99. Items 0, 1, 99, 100. Tests 1, 50, 100 cover 2 of 4 | `2 / 4 * 100` | 50 |
| 3-value BVA | Same field. Items -1, 0, 1, 2, 98, 99, 100, 101. The same tests cover 2 of 8 | `2 / 8 * 100` | 25 |
| Decision table | 3 yes/no conditions give 8 rules, 2 are infeasible, 3 are tested | `3 / (2 * 2 * 2 - 2) * 100` | 50 |
| State table | 4 states and 3 events give 12 cells, 4 are valid transitions | `4 * 3 - 4` | 8 |
| Valid transitions | Order: pay, then ship. The test covers 2 of the 4 valid transitions | `2 / 4 * 100` | 50 |
| Statement coverage | The tests run 15 of 20 executable statements | `15 / 20 * 100` | 75 |

## Steps and stop points

1. **Coach review of Chapters 01–03.** It shows which kind of mistakes to avoid next.
2. **Site support** for tables and diagrams, with tests on desktop, phone and keyboard.
3. **Chapter 06.** It is short, so it is a good test of the process.
4. **Chapter 04** in three parts: 4.1–4.2, then 4.3–4.4, then 4.5.
5. **Chapter 05** in two parts: 5.1, then 5.2–5.5.

Every part goes through the same steps:

draft lesson → draft questions → automatic check → coach review → publish

New drafts stay hidden from visitors. A part is published only when the checker shows no errors, and a coach has approved it or the owner has approved it as AI-assisted material. See the [release guide](release-guide.md) and the [quality standard](question-quality-standard.md).
