# Coach review: Chapter 04 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-4.1: Test Techniques Overview · priority A

**Syllabus v4.0.1:** section 4.1, page 39  
**Why review:** New draft, not published

### Why do we need test techniques?

Test techniques help with test analysis (what to test) and test design (how to test). They lead to a small but sufficient set of test cases in a systematic way.

They also help to define test conditions, coverage items and test data.

### Three groups of techniques

Ask one question: where do the tests come from?

*Three groups of test techniques*

| Group | Based on | Good to know |
|---|---|---|
| Black-box (specification-based) | The specified behavior, without looking inside | The tests stay useful when the code changes but the behavior does not |
| White-box (structure-based) | The internal structure, such as the code | The tests can be created only after the design or the code exists |
| Experience-based | The knowledge and experience of the tester | Can find defects that the other two groups miss. The result depends on the skills of the tester |

### Practical QA example: Three ways to test one coupon field

1. Black-box: I read the rule "10% off from $50" and test $49 and $50.
2. White-box: a developer sees that the branch for expired coupons has never run and adds a test.
3. Experience-based: I know that spaces after the code often cause problems, so I try "SAVE10 ".

### Important terms

- **Test technique:** A procedure to define test conditions, design test cases and choose test data.
- **Coverage item:** Something that tests should cover, such as a partition or a branch.
- **Black-box test technique:** A technique based on the specification.
- **White-box test technique:** A technique based on the internal structure.
- **Experience-based test technique:** A technique based on the knowledge of the tester.

### Common mistakes

- Thinking that one group is enough. They complement each other.
- Calling a test white-box because a developer runs it. The source of the test decides.

### Exam tips

- "Requirement", "rule" or "user story" points to black-box.
- "Code", "branch" or "statement" points to white-box.
- "Knows", "remembers" or "similar apps" points to experience-based.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-4.2: Black-Box Test Techniques · priority A

**Syllabus v4.0.1:** section 4.2, page 39–42  
**Why review:** New draft, not published

### 4.2.1 Equivalence partitioning (EP)

Divide the data into groups that the software should treat in the same way. Each group is a partition. We expect that one value finds the same problems as any other value of its partition.

Partitions must not overlap, and no partition can be empty. They can be for inputs, outputs, settings, internal values, time values or interface data. Valid and invalid partitions both count.

Coverage = partitions with at least one test ÷ all partitions × 100. One test per partition gives 100% partition coverage. This is not complete testing: defects can stay hidden, for example at the edges of a partition or when the partitions were chosen wrongly.

*Age field that accepts 18 to 65*

| Partition | Valid? | One test |
|---|---|---|
| Less than 18 | Invalid | 10 |
| 18 to 65 | Valid | 30 |
| More than 65 | Invalid | 80 |

### More than one field: Each Choice

With two or more fields, Each Choice coverage is the simplest rule: use each partition of each field at least once. Combinations are not needed.

If all the needed combinations are possible, the field with the most partitions gives the smallest number of tests. Fields with 2, 3 and 2 partitions then need 3 tests, not 12. If some values cannot be used together, you may need more tests.

### 4.2.2 Boundary value analysis (BVA)

Defects are often at the edges of a partition. BVA works only for partitions with an order, such as numbers or dates. The boundary values are the smallest and the largest value of a partition.

2-value BVA: test each boundary value and its closest neighbor in the next partition.

3-value BVA: test each boundary value and both of its neighbors. It is stricter and can find defects that 2-value BVA misses.

Coverage = tested items ÷ all items × 100.

*Coverage items for a field that accepts 1 to 99 (whole numbers)*

| Type | Coverage items | Number |
|---|---|---|
| 2-value | 0, 1, 99, 100 | 4 |
| 3-value | -1, 0, 1, 2, 98, 99, 100, 101 | 8 |

### 4.2.3 Decision table testing

Use it for business rules, when a combination of conditions decides the result. Conditions and actions are rows. Each column is a rule.

T = true, F = false, – = not relevant, N/A = not possible. X means that the action happens. Empty means that it does not.

A full table with n yes/no conditions has 2ⁿ rules. Remove the rules that are not possible. Rules can be merged when a condition does not change the result.

Coverage = tested possible rules ÷ all possible rules × 100.

*Example: delivery and discount*

|  | R1 | R2 | R3 |
|---|---|---|---|
| Member | T | F | F |
| Order of $50 or more | – | T | F |
| Free delivery | X | X |  |
| 5% discount | X |  |  |

### 4.2.4 State transition testing

Use it when the result depends on what happened before, for example an order or a login. A transition has an event, sometimes a guard condition in brackets, and sometimes an action: event [guard] / action.

A state table shows the states as rows and the events as columns. Empty cells are invalid transitions. A diagram does not show them directly.

*Example: an order. Start: New*

| From | Event | To |
|---|---|---|
| New | pay | Paid |
| Paid | ship | Shipped |
| New | cancel | Cancelled |
| Paid | cancel | Cancelled |

### Three coverage criteria

All states: visit each state at least once. This is the weakest one.

Valid transitions (0-switch): use each valid transition at least once. This is the most common one. It also covers all states.

All transitions: use each valid transition and try each invalid one. Test only one invalid transition per test case, so that one defect does not hide another. Use this at least for safety-critical software.

*Coverage for the order example: test "pay, ship"*

| Criterion | Calculation | Result |
|---|---|---|
| All states | 3 of 4 states (Cancelled is missing) | 75% |
| Valid transitions | 2 of 4 valid transitions | 50% |

### Practical QA example: A voucher field, step by step

1. The rule: a voucher works for orders from $50 to $500, whole dollars.
2. EP: I find three partitions and choose $20, $100 and $600.
3. BVA: I add the 2-value items $49, $50, $500 and $501.
4. Decision table: I combine "order is in the range" and "voucher is not expired". Four rules, and one of them gives the discount.
5. State transition: a voucher goes from New to Used. I try to use it twice, because this is an invalid transition.

### Important terms

- **Equivalence partition:** A group of values that should be treated in the same way.
- **Boundary value:** The smallest or largest value of an ordered partition.
- **Each Choice coverage:** Each partition of each field is used at least once.
- **Decision table:** A table that shows conditions and the resulting actions.
- **State transition:** A change from one state to another, caused by an event.
- **Guard condition:** A condition that must be true for a transition.
- **Defect masking:** One defect hides another one.

### Common mistakes

- Thinking that 100% partition coverage means complete testing.
- Counting only the valid partitions in the coverage.
- Using BVA for values without an order, such as colors.
- Counting rules that are not possible.
- Reading "–" as "false".
- Mixing all states coverage and valid transitions coverage.

### Exam tips

- Write down all items first. Then count which ones the tests cover.
- Check the words: 2-value or 3-value, all states or valid transitions.
- Look at the unit: "whole numbers" tells you the closest neighbor.
- These are K3 questions. Take your time and use paper.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-4.3: White-Box Test Techniques · priority A

**Syllabus v4.0.1:** section 4.3, page 42–43  
**Why review:** New draft, not published

### 4.3.1 Statement testing

The coverage items are the executable statements. Coverage = executed statements ÷ all executable statements × 100.

100% means that each executable statement ran at least once. It does not find each defect. For example, a division can fail only when the value is zero. It also does not show that each decision was tested in both ways.

*Example code*

| Line | Code |
|---|---|
| 1 | read price |
| 2 | if price > 100 then |
| 3 |     price = price - 10 |
| 4 | print price |

### 4.3.2 Branch testing

A branch is a move from one point in the code to the next. Conditional branches come from a decision, such as true and false of an "if". Unconditional branches are the other, straight moves.

Coverage = executed branches ÷ all branches × 100.

100% branch coverage also gives 100% statement coverage. It does not work the other way around. Some defects need one special path, so branch coverage cannot find each defect either.

*Tests for the example code*

| Tests | Statement coverage | Is the false branch of line 2 covered? |
|---|---|---|
| $120 | 100% (lines 1, 2, 3, 4) | No |
| $50 | 75% (lines 1, 2, 4) | Yes |
| $120 and $50 | 100% | Yes: 100% branch coverage |

### 4.3.3 Why is white-box testing useful?

It uses the complete implementation. So it can find defects even when the specification is unclear, old or incomplete.

Its weak point: when a requirement was never built, there is no code to test.

It can also be used in static testing, for example in a code review. It gives an objective measure of coverage, and this measure shows where more tests are needed. Black-box testing alone does not show the code coverage.

### Practical QA example: Reading a coverage report

1. The report of a component test shows 100% statement coverage for a price function.
2. I see an "if" without an "else". The branch coverage is lower than 100%.
3. I ask for a test with a price of $100 or less. Now both branches are covered.
4. I still test the rule from the story with black-box tests, because a missing rule is not visible in the report.

### Important terms

- **Statement coverage:** The share of executable statements that the tests ran.
- **Branch coverage:** The share of branches that the tests ran.
- **Conditional branch:** A branch that depends on a decision.
- **Control flow graph:** A picture of the possible ways through the code.

### Common mistakes

- Thinking that 100% coverage means no defects.
- Thinking that 100% statement coverage gives 100% branch coverage.
- Forgetting the false branch of an "if" without an "else".

### Exam tips

- Branch coverage is stronger than statement coverage.
- "Missing requirement" is the weak point of white-box testing.
- These questions are K2, but you must be able to read short code.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-4.4: Experience-based Test Techniques · priority A

**Syllabus v4.0.1:** section 4.4, page 43–45  
**Why review:** New draft, not published

### 4.4.1 Error guessing

The tester uses knowledge to predict errors, defects and failures: how the application worked before, which mistakes developers usually make, and which failures happened in similar applications.

Problems can be in the input, output, logic, calculations, interfaces or data.

Fault attacks are a methodical way: make a list of possible errors, defects and failures, and then design tests for each item.

### 4.4.2 Exploratory testing

Tests are designed, run and evaluated at the same time, while the tester learns about the product.

Session-based testing gives it structure: a time box, a test charter with test objectives, notes, and a debriefing after the session.

It is useful when specifications are missing or poor, or when time is short. It also complements more formal techniques. It works better with an experienced and curious tester who knows the domain. Other techniques, such as EP, can be used in the session.

### 4.4.3 Checklist-based testing

The tester covers the test conditions from a checklist. The list comes from experience, from what is important for the user, or from knowledge about why software fails.

Items are often questions. It must be possible to check each item on its own. Checklists can support functional and non-functional testing.

Update checklists regularly, based on defect analysis, but keep them short. High-level checklists can give more coverage, but the tests are less repeatable.

*Good and bad checklist items*

| Item | Good? | Why |
|---|---|---|
| Does each error message say how to fix the problem? | Yes | Clear, and a person can check it |
| Is the page good? | No | Too general |
| Does the code follow the naming rules? | No | A tool can check it |
| Are all planned tests finished? | No | This is an exit criterion |

### Practical QA example: One hour before the release

1. I get a small change in the profile page, with a very short description.
2. I write a charter: "Explore the change of the profile photo with different files, to find problems with size and format".
3. I work for 45 minutes and take notes.
4. I use error guessing: a 0 KB file, a very large file, a file name with an emoji.
5. At the end, I go through our accessibility checklist.
6. In the debriefing, I show the two defects that I found and what I did not test.

### Important terms

- **Error guessing:** Predicting errors, based on the knowledge of the tester.
- **Fault attack:** A methodical way of error guessing with a list of possible problems.
- **Exploratory testing:** Designing, running and evaluating tests while learning.
- **Test charter:** The test objectives for an exploratory session.
- **Checklist-based testing:** Using a list of test conditions to design and run tests.

### Common mistakes

- Thinking that exploratory testing means random clicking.
- Keeping the same checklist for years.
- Confusing a test charter with a test case.

### Exam tips

- "Learn, design and run at the same time" means exploratory testing.
- "List of possible defects" means fault attack. "List of conditions to check" means checklist.
- Little time or a poor specification points to exploratory testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-4.5: Collaboration-based Test Approaches · priority A

**Syllabus v4.0.1:** section 4.5, page 45–46  
**Why review:** New draft, not published

### What is different here?

The techniques above find defects. Collaboration-based approaches also help to avoid defects, because people talk to each other early.

### 4.5.1 User stories

A user story describes a feature that is valuable for a user. It has three parts, the 3 C's: card (the text, for example a Jira ticket), conversation (how it will be used) and confirmation (the acceptance criteria).

The usual form is: As a [role], I want [goal], so that I can [value for the role].

Business, developers and testers write stories together, for example with brainstorming or mind maps.

Good stories are INVEST: independent, negotiable, valuable, estimable, small and testable. If a person cannot say how to test a story, it may be unclear or not valuable, or the person may just need help.

### 4.5.2 Acceptance criteria

These are the conditions that a story must meet to be accepted. They are test conditions.

They define the scope of the story, create agreement, describe positive and negative scenarios, are the basis for acceptance testing and help with planning and estimation.

*Two common formats*

| Format | How it looks | Example |
|---|---|---|
| Scenario-oriented | Given / When / Then | Given a cart with $60, when I add a valid voucher, then I pay $50 |
| Rule-oriented | A checklist, or a table with inputs and outputs | Order of $50 or more: voucher is accepted |

### 4.5.3 Acceptance test-driven development (ATDD)

ATDD is a test-first approach. Test cases are created before the story is built. People with different views write them: customers, developers and testers.

Step 1: a specification workshop. The team analyzes, discusses and writes the story and its acceptance criteria. Unclear points are solved here.

Step 2: the test cases, based on the acceptance criteria. They are examples of how the software works.

A typical order is: positive tests first, then negative tests, and then tests for non-functional characteristics. This is a common practice, not a strict rule. Write the tests so that the stakeholders understand them.

The tests must cover the whole story, but they should not go beyond it. Two tests should not describe the same thing. Automated acceptance tests become executable requirements.

### Practical QA example: Writing tests for a voucher story

1. Story: "As a customer, I want to use a voucher, so that I pay less."
2. In the workshop, I ask: what happens with an order of exactly $50? The team adds the rule "$50 or more".
3. Positive test: order of $50 with a valid voucher, the customer pays $40.
4. Negative test: an expired voucher, the customer sees a message and pays the full price.
5. Non-functional question: how fast must the new total appear?
6. The developer builds the feature until all these tests pass.

### Important terms

- **User story:** A short description of a feature with value for a user.
- **3 C's:** Card, conversation and confirmation.
- **INVEST:** Independent, negotiable, valuable, estimable, small, testable.
- **Acceptance criteria:** Conditions that a story must meet to be accepted.
- **ATDD:** Writing acceptance tests together, before the feature is built.

### Common mistakes

- Thinking that the acceptance criteria are the "conversation".
- Forgetting the negative tests in ATDD.
- Writing tests for features that are not in the story.

### Exam tips

- Given/When/Then means scenario-oriented.
- Typical order in ATDD: positive, negative, non-functional. Teams can choose another order.
- Check each test against each acceptance criterion.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
