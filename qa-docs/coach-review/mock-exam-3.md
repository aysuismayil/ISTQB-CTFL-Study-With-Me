# Coach review: Mock Exam 3

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### M3-Q01 · priority A

**FL-1.1.1 (K1)** Identify typical test objectives  
**Syllabus v4.0.1:** section 1.1.1, page 15  
**Why review:** New draft, not published

**Question:** Before a release, a team runs tests to see if the product works as its users expect. Which test objective is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Validating that the product works as the stakeholders expect | Correct. Validation asks if the product meets the needs of the users. |
| B | Improving the test process of the whole company | Wrong. This is a topic for test completion and retrospectives. |
| C | Finding the line in the code that causes a failure | Wrong. This is part of debugging. |
| D | Verifying that the code follows the coding rules of the team | Wrong. This would be a check against a rule, not against the expectations. |

**Main explanation:** Verification checks if the specified requirements are fulfilled. Validation checks if the product works as the users and stakeholders expect.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q02 · priority A

**FL-1.5.2 (K1)** Recall the advantages of the whole team approach  
**Syllabus v4.0.1:** section 1.5.2, page 22  
**Why review:** New draft, not published

**Question:** Why is the whole team approach not the best choice for each project?

| | Option | Explanation |
|---|---|---|
| A | Some projects have testers with good communication skills | Wrong. Good communication is an advantage for this approach. |
| B | Some projects need fast feedback from the business | Wrong. The approach supports fast communication. |
| C | Some projects use Agile development and short iterations | Wrong. The approach fits well to Agile development. |
| ✅ D | Some projects, such as medical devices, need more test independence | Correct. Close cooperation with the developers lowers the independence. |

**Main explanation:** The whole team approach improves the team dynamics and the communication. In some contexts, such as safety-critical systems, a high level of test independence may be necessary.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q03 · priority A

**FL-1.1.2 (K2)** Differentiate testing from debugging  
**Syllabus v4.0.1:** section 1.1.2, page 16  
**Why review:** New draft, not published

**Question:** The total in a shopping cart is wrong. Four things happen after that. Which one is debugging?

| | Option | Explanation |
|---|---|---|
| A | A tester writes a report about the wrong total | Wrong. This is part of testing and defect management. |
| B | A tester compares the displayed total with the expected total | Wrong. This is test execution. |
| ✅ C | A developer finds out why the total is wrong and changes the code | Correct. Debugging means finding, analyzing and fixing the cause. |
| D | A tester checks the total again after the change | Wrong. This is confirmation testing. |

**Main explanation:** Testing can trigger failures or find defects directly. Debugging is concerned with finding the causes of the failure, analyzing them and eliminating them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q04 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 17  
**Why review:** New draft, not published

**Question:** A team wants to follow the principle "Early testing saves time and money". Which decision fits BEST?

| | Option | Explanation |
|---|---|---|
| A | Write the test cases when all the code is finished | Wrong. This starts the test work late. Test design can begin earlier. |
| B | Start dynamic tests only when every document is approved | Wrong. This delays the tests. Static and dynamic testing should start as early as possible. |
| C | Run the whole regression suite on the last day | Wrong. This is at the end of the work, so a fix is expensive. |
| ✅ D | Review the requirements before the design starts | Correct. Defects that are removed early do not cause more defects in later work products. |

**Main explanation:** Static testing and dynamic testing should both start as early as possible.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q05 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New draft, not published

**Question:** A tester reads the story "Change my address" and writes: "To test: valid address, missing postal code, address in another country". Which activity is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Test analysis | Correct. It answers the question: what should be tested? |
| B | Test implementation | Wrong. It creates the testware that is needed for the execution. |
| C | Test design | Wrong. It answers the question: how should it be tested? It creates the test cases. |
| D | Test completion | Wrong. It collects results and experience at milestones. |

**Main explanation:** Test analysis examines the test basis, identifies testable features, and defines and prioritizes the test conditions.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q06 · priority A

**FL-1.4.3 (K2)** Differentiate the testware that supports the test activities  
**Syllabus v4.0.1:** section 1.4.3, page 20  
**Why review:** New draft, not published

**Question:** At the end of the day, a tester saves four files. Which work product belongs to test EXECUTION?

| | Option | Explanation |
|---|---|---|
| A | A list of coverage items for the address field | Wrong. It is created during test design. |
| B | A risk register with likelihood and impact | Wrong. It is created during test planning. |
| ✅ C | A test log with the date, the tester and the result of each test | Correct. It is created while the tests run. |
| D | A test execution schedule with the order of the tests | Wrong. It is created during test implementation. |

**Main explanation:** Test execution work products include test logs and defect reports.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q07 · priority A

**FL-1.4.5 (K2)** Compare the different roles in testing  
**Syllabus v4.0.1:** section 1.4.5, page 21  
**Why review:** New draft, not published

**Question:** An Agile team has no test manager of its own. What happens with the tasks of the test management role?

| | Option | Explanation |
|---|---|---|
| A | They are not needed, because Agile teams work without a plan | Wrong. Agile teams plan too, for example for each iteration. |
| B | They go to the developers, because testers only run the tests | Wrong. The roles do not depend on the job title, and testers do more than running tests. |
| C | They wait until the company has found a person for the role | Wrong. The tasks are needed now, and the team can take them over. |
| ✅ D | The team can do some of them, and others can be done outside the team | Correct. Tasks for several teams or the whole organization may be done by test managers outside the team. |

**Main explanation:** The way the test management role is carried out depends on the context. In Agile software development, the team may handle some of the tasks.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q08 · priority A

**FL-1.5.3 (K2)** Distinguish the benefits and drawbacks of independence of testing  
**Syllabus v4.0.1:** section 1.5.3, page 22–23  
**Why review:** New draft, not published

**Question:** The testers of a company work in a separate department. The developers say: "We do not need to check our code, the testers will find everything." Which drawback of independent testing is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | The developers lose the feeling of responsibility for quality | Correct. They rely on the testers. |
| B | The developers find the same defects as the testers | Wrong. The problem here is that the developers do not look for defects. |
| C | The testers cannot question the assumptions in the code | Wrong. Independent testers can do this well. This is a benefit. |
| D | The testers have the same biases as the developers | Wrong. Independent testers usually have other biases. This is a benefit. |

**Main explanation:** Possible drawbacks: isolation from the developers, a lack of cooperation, blame for delays, and developers who lose the sense of responsibility for quality.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q09 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New draft, not published

**Question:** A specification will be ready in two weeks. A first draft exists today. What should the testers do?

| | Option | Explanation |
|---|---|---|
| A | Run the system tests | Wrong. There is no system to run yet. |
| B | Wait for the final specification | Wrong. Defects in the draft would be found later, and fixing them would cost more. |
| C | Write the test completion report | Wrong. It is written when a stage is finished. |
| ✅ D | Review the draft now | Correct. Testers should take part in reviews as soon as drafts are available. |

**Main explanation:** Early reviews of drafts support shift left. They make it possible to find defects early and to start the test analysis sooner.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q10 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New draft, not published

**Question:** Which statement about behavior-driven development (BDD) is correct?

| | Option | Explanation |
|---|---|---|
| ✅ A | The desired behavior is written in simple language that stakeholders understand | Correct. Often the form Given/When/Then is used. |
| B | The tests are written by users after they have worked with the product | Wrong. BDD writes the behavior before the code. |
| C | The behavior of users is recorded with a tool in production | Wrong. This is not a test-first approach. |
| D | The tests are written by developers only and cover single functions | Wrong. This is closer to TDD. |

**Main explanation:** In BDD, test cases are written in a simple form of natural language. They are then translated automatically into executable tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q11 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New draft, not published

**Question:** A team has no retrospectives, because it "needs the time for testing". Which benefit for the testing does it miss?

| | Option | Explanation |
|---|---|---|
| A | A formal approval of the next release by the customer | Wrong. A retrospective does not approve a release. |
| ✅ B | Ideas that make the next tests more effective and efficient | Correct. The team learns from its work and can use process improvements. |
| C | A replacement for the regression tests of the next release | Wrong. Regression tests are still needed. |
| D | A list of the people who have caused the most defects | Wrong. A retrospective looks for improvements, not for guilty people. |

**Main explanation:** Benefits of retrospectives for testing include more effective and efficient tests, better testware, team learning, a better test basis and better cooperation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q12 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New draft, not published

**Question:** A team wants to apply shift left. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| ✅ A | It can need more effort at the beginning, but it can save effort later | Correct. Training, time and cost may be higher in early phases. |
| B | It means that developers do the work of the testers | Wrong. Shift left is about time, not about roles. |
| C | It works only if the whole test set is automated | Wrong. Reviews of specifications need no automation. |
| D | It means that the testing at the end of the lifecycle is left out | Wrong. Later testing is still needed. |

**Main explanation:** Shift left means doing testing earlier. Testing later in the lifecycle should not be neglected.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q13 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New draft, not published

**Question:** A team tests a delivery app. Which test checks a NON-functional characteristic?

| | Option | Explanation |
|---|---|---|
| A | The app shows an error when the postal code is missing | Wrong. This is about what the app does. |
| ✅ B | The app still works after it has been open for 48 hours | Correct. This is about reliability: how well the system behaves over time. |
| C | The app sends an email after an order | Wrong. This is about what the app does. |
| D | The app calculates the delivery price for three countries | Wrong. This is about what the app does. |

**Main explanation:** Functional testing checks "what" the test object should do. Non-functional testing checks "how well" it behaves, for example performance, security, usability and reliability.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q14 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New draft, not published

**Question:** A company plans a small change in a large, old system that handles salaries. What should influence the scope of the maintenance testing?

| | Option | Explanation |
|---|---|---|
| A | The number of testers who know the system from the beginning | Wrong. This can be a constraint, but it does not define the needed scope. |
| ✅ B | The risk of the change, the size of the system and the size of the change | Correct. These three factors decide how much testing is needed. |
| C | The size of the change only, because the change is small | Wrong. A small change can have a large effect in a large system. |
| D | The age of the system only, because old systems are stable | Wrong. Age alone does not decide the scope. |

**Main explanation:** The scope of maintenance testing typically depends on the degree of risk of the change, the size of the existing system and the size of the change.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q15 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New draft, not published

**Question:** Which task belongs to the AUTHOR in a review?

| | Option | Explanation |
|---|---|---|
| A | Write down the anomalies and the decisions in the meeting | Wrong. This is the task of the scribe. |
| B | Decide which work products of the project will be reviewed | Wrong. This is the task of the manager. |
| C | Take the overall responsibility and organize the review | Wrong. This is the task of the review leader. |
| ✅ D | Create the work product and fix the defects that were found | Correct. The author makes the corrections. |

**Main explanation:** The author creates and fixes the work product under review.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q16 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New draft, not published

**Question:** Which of these is a success factor for reviews?

| | Option | Explanation |
|---|---|---|
| A | The reviewers see the work product for the first time in the meeting | Wrong. They need enough time to prepare. |
| ✅ B | Reviews are a normal part of the culture of the organization | Correct. This supports learning and process improvement. |
| C | Reviews are done only when there is time left at the end | Wrong. Early reviews are more useful. |
| D | Each review uses the same type for a fair comparison | Wrong. The type should fit the objectives and the work product. |

**Main explanation:** Making reviews part of the organization's culture promotes learning and process improvement.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q17 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New draft, not published

**Question:** A team reviews its user stories with the product owner. Besides the defects that they find, what is a benefit of this static testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | The participants agree on what the requirements really mean | Correct. Communication between the stakeholders improves. |
| B | The participants can skip the acceptance tests of the stories | Wrong. Acceptance testing is still needed. |
| C | The participants get a measure of the branch coverage | Wrong. This needs executed code. |
| D | The participants see how fast the stories run on a phone | Wrong. This needs running software. |

**Main explanation:** Static testing can verify the documented requirements, make sure that they describe the actual needs, create a shared understanding and improve communication.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q18 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New draft, not published

**Question:** Match each review (1–4) with its type (A–D).  
1. The author shows a design to new colleagues and explains it  
2. A colleague looks at ten lines of code, without a process or a report  
3. Experts with a moderator decide which technical solution is better  
4. A formal review with metrics, to find as many defects as possible  
A. Informal review  
B. Walkthrough  
C. Technical review  
D. Inspection

| | Option | Explanation |
|---|---|---|
| ✅ A | 1B, 2A, 3C, 4D | Correct. Led by the author (1), no process (2), experts decide (3), most formal (4). |
| B | 1A, 2B, 3C, 4D | Wrong. A review led by the author (1) is a walkthrough. No process (2) means informal. |
| C | 1C, 2A, 3B, 4D | Wrong. In (1), the author leads. In (3), qualified reviewers and a moderator work on a technical problem. |
| D | 1B, 2A, 3D, 4C | Wrong. Experts who decide on a technical problem (3) are typical for a technical review. |

**Main explanation:** The types differ in their level of formality and in their main objectives. One work product can be reviewed with more than one type.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q19 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A phone number field accepts exactly 10 characters, and all of them must be digits. The tester divides the input in two independent ways, as the table shows. Each input belongs to one partition for the length and to one partition for the characters. Two tests exist: "5551234567" and "55512". Which TWO inputs cover a partition that has no test yet? Select TWO options.

*Partitions of the phone number field*

| Input property | Valid partition | Invalid partitions |
|---|---|---|
| Length | Exactly 10 characters | Fewer than 10 characters; more than 10 characters |
| Characters | Only digits | At least one character that is not a digit |

| | Option | Explanation |
|---|---|---|
| A | 9876543210 | Wrong. 10 characters, only digits. Both partitions already have a test. |
| B | 123 | Wrong. 3 characters, only digits. Both partitions already have a test. |
| C | 5550000000 | Wrong. 10 characters, only digits. Both partitions already have a test. |
| ✅ D | 555123456789 | Correct. 12 characters, so it covers "more than 10 characters". |
| ✅ E | 55512A4567 | Correct. 10 characters, and one of them is a letter. It covers "at least one character that is not a digit". |

**Main explanation:** Each input property has its own partitions. Check both properties for each input.

**Step by step:**

1. "5551234567" covers "exactly 10 characters" and "only digits".
2. "55512" covers "fewer than 10 characters" and "only digits".
3. Still open: "more than 10 characters" and "at least one character that is not a digit".
4. Find the inputs that belong to one of these two partitions.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q20 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** Orders of 10 to 100 items get a discount. The developer wrote: if items >= 10 and items < 100. Which test value of the 2-value boundary value analysis shows the defect?

| | Option | Explanation |
|---|---|---|
| A | 9 | Wrong. No discount is expected, and the code gives none. |
| B | 10 | Wrong. A discount is expected, and the code gives it. |
| ✅ C | 100 | Correct. A discount is expected, but the code gives none, because 100 is not smaller than 100. |
| D | 101 | Wrong. No discount is expected, and the code gives none. |

**Main explanation:** Wrong comparison operators are typical defects at boundaries. Compare the expected result with the result of the code for each value.

**Step by step:**

1. The 2-value items are 9, 10, 100 and 101.
2. Expected: no, yes, yes, no.
3. Code: no, yes, no, no.
4. The results differ for 100.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q21 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A decision table has three conditions. Each one is true or false. If "Account is blocked" is true, the other two conditions are not relevant, and these rules are merged into one. How many rules does the table have now?

| | Option | Explanation |
|---|---|---|
| A | 4 | Wrong. These are only the rules for accounts that are not blocked. |
| ✅ B | 5 | Correct. Four rules for accounts that are not blocked, and one merged rule. |
| C | 7 | Wrong. This removes only one rule. Four rules are merged into one. |
| D | 8 | Wrong. This is the full table before merging. |

**Main explanation:** Rules can be merged when some conditions have no effect on the result. A dash shows that the condition is not relevant.

**Step by step:**

1. Full table: 2 × 2 × 2 = 8 rules.
2. In half of them, 4 rules, the account is blocked.
3. These 4 rules become 1: 8 − 4 + 1 = 5.

Calculation: 2 × 2 × 2 - 4 + 1 = 5

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q22 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** A cash machine counts wrong PINs. When a card is inserted, the counter starts at 0. The first and the second wrong PIN are the event "wrong". The third wrong PIN is the event "third wrong". Each test starts in the state Waiting. A tester has run one test: insert, wrong, correct, eject. Which additional test completes 100% valid transitions coverage?

*State transition diagram of a cash machine. Start: Waiting*

| From | Event | To |
|---|---|---|
| Waiting | insert | PIN |
| PIN | wrong | PIN |
| PIN | correct | Menu |
| PIN | third wrong | Blocked |
| Menu | eject | Waiting |

| | Option | Explanation |
|---|---|---|
| A | insert, correct, eject | Wrong. These transitions are covered. The way to Blocked is still missing. |
| ✅ B | insert, wrong, wrong, third wrong | Correct. After two wrong PINs, the third one uses the last open transition, from PIN to Blocked. |
| C | insert, wrong, wrong, correct | Wrong. The third PIN is correct, so the machine opens the menu. The way to Blocked is still missing. |
| D | insert, third wrong | Wrong. This is not possible. After "insert" the counter is 0, so the first wrong PIN is the event "wrong". |

**Main explanation:** First find the arrow that no test has used. Then find a possible way to it. Here the counter decides when "third wrong" can happen.

**Step by step:**

1. The diagram has 5 valid transitions.
2. The first test covers 4: insert, wrong, correct and eject.
3. Open: "third wrong", from PIN to Blocked.
4. The counter starts at 0, so two "wrong" events must come first: insert, wrong, wrong, third wrong.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q23 · priority A

**FL-4.3.1 (K2)** Explain statement testing  
**Syllabus v4.0.1:** section 4.3.1, page 42  
**Why review:** New draft, not published

**Question:** The tests use the values 40 and 90 for "points". What is the statement coverage?

*Code (only executable statements have a number)*

| Line | Code |
|---|---|
| 1 | read points |
| 2 | if points < 50 then |
| 3 |     print "Try again" |
| 4 | else if points < 80 then |
| 5 |     print "Good" |
| 6 | else print "Very good" |

| | Option | Explanation |
|---|---|---|
| A | 50% | Wrong. Two of the three print lines run, but lines 1, 2 and 4 run too. |
| B | 67% | Wrong. This is 2 of 3 outcomes. Statement coverage counts executed statements. |
| ✅ C | 83% | Correct. 5 of 6 statements run. Line 5 is never executed. |
| D | 100% | Wrong. Line 5 needs a value from 50 to 79. |

**Main explanation:** Follow the code for each value and mark the lines that run. "else" is not an executable statement and has no line number here.

**Step by step:**

1. 40: lines 1, 2 and 3.
2. 90: lines 1, 2, 4 and 6.
3. Together: 1, 2, 3, 4 and 6. That is 5 of 6.
4. 5 ÷ 6 × 100 = 83%.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q24 · priority A

**FL-4.3.2 (K2)** Explain branch testing  
**Syllabus v4.0.1:** section 4.3.2, page 43  
**Why review:** New draft, not published

**Question:** Two testers work on the same component. Ada's tests execute all statements. Bo's tests execute all branches. What follows from this?

| | Option | Explanation |
|---|---|---|
| A | Ada's tests execute more statements than Bo's | Wrong. Both have executed all statements. |
| B | Bo's tests find all defects of the component | Wrong. No coverage can guarantee this. |
| C | Ada's tests also execute all branches | Wrong. A false branch without statements could be missing. |
| ✅ D | Bo's tests also execute all statements | Correct. Branch coverage subsumes statement coverage. |

**Main explanation:** Any set of test cases that reaches 100% branch coverage also reaches 100% statement coverage, but not the other way around.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q25 · priority A

**FL-4.1.1 (K2)** Distinguish black-box test techniques, white-box test techniques and experience-based test techniques  
**Syllabus v4.0.1:** section 4.1.1, page 39  
**Why review:** New draft, not published

**Question:** A team gets an old travel app without any documents, and it has no access to the code. One tester has tested similar apps for years. Which test techniques can she use at once?

| | Option | Explanation |
|---|---|---|
| A | White-box techniques, because they do not need the code | Wrong. White-box techniques are based on the internal structure, so they need it. |
| ✅ B | Experience-based techniques, because they use what testers know | Correct. The knowledge and experience of the tester are the basis for the tests. |
| C | Black-box techniques, because they show the structure of the code | Wrong. Black-box techniques are based on the specified behavior, not on the structure. |
| D | No techniques, because each one needs a written specification | Wrong. Experience-based techniques can be used without a written specification. |

**Main explanation:** Experience-based test techniques use the knowledge and experience of testers. How well they work depends on the skills of the tester.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q26 · priority A

**FL-4.4.2 (K2)** Explain exploratory testing  
**Syllabus v4.0.1:** section 4.4.2, page 44  
**Why review:** New draft, not published

**Question:** A new team member asks how exploratory testing differs from tests with a script. What is typical for exploratory testing?

| | Option | Explanation |
|---|---|---|
| A | Each step and expected result is written down before the test | Wrong. This is typical for scripted testing. |
| B | The tests are created from the structure of the code | Wrong. This is typical for white-box testing. |
| C | The same steps are repeated in each session for comparison | Wrong. The tester decides on the next step during the session. |
| ✅ D | Designing, running and evaluating tests happen at the same time | Correct. The tester learns about the product during this work. |

**Main explanation:** Exploratory testing is used to learn more about the test object, to explore it more deeply, and to create tests for untested areas.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q27 · priority A

**FL-4.4.3 (K2)** Explain checklist-based testing  
**Syllabus v4.0.1:** section 4.4.3, page 44–45  
**Why review:** New draft, not published

**Question:** A tester wants to write a checklist for accessibility checks. Which item should she LEAVE OUT, because a tool can do it better?

| | Option | Explanation |
|---|---|---|
| ✅ A | Does each image have a description field in the HTML code? | Correct. A tool can check this automatically for all pages. |
| B | Is the order of the page easy to follow with a screen reader? | Wrong. This needs a person who listens and understands. |
| C | Are the error messages easy to understand? | Wrong. This needs human judgment. |
| D | Is the description of each image helpful for a blind user? | Wrong. This needs human judgment. |

**Main explanation:** Checklists should not contain items that can be checked automatically. They are useful for conditions that need a person.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q28 · priority A

**FL-4.5.1 (K2)** Explain how to write user stories in collaboration with developers and business representatives  
**Syllabus v4.0.1:** section 4.5.1, page 45  
**Why review:** New draft, not published

**Question:** A story is so big that the team needs three sprints for it, and nobody can estimate it. Which INVEST properties does it break?

| | Option | Explanation |
|---|---|---|
| A | Negotiable and testable | Wrong. The details can still be discussed and tested. |
| B | Independent and valuable | Wrong. The story can still be independent and have a value. |
| ✅ C | Small and estimable | Correct. The story should be split into smaller stories that the team can estimate. |
| D | Valuable and testable | Wrong. The size is the problem, not the value or the tests. |

**Main explanation:** INVEST: independent, negotiable, valuable, estimable, small and testable.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q29 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** Before the sprint, the product owner, a developer and a tester write examples for the parking app. Which example has the correct expected result?

*Story: As a driver, I want a reminder, so that I do not get a ticket*

| Criterion | Text |
|---|---|
| AC1 | The app sends a reminder 10 minutes before the parking time ends |
| AC2 | No reminder if the parking time is shorter than 15 minutes |
| AC3 | The driver can turn the reminder off |

| | Option | Explanation |
|---|---|---|
| A | Parking from 12:00 to 13:00, reminder off: a message at 12:50 | Wrong. The reminder is off, so AC3 says: no message. |
| B | Parking from 12:00 to 12:10, reminder on: a message at 12:00 | Wrong. The parking is shorter than 15 minutes, so AC2 says: no reminder. |
| ✅ C | Parking from 12:00 to 13:00, reminder on: a message at 12:50 | Correct. AC1: 10 minutes before the end. |
| D | Parking from 12:00 to 12:30, reminder on: no message | Wrong. 30 minutes are more than 15, so AC1 says: a message at 12:20. |

**Main explanation:** Use the criteria one by one for each example. First check if a reminder is sent at all, and then the time.

**Step by step:**

1. Is the reminder on? If not, no message (AC3).
2. Is the parking time 15 minutes or more? If not, no message (AC2).
3. Then the message comes 10 minutes before the end (AC1).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q30 · priority A

**FL-5.3.1 (K1)** Recall metrics used for testing  
**Syllabus v4.0.1:** section 5.3.1, page 54  
**Why review:** New draft, not published

**Question:** Which metric describes DEFECTS?

| | Option | Explanation |
|---|---|---|
| A | Residual risk level | Wrong. This is a risk metric. |
| B | Test case preparation progress | Wrong. This is a test progress metric. |
| C | Requirements coverage | Wrong. This is a coverage metric. |
| ✅ D | Defect detection percentage | Correct. It belongs to the defect metrics, together with the number, priority and density of defects. |

**Main explanation:** Groups of metrics: project progress, test progress, product quality, defects, risk, coverage and cost.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q31 · priority A

**FL-5.1.3 (K2)** Compare and contrast entry criteria and exit criteria  
**Syllabus v4.0.1:** section 5.1.3, page 49  
**Why review:** New draft, not published

**Question:** Which TWO are typical EXIT criteria for a test level? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | The planned coverage of the requirements has been reached | Correct. This measures the thoroughness of the testing. |
| B | The smoke tests of the new build have passed | Wrong. This is a typical entry criterion. |
| C | The test cases have been written and reviewed | Wrong. This is a typical entry criterion for test execution. |
| D | The testers have access to the test environment | Wrong. This is needed before the testing starts. |
| ✅ E | The number of open defects is below the agreed limit | Correct. This is a typical measure for the end of a test level. |

**Main explanation:** Exit criteria define what must be achieved to declare an activity completed. Entry criteria define what is needed to start.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q32 · priority A

**FL-5.1.7 (K2)** Summarize the testing quadrants and their relationships with test levels and test types  
**Syllabus v4.0.1:** section 5.1.7, page 51  
**Why review:** New draft, not published

**Question:** A team measures the response time of its app with a tool and looks for security problems. Which testing quadrant do these tests belong to?

| | Option | Explanation |
|---|---|---|
| A | Q1 | Wrong. Technology facing, but it supports the team, for example component tests. |
| B | Q2 | Wrong. Business facing and supports the team, for example tests of user stories. |
| C | Q3 | Wrong. Business facing and critiques the product, for example usability tests. |
| ✅ D | Q4 | Correct. Technology facing, and the tests critique the product. Most non-functional tests are here. |

**Main explanation:** Q4 contains smoke tests and non-functional tests, except usability tests. They are often automated.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q33 · priority A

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

### M3-Q34 · priority A

**FL-5.3.2 (K2)** Summarize the purposes, content, and audiences for test reports  
**Syllabus v4.0.1:** section 5.3.2, page 54–55  
**Why review:** New draft, not published

**Question:** Two reports are on the table. Report 1 was written on Friday and lists this week's progress, one problem with the environment and the plan for next week. Report 2 was written after system testing and lists the remaining risks and the lessons learned. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | Both are test completion reports, because both describe results | Wrong. Report 1 describes one week of testing that continues. |
| B | Report 1 is a test completion report, and Report 2 is a test progress report | Wrong. "Next week" shows that testing in Report 1 is still running. |
| C | Both are test progress reports, because both contain risks | Wrong. Both kinds of reports can contain risks. Report 2 is about a finished level. |
| ✅ D | Report 1 is a test progress report, and Report 2 is a test completion report | Correct. One is for the ongoing control, the other one summarizes a finished stage. |

**Main explanation:** Progress reports are regular and support the control of testing. Completion reports are written when a project, a test level or a test type is complete.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q35 · priority A

**FL-5.4.1 (K2)** Summarize how configuration management supports testing  
**Syllabus v4.0.1:** section 5.4.1, page 56  
**Why review:** New draft, not published

**Question:** The tests passed yesterday and fail today. Nobody knows if the code, the test data or the environment has changed. Which support is missing?

| | Option | Explanation |
|---|---|---|
| A | Test estimation | Wrong. It calculates the effort for testing. |
| B | Defect management | Wrong. It handles problems after they are reported. It does not track versions of test data. |
| C | Risk management | Wrong. It identifies and controls risks. It does not record versions. |
| ✅ D | Configuration management | Correct. It would show the versions of all these items and the changes between them. |

**Main explanation:** Configuration management keeps a record of changed configuration items. It is possible to go back to a previous baseline to reproduce earlier test results.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q36 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** A team uses the average test effort per story point from its finished sprints. The next sprint has 30 story points. What is the estimated test effort?

*Finished sprints*

| Sprint | Story points | Test effort (hours) |
|---|---|---|
| 1 | 20 | 30 |
| 2 | 24 | 36 |

| | Option | Explanation |
|---|---|---|
| A | 33 hours | Wrong. This is the average of 30 and 36 hours. The next sprint is larger. |
| B | 42 hours | Wrong. This adds 6 hours to the last sprint, but the number of points also grows more. |
| ✅ C | 45 hours | Correct. 1.5 hours per point × 30 points. |
| D | 60 hours | Wrong. This uses 2 hours per point. The data shows 1.5. |

**Main explanation:** Extrapolation uses measurements from the current project to predict the remaining work.

**Step by step:**

1. Sprint 1: 30 ÷ 20 = 1.5 hours per point.
2. Sprint 2: 36 ÷ 24 = 1.5 hours per point.
3. Next sprint: 30 × 1.5 = 45 hours.

Calculation: (30 + 36) ÷ (20 + 24) × 30 = 45

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q37 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** Tests for more important requirements should run as early as possible. T1 can run only after T3. Which order is correct?

*Test cases (1 = most important requirement)*

| Test case | Importance | Can run only after |
|---|---|---|
| T1 | 2 | T3 |
| T2 | 1 |  |
| T3 | 4 |  |
| T4 | 3 |  |
| T5 | 5 |  |

| | Option | Explanation |
|---|---|---|
| A | T2, T1, T4, T3, T5 | Wrong. T1 cannot run before T3. |
| B | T2, T4, T3, T1, T5 | Wrong. T1 is more important than T4. So T3 and T1 should run before T4. |
| ✅ C | T2, T3, T1, T4, T5 | Correct. T3 runs before its turn, because the more important test T1 needs it. |
| D | T3, T1, T2, T4, T5 | Wrong. T2 is the most important test, and it has no dependency. It runs first. |

**Main explanation:** Requirements-based prioritization starts with the most important requirements. A dependency can move a less important test forward.

**Step by step:**

1. T2 is the most important one and can run at once.
2. Next is T1, but it needs T3. So T3, then T1.
3. Then T4 (3) and T5 (5).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q38 · priority A

**FL-5.5.1 (K3)** Prepare a defect report  
**Syllabus v4.0.1:** section 5.5.1, page 56–57  
**Why review:** New draft, not published

**Question:** A test lead checks the defect report in the table before it goes to the developers. Which sentence should be REMOVED?

*Defect report BUG-58*

| Field | Content |
|---|---|
| Title | Total is wrong after an item is removed from the cart |
| Environment | Chrome 130, Windows 11, test server 2 |
| Steps | Cart with 2 items, item A removed |
| Expected result | The total contains only the price of item B |
| Actual result | The total still contains the price of item A |
| Comment | The developer of the cart did not test the code |

| | Option | Explanation |
|---|---|---|
| ✅ A | "The developer of the cart did not test the code" | Correct. It blames a person and does not help to solve the problem. |
| B | "The total still contains the price of item A" | Wrong. It is the actual result. |
| C | "The total contains only the price of item B" | Wrong. It is the expected result. |
| D | "Cart with 2 items, item A removed" | Wrong. It describes the action that leads to the problem. |

**Main explanation:** A defect report should contain facts that help to reproduce and solve the problem. It should be neutral.

**Step by step:**

1. Check each field: does it help to understand or reproduce the problem?
2. Steps, expected result and actual result are needed.
3. The comment is an opinion about a person.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q39 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** Testers in three cities want to discuss test results and share notes during the day. Which type of tool supports this MOST directly?

| | Option | Explanation |
|---|---|---|
| A | Test design tool | Wrong. It helps to create test cases and test data. |
| ✅ B | Collaboration tool | Correct. It supports the communication between people. |
| C | Static testing tool | Wrong. It supports reviews and static analysis of work products. |
| D | Test execution tool | Wrong. It runs tests and compares results. |

**Main explanation:** Collaboration tools facilitate communication. They are part of the test tools, although they do not run tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M3-Q40 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 60  
**Why review:** New draft, not published

**Question:** A team expects that a new tool will find all defects after one day of training. Which risk of test automation is this?

| | Option | Explanation |
|---|---|---|
| A | Failure to follow safety standards | Wrong. The scenario does not say anything about standards. |
| ✅ B | Unrealistic expectations about the benefits of the tool | Correct. This includes its functions and how easy it is to use. |
| C | Poor compatibility with the development platform | Wrong. The scenario does not say anything about the platform. |
| D | Dependence on the vendor of the tool | Wrong. The scenario does not say anything about the vendor. |

**Main explanation:** Unrealistic expectations about the benefits of a tool, including functionality and ease of use, are a typical risk.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
