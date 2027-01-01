# Coach review: Mock Exam 2

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### M2-Q01 · priority A

**FL-1.2.2 (K1)** Recall the relation between testing and quality assurance  
**Syllabus v4.0.1:** section 1.2.2, page 17  
**Why review:** New draft, not published

**Question:** A company does the four activities below. Which one is quality assurance (QA) and NOT testing?

| | Option | Explanation |
|---|---|---|
| A | Measuring how long a page needs with 200 users at the same time | Wrong. This is a non-functional test of the product. |
| B | Running the payment tests again after a small change in the code | Wrong. This is regression testing. |
| C | Reading a user story to find missing rules before it is built | Wrong. This is static testing of a work product. |
| ✅ D | Improving the process for writing user stories after many unclear requirements | Correct. QA looks at the process, so that fewer defects are made. |

**Main explanation:** QA is process-oriented and preventive: a good process that is followed correctly leads to a good product. Testing is product-oriented.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q02 · priority A

**FL-1.5.2 (K1)** Recall the advantages of the whole team approach  
**Syllabus v4.0.1:** section 1.5.2, page 22  
**Why review:** New draft, not published

**Question:** Testers, developers and the product owner of a team now sit together and share all tasks. What can the team expect from this whole team approach?

| | Option | Explanation |
|---|---|---|
| ✅ A | Testers can share their knowledge with developers and business | Correct. This improves communication and the cooperation in the team. |
| B | Testers can work without contact with the business | Wrong. The approach needs close contact. |
| C | Testers can make all decisions about quality alone | Wrong. The whole team is responsible for quality. |
| D | Testers can leave the choice of the test approach to managers | Wrong. Testers and developers choose the approach together with the team. |

**Main explanation:** In the whole team approach, any member with the needed skills can do any task, and everyone is responsible for quality. The team usually works closely together.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q03 · priority A

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** New draft, not published

**Question:** A developer forgets to handle leap years. The code has been live for a year, and nobody has used the date February 29. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | There is a failure, but no defect yet | Wrong. The defect is already in the code. Nobody has seen wrong behavior. |
| B | There is no defect, because the software works for users | Wrong. The defect exists although it is hidden. |
| C | There is no error, because no user has noticed a problem | Wrong. The developer made an error when writing the code. |
| ✅ D | There is a defect, but no failure yet | Correct. The wrong code exists. It has not been executed with this date. |

**Main explanation:** A defect in the code can stay hidden. A failure happens only when the code with the defect is executed under certain conditions.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q04 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 17  
**Why review:** New draft, not published

**Question:** Of the 80 defects in a shop, 60 are in the discount module. The team plans more tests for this module. Which principle supports this decision?

| | Option | Explanation |
|---|---|---|
| A | Exhaustive testing is impossible | Wrong. This is a reason to choose tests, but it does not say which module is important. |
| ✅ B | Defects cluster together | Correct. A small number of components usually contains most of the defects. |
| C | Absence-of-defects fallacy | Wrong. This is about a product that has few defects but does not help its users. |
| D | Tests wear out | Wrong. This is about repeating the same tests. |

**Main explanation:** Predicted or observed defect clusters are an important input for risk-based testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q05 · priority A

**FL-1.4.2 (K2)** Explain the impact of context on the test process  
**Syllabus v4.0.1:** section 1.4.2, page 19–20  
**Why review:** New draft, not published

**Question:** Two teams in the same company test in different ways. One builds a game, the other one builds the software of an elevator. Which factor explains this BEST?

| | Option | Explanation |
|---|---|---|
| ✅ A | The business domain and the product risks are different | Correct. A failure of an elevator can hurt people, so more formal testing is needed. |
| B | The test activities are needed only for the elevator | Wrong. Both teams need test activities, with a different level of detail. |
| C | The number of testers in both teams is different | Wrong. This can have an influence, but the scenario is about the products. |
| D | The seven testing principles are different for games | Wrong. The principles are general and apply to all products. |

**Main explanation:** The test process depends on the context: stakeholders, team members, business domain, technical factors, project constraints, organization, lifecycle and tools.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q06 · priority A

**FL-1.4.4 (K2)** Explain the value of maintaining traceability  
**Syllabus v4.0.1:** section 1.4.4, page 20  
**Why review:** New draft, not published

**Question:** A product owner asks: "Which requirements have no test yet?" The tester answers in one minute. What makes this possible?

| | Option | Explanation |
|---|---|---|
| ✅ A | Links between the requirements and the test cases | Correct. Traceability shows the coverage of the test basis. |
| B | Links between the testers and the test environments | Wrong. They do not show which requirements are covered. |
| C | A list of all defects that were closed | Wrong. It does not show what has no test. |
| D | A list of all tests that passed in the last run | Wrong. It does not show what has no test. |

**Main explanation:** Good traceability supports the evaluation of coverage, the analysis of changes, audits and clear reports for stakeholders.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q07 · priority A

**FL-1.4.5 (K2)** Compare the different roles in testing  
**Syllabus v4.0.1:** section 1.4.5, page 21  
**Why review:** New draft, not published

**Question:** In a small team, Maya plans the testing and follows its progress. She also designs and runs some of the tests. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| ✅ A | She takes the test management role and the testing role | Correct. One person can have both roles at the same time. |
| B | She has only the test management role, because she plans | Wrong. Designing and running tests belong to the testing role. |
| C | She breaks the rule that the two roles need two people | Wrong. There is no such rule. |
| D | She has only the testing role, because she runs tests | Wrong. Planning and monitoring belong to the test management role. |

**Main explanation:** The test management role focuses on planning, monitoring, control and completion. The testing role focuses on analysis, design, implementation and execution.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q08 · priority A

**FL-1.5.3 (K2)** Distinguish the benefits and drawbacks of independence of testing  
**Syllabus v4.0.1:** section 1.5.3, page 22–23  
**Why review:** New draft, not published

**Question:** A bank compares four ways to test its new app. Which one has the HIGHEST level of test independence?

| | Option | Explanation |
|---|---|---|
| A | A developer tests the code that he wrote himself | Wrong. This is no independence. |
| B | Testers from another team of the company test the app | Wrong. They are more independent than the own team, but less than an outside company. |
| ✅ C | Testers from another company test the app before its release | Correct. Testers outside the organization are the most independent. |
| D | A developer tests the code of a colleague in the team | Wrong. This is some independence, because it is not the author. |

**Main explanation:** Levels: the author (none), peers in the team (some), testers outside the team but inside the company (high), testers outside the company (very high).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q09 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New draft, not published

**Question:** Why should each test level have its own test objectives?

| | Option | Explanation |
|---|---|---|
| A | Testers can skip the levels that have no open defects | Wrong. The number of defects does not decide if a level is needed. |
| B | Developers can take the objectives from the last project | Wrong. This is not a reason for specific objectives. |
| C | Testing can start after the code is finished for each level | Wrong. Analysis and design should start early. |
| ✅ D | Testing becomes more complete, and nothing is tested twice without a reason | Correct. Different objectives avoid redundancy. |

**Main explanation:** Specific and different objectives for each test level make the testing suitably comprehensive and avoid redundancy.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q10 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New draft, not published

**Question:** Which description fits test-driven development (TDD)?

| | Option | Explanation |
|---|---|---|
| A | Write the code, let the users test it, and then write test cases | Wrong. Here the tests are written last. |
| B | Write the acceptance tests with the customer after the release | Wrong. Test-first approaches write the tests before the code. |
| ✅ C | Write a small test, write the code that passes it, and then improve the code | Correct. The tests direct the coding. This cycle is repeated. |
| D | Write the tests in the form Given/When/Then for business people | Wrong. This is typical for BDD. |

**Main explanation:** In TDD, tests are written first, then the code to satisfy them, and then tests and code are refactored.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q11 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New draft, not published

**Question:** A team finds slow response times too late in each release. Which action is an example of shift left?

| | Option | Explanation |
|---|---|---|
| A | Give users a beta version after all tests are finished | Wrong. This is a late activity. |
| B | Repeat all regression tests in the last two days of the project | Wrong. This is done at the end. |
| ✅ C | Measure the response time of a component before the whole system is ready | Correct. Non-functional testing starts earlier, at the component level. |
| D | Move the performance test from system testing to the week after release | Wrong. This moves testing to a later point. |

**Main explanation:** Shift left means testing earlier. Examples: reviewing specifications, writing tests before the code, using CI/CD, static analysis, and early non-functional tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q12 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New draft, not published

**Question:** A team discusses in its retrospective why two test environments were broken for days. What should happen with the results?

| | Option | Explanation |
|---|---|---|
| A | The team records who is responsible for the problem | Wrong. A retrospective is for learning, not for blame. |
| B | The team adds the results to the defect reports of the product | Wrong. The problem is in the process, not in the product. |
| ✅ C | The team records improvements and follows up on them | Correct. Without this step, the same problem will come again. |
| D | The team waits until the project is over and then decides | Wrong. Improvements should start as soon as possible. |

**Main explanation:** Retrospectives look at what worked, what did not, and how to improve. The results should be recorded. They are important for continuous improvement.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q13 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New draft, not published

**Question:** Match each test (1–4) with a test type (A–D).  
1. Check that an order of $100 gets a 10% discount  
2. Measure how long the order page needs with 500 users  
3. Create tests from the specification, without looking at the code  
4. Create tests for the branches that no test has used yet  
A. Non-functional testing  
B. White-box testing  
C. Functional testing  
D. Black-box testing

| | Option | Explanation |
|---|---|---|
| ✅ A | 1C, 2A, 3D, 4B | Correct. What it does (1), how well it does it (2), based on the specification (3), based on the structure (4). |
| B | 1C, 2B, 3D, 4A | Wrong. (2) is about speed, so it is non-functional. (4) uses the structure of the code. |
| C | 1D, 2A, 3C, 4B | Wrong. (1) checks a function. (3) says where the tests come from: the specification. |
| D | 1A, 2C, 3D, 4B | Wrong. (1) checks what the system does. (2) checks how well it works. |

**Main explanation:** Functional: what the test object does. Non-functional: how well it behaves. Black-box: based on the specification. White-box: based on the structure.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q14 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New draft, not published

**Question:** Which TWO events are triggers for maintenance testing of a live system? Select TWO options.

| | Option | Explanation |
|---|---|---|
| A | The team chooses a name for its next release | Wrong. Nothing changes in the system. |
| B | The first component of a new product is coded | Wrong. This is new development, not maintenance. |
| ✅ C | An urgent hot fix for a security problem | Correct. A modification of the live system needs tests. |
| D | A new team member reads the user manual | Wrong. Nothing changes in the system. |
| ✅ E | The system will be switched off, and its data will be archived | Correct. Retirement can need tests of archiving and of restoring data. |

**Main explanation:** Triggers: modifications (planned releases and hot fixes), upgrades or migrations of the environment, and retirement.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q15 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New draft, not published

**Question:** What can happen when a team gets feedback from the stakeholders too late?

| | Option | Explanation |
|---|---|---|
| A | The static analysis tool stops working for the new code | Wrong. Feedback from stakeholders does not influence the tool. |
| ✅ B | The product does not fit their vision, and rework is expensive | Correct. Misunderstandings are then found after much work is done. |
| C | The test cases become independent of the requirements | Wrong. Test cases still depend on the requirements. |
| D | The developers have less code to change at the end | Wrong. Late feedback usually means more changes. |

**Main explanation:** Early and frequent feedback prevents misunderstandings about requirements and makes sure that changes are understood and built earlier.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q16 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New draft, not published

**Question:** Look at these statements about reviews.  
i. Clear objectives help a review to succeed  
ii. The number of defects should be used to rate the author  
iii. Reviewers need enough time to prepare  
iv. Large documents should be reviewed in small parts  
Which statements describe success factors?

| | Option | Explanation |
|---|---|---|
| A | i and iv | Wrong. Enough time to prepare (iii) is a success factor too. |
| B | ii and iv | Wrong. Rating people (ii) is not a success factor, and i and iii are missing. |
| C | i, ii and iii | Wrong. Rating people (ii) makes reviews less open. |
| ✅ D | i, iii and iv | Correct. Clear objectives, time to prepare and small parts are success factors. |

**Main explanation:** Other success factors: a suitable review type, feedback to stakeholders and authors, support from management, reviews as part of the culture, training and well-run meetings.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q17 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New draft, not published

**Question:** Why does static testing in an early phase usually lower the total cost of a project?

| | Option | Explanation |
|---|---|---|
| ✅ A | Defects are found when a fix needs little work | Correct. Later, the same defect would also be in the design, the code and the tests. |
| B | Reviews need no time of the developers and testers | Wrong. Reviews cost time, but they usually save more later. |
| C | Dynamic testing is not needed after a good review | Wrong. Both kinds of testing are needed. |
| D | Tools can repair the requirements without people | Wrong. People have to decide and make the corrections. |

**Main explanation:** Static testing can find problems in the earliest phases. Fixing them is much cheaper than fixing failures later.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q18 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New draft, not published

**Question:** A team has done only informal reviews. For its new database design, it plans a technical review. What will be different?

| | Option | Explanation |
|---|---|---|
| A | It needs no preparation, and its results are never written down | Wrong. This is closer to an informal review. |
| B | The author leads it, and a typical goal is to teach the reviewers | Wrong. This describes a walkthrough. |
| C | It collects metrics and always follows the complete review process | Wrong. This describes an inspection. |
| ✅ D | Qualified reviewers and a moderator take part, often to decide on a problem | Correct. An informal review has no defined process and no formal output. |

**Main explanation:** The review types have different levels of formality: informal review, walkthrough, technical review and inspection.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q19 · priority A

**FL-4.1.1 (K2)** Distinguish black-box test techniques, white-box test techniques and experience-based test techniques  
**Syllabus v4.0.1:** section 4.1.1, page 39  
**Why review:** New draft, not published

**Question:** A tester uses two techniques for a payment page. First she derives tests from the written rules. Then she adds tests for problems that she has seen in other payment pages. Which groups of techniques are these?

| | Option | Explanation |
|---|---|---|
| A | First black-box, then white-box | Wrong. Her knowledge of other pages is not the structure of this code. |
| B | First white-box, then experience-based | Wrong. The written rules are not the internal structure. |
| C | First experience-based, then black-box | Wrong. The order is the other way around. |
| ✅ D | First black-box, then experience-based | Correct. The source is first the specification, and then her knowledge. |

**Main explanation:** Experience-based techniques can find defects that black-box and white-box techniques miss. That is why they are complementary.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q20 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A shop page has three fields with the partitions in the table. Two tests already exist: "S, black, gift wrap yes" and "M, white, gift wrap no". How many more tests are needed at least for 100% Each Choice coverage?

*Fields and partitions*

| Field | Partitions |
|---|---|
| Size | S, M, L, XL |
| Color | Black, White |
| Gift wrap | Yes, No |

| | Option | Explanation |
|---|---|---|
| A | 1 | Wrong. Two sizes are still open, and one test can use only one size. |
| ✅ B | 2 | Correct. L and XL are still open. The other fields are already covered. |
| C | 4 | Wrong. Two of the four sizes are already covered. |
| D | 14 | Wrong. This is all 16 combinations minus 2. Each Choice does not need combinations. |

**Main explanation:** Each Choice coverage needs each partition of each field at least once.

**Step by step:**

1. Color: black and white are covered.
2. Gift wrap: yes and no are covered.
3. Size: S and M are covered. L and XL are open.
4. One test has one size, so two more tests are needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q21 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** A fridge is OK from 2 to 8 °C, in whole degrees. Colder and warmer values give an alarm. A tester has used 1, 2, 3, 7, 8 and 9 °C. What is the 3-value boundary value coverage?

| | Option | Explanation |
|---|---|---|
| A | 50% | Wrong. This counts only four of the eight items. |
| ✅ B | 75% | Correct. 6 of the 8 items are covered. 0 and 10 are missing. |
| C | 86% | Wrong. There are eight items, not seven. |
| D | 100% | Wrong. This is the 2-value coverage. 3-value BVA also needs 0 and 10. |

**Main explanation:** For 3-value BVA, 1 and 9 are boundary values too, because they are the limits of the alarm partitions.

**Step by step:**

1. Boundary values: 1, 2, 8 and 9.
2. With both neighbors: 0, 1, 2, 3, 7, 8, 9 and 10. That is 8 items.
3. The tests cover 1, 2, 3, 7, 8 and 9: 6 items.
4. 6 ÷ 8 × 100 = 75%.

Calculation: 6 ÷ 8 × 100 = 75

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q22 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A bank uses the decision table for a loan. There are three tests:  
Test 1: age 17, income, no guarantor  
Test 2: age 30, income, guarantor  
Test 3: age 45, income, no guarantor  
What is the decision table coverage?

*Decision table for a loan (T = true, F = false, – = not relevant, X = the action happens)*

|  | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Age 18 or more | F | T | T | T |
| Has an income | – | T | F | F |
| Has a guarantor | – | – | T | F |
| Approve |  | X | X |  |
| Reject | X |  |  | X |

| | Option | Explanation |
|---|---|---|
| A | 38% | Wrong. This is 3 of 8. The table has only four rules, because some of them are merged. |
| ✅ B | 50% | Correct. The tests cover R1 and R2. R3 and R4 are open. |
| C | 75% | Wrong. Three tests do not cover three rules. Test 2 and Test 3 use the same rule. |
| D | 100% | Wrong. R3 and R4 have not been tested. |

**Main explanation:** Coverage counts the rules (columns) that the tests use, not the number of tests. A dash means that the condition is not relevant.

**Step by step:**

1. Test 1: age 17, so R1.
2. Test 2: 18 or more, with an income, so R2. The guarantor is not relevant.
3. Test 3: also R2.
4. 2 of 4 rules are covered: 50%.

Calculation: 2 ÷ 4 × 100 = 50

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q23 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** Each test of the coffee machine starts in the state Idle and ends as soon as the machine is back in Idle. How many tests are needed at least for 100% valid transitions coverage?

*State transition diagram of a coffee machine. Start: Idle*

| From | Event | To |
|---|---|---|
| Idle | coin | Ready |
| Ready | cancel | Idle |
| Ready | start | Brewing |
| Brewing | done | Idle |

| | Option | Explanation |
|---|---|---|
| A | 1 | Wrong. One test uses either "cancel" or "start", because it ends when the machine is back in Idle. |
| ✅ B | 2 | Correct. One test with "cancel", and one test with "start" and "done". |
| C | 3 | Wrong. Two tests already use all the arrows. |
| D | 4 | Wrong. This is the number of transitions. One test can cover more than one of them. |

**Main explanation:** Each arrow between two states is one valid transition. All of them must be used at least once, but one test can use several.

**Step by step:**

1. Count the arrows: 4 valid transitions.
2. Test 1: coin, cancel. It is back in Idle and ends. It covers 2 transitions.
3. Test 2: coin, start, done. It adds the other 2 transitions.
4. So 2 tests are enough, and 1 test is not.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q24 · priority A

**FL-4.3.2 (K2)** Explain branch testing  
**Syllabus v4.0.1:** section 4.3.2, page 43  
**Why review:** New draft, not published

**Question:** A tool reports 100% branch coverage for the discount component. What does this mean?

| | Option | Explanation |
|---|---|---|
| ✅ A | Each conditional and each unconditional branch was executed at least once | Correct. The coverage items are all branches between the nodes of the control flow graph. |
| B | Each possible path through the component was executed once | Wrong. There can be more paths than branches, for example with loops. |
| C | Each requirement of the component has at least one passed test | Wrong. Branch coverage does not look at requirements. |
| D | Each statement was executed, but some decisions had only one result | Wrong. This can happen with 100% statement coverage, not with 100% branch coverage. |

**Main explanation:** Branch coverage is the number of executed branches ÷ all branches. 100% branch coverage also gives 100% statement coverage.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q25 · priority A

**FL-4.3.3 (K2)** Explain the value of white-box testing  
**Syllabus v4.0.1:** section 4.3.3, page 43  
**Why review:** New draft, not published

**Question:** A developer forgot an "else" case, so nothing happens for orders of $0. Why can white-box testing help here, although the specification does not mention orders of $0?

| | Option | Explanation |
|---|---|---|
| A | It uses the specification, so it shows all cases that the customer has in mind | Wrong. This is the black-box view, and the specification does not mention the case. |
| B | It can show the case only after the release of the component | Wrong. White-box testing is possible before the release. |
| ✅ C | It uses the structure of the code, so the missing way after the decision becomes visible | Correct. The false branch has to be tested, and then somebody must decide what should happen. |
| D | It needs no decision about the correct result of an order of $0 | Wrong. Somebody has to define the expected result. |

**Main explanation:** White-box testing takes the entire implementation into account. It can find defects even when the specification is vague, out of date or incomplete.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q26 · priority A

**FL-4.4.2 (K2)** Explain exploratory testing  
**Syllabus v4.0.1:** section 4.4.2, page 44  
**Why review:** New draft, not published

**Question:** Two testers explore a new chat function for 60 minutes. They have a charter and write notes. What typically happens after the session?

| | Option | Explanation |
|---|---|---|
| A | A walkthrough, where the author explains the code of the chat | Wrong. This is a review type. |
| B | A confirmation test, where they repeat each step of the session | Wrong. Confirmation testing checks a fix. It does not belong to the session. |
| ✅ C | A debriefing, where they discuss the results with the stakeholders | Correct. It is part of session-based testing. |
| D | A migration, where the notes become the new requirements | Wrong. Notes can give ideas, but they are not requirements. |

**Main explanation:** Session-based testing: a time box, a charter with objectives, notes on a session sheet, and a debriefing after the session.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q27 · priority A

**FL-4.5.1 (K2)** Explain how to write user stories in collaboration with developers and business representatives  
**Syllabus v4.0.1:** section 4.5.1, page 45  
**Why review:** New draft, not published

**Question:** A product owner wants to write the user stories alone and send them to the team. Why should testers take part in the writing?

| | Option | Explanation |
|---|---|---|
| A | The stories need detailed test scripts before the team can discuss them | Wrong. Test scripts come later. The conversation comes first. |
| B | The testers approve the price and the date of each story | Wrong. This is not the task of the testers. |
| C | The testers write the stories alone, so that they stay independent | Wrong. Writing together is the idea of this approach. |
| ✅ D | The team needs the views of the business, the development and the testing | Correct. Together they reach a shared vision of what will be delivered. |

**Main explanation:** Collaborative user story writing can use brainstorming or mind mapping. It lets the team see the story from three perspectives: business, development and testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q28 · priority A

**FL-4.5.2 (K2)** Classify the different options for writing acceptance criteria  
**Syllabus v4.0.1:** section 4.5.2, page 45–46  
**Why review:** New draft, not published

**Question:** Before the sprint starts, a team writes acceptance criteria for a story about refunds. Which statement about these criteria is correct?

| | Option | Explanation |
|---|---|---|
| A | They replace the conversation about the user story | Wrong. They are the result of the conversation. |
| B | They must be written in the form Given/When/Then | Wrong. The team can also use the rule-oriented format or its own clear format. |
| ✅ C | They can describe positive and negative scenarios | Correct. They define what must happen, also in cases of errors. |
| D | They are written after the story has been accepted | Wrong. The team needs them before, to decide if the story can be accepted. |

**Main explanation:** Acceptance criteria define the scope of a story, create consensus, describe positive and negative scenarios, and are a basis for acceptance tests and planning.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q29 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** A team uses ATDD for the story in the table. It already has these tests: book a third class this week, book a full class, cancel 5 hours before the start. Which test should it add to check the limit in AC1 with a negative example?

*Story: As a member, I want to book gym classes, so that I can plan my week*

| Criterion | Text |
|---|---|
| AC1 | A member can book up to 3 classes in one week |
| AC2 | For a full class, the app offers the waiting list |
| AC3 | A member can cancel until 2 hours before the start |

| | Option | Explanation |
|---|---|---|
| A | Book two classes at the same time: the app shows both classes | Wrong. The criteria do not say anything about this. |
| ✅ B | Book a fourth class in the same week: the app refuses the booking | Correct. It tests what must not be possible. |
| C | Book a second class in the same week: the app accepts the booking | Wrong. This is another positive example for AC1. |
| D | Cancel 1 hour before the start: the app refuses the cancellation | Wrong. This is a negative example, but for AC3. |

**Main explanation:** After positive tests, teams typically add negative tests. They show what happens when a rule is broken.

**Step by step:**

1. AC1 has the limit: 3 classes.
2. The third class is the positive example, and it exists already.
3. The negative example is one more than the limit: a fourth class.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q30 · priority A

**FL-5.1.6 (K1)** Recall the concepts of the test pyramid  
**Syllabus v4.0.1:** section 5.1.6, page 50–51  
**Why review:** New draft, not published

**Question:** What does the test pyramid show?

| | Option | Explanation |
|---|---|---|
| A | Different defects have different priorities, and critical ones are at the top | Wrong. The pyramid is not about defects. |
| ✅ B | Different tests have different sizes, and the team needs more of the small ones | Correct. Small tests are at the bottom, and large end-to-end tests are at the top. |
| C | Different testers have different levels, and the manager is at the top | Wrong. The pyramid is about tests, not about people. |
| D | Different projects need the same number of tests in each layer | Wrong. The layers have different numbers of tests. |

**Main explanation:** The test pyramid supports the team in test automation and in the allocation of the test effort.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q31 · priority A

**FL-5.1.3 (K2)** Compare and contrast entry criteria and exit criteria  
**Syllabus v4.0.1:** section 5.1.3, page 49  
**Why review:** New draft, not published

**Question:** A tester wants to start system testing, but the test data and the test environment are not ready. What is the most likely result if the team ignores these entry criteria?

| | Option | Explanation |
|---|---|---|
| ✅ A | The work becomes harder, slower, more expensive and riskier | Correct. This is why entry criteria are defined. |
| B | The exit criteria become easier to reach | Wrong. Without data and environment, it is harder to reach them. |
| C | The open points become part of the Definition of Done | Wrong. They belong to the conditions for the start. |
| D | The testing changes from dynamic to static testing | Wrong. Missing data does not change the type of testing. |

**Main explanation:** Entry criteria define the preconditions for an activity: resources, testware and the initial quality of the test object.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q32 · priority A

**FL-5.2.3 (K2)** Explain how product risk analysis may influence thoroughness and test scope  
**Syllabus v4.0.1:** section 5.2.3, page 52–53  
**Why review:** New draft, not published

**Question:** A product risk analysis says: a wrong medicine dose is unlikely, but its impact is very high. How should this influence the testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | Use thorough techniques and a high coverage for the dose calculation | Correct. The risk level depends on both factors, and the impact is very high. |
| B | Use the same coverage for each part of the product | Wrong. The results should influence the thoroughness and the scope. |
| C | Test the dose calculation last, because a problem is unlikely | Wrong. High-risk areas should be tested early. |
| D | Leave out the dose calculation, because a problem is unlikely | Wrong. The impact is too high for this. |

**Main explanation:** The results of the risk analysis influence the scope, the levels and types, the techniques and coverage, the effort and the order of the tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q33 · priority A

**FL-5.2.4 (K2)** Explain what measures can be taken in response to analyzed product risks  
**Syllabus v4.0.1:** section 5.2.4, page 53  
**Why review:** New draft, not published

**Question:** A new payment service has a high risk of wrong amounts. Which TWO actions are risk MITIGATION by testing? Select TWO options.

| | Option | Explanation |
|---|---|---|
| A | Prepare a plan to switch back to the old service | Wrong. This is a contingency plan. |
| ✅ B | Ask an independent team to test the calculation of the amounts | Correct. A suitable level of independence is a mitigation by testing. |
| C | Buy insurance that pays for wrong amounts | Wrong. This is risk transfer. |
| D | Write down that the team accepts the risk | Wrong. This is risk acceptance. |
| ✅ E | Apply boundary value analysis with a high coverage to the amounts | Correct. A suitable technique and coverage lower the risk. |

**Main explanation:** Possible responses: mitigation, acceptance, transfer and a contingency plan. Testing is one way of mitigation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q34 · priority A

**FL-5.3.3 (K2)** Exemplify how to communicate the status of testing  
**Syllabus v4.0.1:** section 5.3.3, page 55  
**Why review:** New draft, not published

**Question:** A project lead wants to see the test status at any time, without asking the testers. What fits BEST?

| | Option | Explanation |
|---|---|---|
| A | A meeting at the end of each month with all testers | Wrong. The status would be old for most of the month. |
| B | A completion report that is written after the release | Wrong. It comes too late for a current status. |
| C | A daily email with the complete log of all tests | Wrong. The lead would have to search for the status in the log. |
| ✅ D | A dashboard with current results from the CI/CD pipeline | Correct. It is always up to date, and everyone can open it. |

**Main explanation:** Ways to communicate: talks, dashboards, electronic channels, online documentation and formal reports. The best choice depends on the needs of the stakeholders.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q35 · priority A

**FL-5.1.7 (K2)** Summarize the testing quadrants and their relationships with test levels and test types  
**Syllabus v4.0.1:** section 5.1.7, page 51  
**Why review:** New draft, not published

**Question:** Where does usability testing with real users belong in the testing quadrants?

| | Option | Explanation |
|---|---|---|
| ✅ A | Q3, because it is business facing and critiques the product | Correct. It is often done by hand, from the view of the users. |
| B | Q4, because all non-functional tests are in this quadrant | Wrong. Usability testing is the exception. |
| C | Q2, because users help the team to write the code | Wrong. Q2 supports the team with examples and functional tests. |
| D | Q1, because real users work with components | Wrong. Component tests are technology facing and support the team. |

**Main explanation:** Q4 contains smoke tests and non-functional tests, except usability tests. Exploratory, usability and user acceptance tests are in Q3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q36 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** In earlier projects, testing always used the same share of the TOTAL effort. Development was the only other work. The new project needs 520 person-hours of DEVELOPMENT. What is the estimated test effort?

*Earlier projects (person-hours)*

| Project | Total effort | Testing |
|---|---|---|
| A | 500 | 100 |
| B | 800 | 160 |

| | Option | Explanation |
|---|---|---|
| A | 104 person-hours | Wrong. This is 20% of the development effort. The 20% belong to the total effort. |
| ✅ B | 130 person-hours | Correct. Development is 80% of the total: 520 ÷ 80 × 20 = 130. |
| C | 416 person-hours | Wrong. This is 80% of 520. The 520 hours are already the 80%. |
| D | 650 person-hours | Wrong. This is the total effort, not the test effort. |

**Main explanation:** Check first what a ratio is about. Here 20% of the total is testing, so the ratio of development to testing is 80:20, or 4:1.

**Step by step:**

1. Share of testing: 100 ÷ 500 = 20%, and 160 ÷ 800 = 20%.
2. So development is 80% of the total effort.
3. 1% of the total is 520 ÷ 80 = 6.5 person-hours.
4. Testing: 6.5 × 20 = 130 person-hours.

Calculation: 520 ÷ 80 × 20 = 130

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q37 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** A team orders its tests by ADDITIONAL coverage. An X shows that a test covers a branch. Which test runs as the THIRD one?

*Branches covered by each test*

| Test | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 |
|---|---|---|---|---|---|---|---|---|
| T1 | X | X | X |  |  |  |  |  |
| T2 |  |  | X | X | X | X | X |  |
| T3 |  |  |  |  |  |  | X | X |
| T4 |  |  |  | X | X | X |  |  |

| | Option | Explanation |
|---|---|---|
| A | T1 | Wrong. T1 is the second one. After T2, it adds two new branches. |
| B | T2 | Wrong. T2 covers the most branches, so it is the first one. |
| ✅ C | T3 | Correct. After T2 and T1, only B8 is open, and T3 covers it. |
| D | T4 | Wrong. T4 covers three branches, but T2 has already covered all of them. It is the last one. |

**Main explanation:** First comes the test with the highest coverage. Then always the test that adds the most coverage that is not there yet.

**Step by step:**

1. T2 covers 5 branches: first.
2. Open: B1, B2 and B8. T1 adds 2, T3 adds 1, T4 adds 0. T1 is second.
3. Only B8 is open. T3 adds it: third.
4. T4 adds nothing and is last.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q38 · priority A

**FL-5.5.1 (K3)** Prepare a defect report  
**Syllabus v4.0.1:** section 5.5.1, page 56–57  
**Why review:** New draft, not published

**Question:** The start page shows an old company logo. All functions work. Tomorrow a large campaign with the new logo starts. Which values fit this defect report BEST?

| | Option | Explanation |
|---|---|---|
| A | Severity: high. Priority: low | Wrong. The effect on the use of the product is small, but the fix is urgent. |
| B | Severity: low. Priority: low | Wrong. The campaign starts tomorrow, so the fix cannot wait. |
| C | Severity: high. Priority: high | Wrong. The fix is urgent, but the functions of the product are not affected. |
| ✅ D | Severity: low. Priority: high | Correct. The functions are not affected, but it must be fixed before tomorrow. |

**Main explanation:** Severity is the degree of the impact on the interests of the stakeholders or on the requirements. Priority says how soon it should be fixed. They can be different.

**Step by step:**

1. Severity: which function is broken? None. So the severity is low.
2. Priority: how soon must it be fixed? Before tomorrow. So the priority is high.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q39 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A tester needs the same clean test environment many times each day. Which type of tool supports this MOST directly?

| | Option | Explanation |
|---|---|---|
| A | A static analysis tool | Wrong. It checks the code without running it. |
| B | A collaboration tool | Wrong. It supports the communication in the team. |
| C | A test management tool | Wrong. It manages requirements, tests and defects. |
| ✅ D | A containerization tool | Correct. It supports scalability and the standardization of deployments. |

**Main explanation:** Virtual machines and containerization tools support scalability and deployment standardization.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M2-Q40 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 60  
**Why review:** New draft, not published

**Question:** Which of these is a potential BENEFIT of test automation?

| | Option | Explanation |
|---|---|---|
| A | Scripts that are finished once and then stay unchanged | Wrong. Scripts need maintenance. Forgetting this is a risk. |
| B | A vendor that will support the tool for its whole life | Wrong. Nobody can promise this. Vendor problems are a risk. |
| ✅ C | Objective measures that are hard to calculate by hand | Correct. For example, the code coverage of a large system. |
| D | Full trust in the tool instead of critical thinking | Wrong. Relying on the tool too much is a risk. |

**Main explanation:** Potential benefits: saved time, fewer simple errors, objective measures, easier access to test information, faster feedback and more time for new tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
