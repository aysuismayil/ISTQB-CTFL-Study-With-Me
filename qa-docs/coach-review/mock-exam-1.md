# Coach review: Mock Exam 1

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### M1-Q01 · priority A

**FL-1.1.1 (K1)** Identify typical test objectives  
**Syllabus v4.0.1:** section 1.1.1, page 15  
**Why review:** New draft, not published

**Question:** A new colleague lists why the team tests its shop. Which point on the list is NOT a typical test objective?

| | Option | Explanation |
|---|---|---|
| A | Reducing the risk that the software has poor quality | Wrong. This is a typical test objective. |
| B | Making sure that the required coverage is reached | Wrong. This is a typical test objective. |
| ✅ C | Finding the person who made a mistake | Correct. Testing looks at the product, not at the blame of a person. |
| D | Checking that legal requirements are met | Wrong. This is a typical test objective. |

**Main explanation:** Typical objectives are, for example: evaluate work products, find defects, reach the required coverage, reduce risk, give information, and build confidence.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q02 · priority A

**FL-1.5.1 (K2)** Give examples of the generic skills required for testing  
**Syllabus v4.0.1:** section 1.5.1, page 21  
**Why review:** New draft, not published

**Question:** A tester has to tell a developer about a defect shortly before the release. Which behavior shows a good communication skill?

| | Option | Explanation |
|---|---|---|
| ✅ A | She describes the facts and the effect in a neutral way | Correct. Constructive communication helps, because people may see bad news as criticism. |
| B | She sends the report to the manager first, to have support | Wrong. This can damage the cooperation in the team. |
| C | She explains what the developer should have done better | Wrong. This sounds like criticism of the person. |
| D | She waits until after the release, to avoid a conflict | Wrong. The stakeholders need the information before the release. |

**Main explanation:** Testers are often the bearers of bad news. Information about defects should be communicated in a constructive way.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q03 · priority A

**FL-1.4.4 (K2)** Explain the value of maintaining traceability  
**Syllabus v4.0.1:** section 1.4.4, page 20  
**Why review:** New draft, not published

**Question:** All test cases of a travel app are linked to product risks. Some of the tests failed in the last run. What can the team see with the help of these links?

| | Option | Explanation |
|---|---|---|
| ✅ A | Which risks are still open, and how high the residual risk is | Correct. Links between test results and risks help to evaluate the residual risk. |
| B | Which person wrote the code that made the tests fail | Wrong. Traceability is about work products, not about blaming people. |
| C | How much time the failed tests will need in the next run | Wrong. The links do not say anything about the time. |
| D | Which defects the customers will find after the release | Wrong. Nobody can read future failures from these links. |

**Main explanation:** Traceability between the test basis, the testware, the test results and the defects helps to evaluate coverage and residual risk, and to see the impact of changes.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q04 · priority A

**FL-1.5.2 (K1)** Recall the advantages of the whole team approach  
**Syllabus v4.0.1:** section 1.5.2, page 22  
**Why review:** New draft, not published

**Question:** Which of these is typical for the whole team approach?

| | Option | Explanation |
|---|---|---|
| A | The testers sit away from the developers, to stay independent | Wrong. The approach brings the roles together. High independence is a different goal. |
| B | Each person does only the tasks that fit their job title | Wrong. Any team member with the needed skills can do any task. |
| ✅ C | The team members share the same workspace, on site or virtual | Correct. Being together helps communication and interaction. |
| D | The testers decide alone about the tools for test automation | Wrong. Testers and developers agree on the test automation approach together. |

**Main explanation:** In the whole team approach, everyone is responsible for quality, and any team member with the needed knowledge and skills can do any task.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q05 · priority A

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** New draft, not published

**Question:** Match each situation (1–4) with a term (A–D).  
1. A tired analyst writes "12 months" instead of "12 weeks"  
2. The requirement contains the wrong time  
3. The app shows the wrong date to a user  
4. The team works too many hours for weeks  
A. Root cause  
B. Error  
C. Failure  
D. Defect

| | Option | Explanation |
|---|---|---|
| ✅ A | 1B, 2D, 3C, 4A | Correct. A person makes an error, it puts a defect into a work product, and the user sees a failure. The long hours are the root cause. |
| B | 1D, 2B, 3C, 4A | Wrong. The mistake of a person is the error (1). The wrong text is the defect (2). |
| C | 1B, 2C, 3D, 4A | Wrong. The wrong text is a defect (2). What the user sees is a failure (3). |
| D | 1A, 2D, 3C, 4B | Wrong. The long hours are the deeper reason (4). The mistake itself is the error (1). |

**Main explanation:** Error (mistake of a person) → defect (in a work product) → failure (wrong behavior). The root cause is the basic reason, for example stress.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q06 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 17  
**Why review:** New draft, not published

**Question:** The regression tests of a team have been the same for two years. What should the team do, according to the principle "Tests wear out"?

| | Option | Explanation |
|---|---|---|
| ✅ A | Change some of the tests and the test data, and add new tests | Correct. The same tests find fewer and fewer new defects. |
| B | Delete all the old tests, because they have no value anymore | Wrong. Repeated tests can still be useful, for example to find regression defects. |
| C | Run the same tests less often, so that they stay effective for longer | Wrong. Tests do not become weak because of the number of runs. They need changes. |
| D | Buy a new tool that runs the same tests faster than before | Wrong. The speed does not change what the tests can find. |

**Main explanation:** Repeated tests become less effective in finding new defects. To avoid this, existing tests and test data may need changes, and new tests may be needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q07 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New draft, not published

**Question:** On Tuesday, a tester does four tasks for a chat app. Which one belongs to test EXECUTION?

| | Option | Explanation |
|---|---|---|
| A | Installing the test environment and checking it | Wrong. This belongs to test implementation. |
| ✅ B | Comparing the actual results with the expected results | Correct. This happens while the tests run, and differences are reported. |
| C | Giving each test condition a priority | Wrong. This belongs to test analysis. |
| D | Deciding which test data the test cases will need | Wrong. This belongs to test design. |

**Main explanation:** Test execution means running the tests by the schedule, comparing the results, logging them, analyzing anomalies and reporting them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q08 · priority A

**FL-1.4.3 (K2)** Differentiate the testware that supports the test activities  
**Syllabus v4.0.1:** section 1.4.3, page 20  
**Why review:** New draft, not published

**Question:** Which TWO are typical work products of test ANALYSIS? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | Prioritized test conditions | Correct. Test analysis defines and prioritizes what to test. |
| B | Test data and test scripts | Wrong. They come from test implementation. |
| C | The test completion report | Wrong. It comes from test completion. |
| D | The test execution schedule | Wrong. It comes from test implementation. |
| ✅ E | Reports about defects in the test basis | Correct. Problems in the requirements are found during analysis and reported. |

**Main explanation:** Test analysis produces test conditions, for example acceptance criteria, and defect reports about the test basis, if the defects are not fixed directly.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q09 · priority A

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** New draft, not published

**Question:** Which statement describes the effect of the chosen lifecycle on testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | In a sequential model, dynamic testing usually starts later than static testing | Correct. Code is usually created in the later phases, so dynamic tests cannot run early. |
| B | In a sequential model, testers take part only after the code is ready | Wrong. Testers can review requirements and design tests in the early phases. |
| C | In an iterative model, static testing is not needed anymore | Wrong. Static and dynamic testing can both be done in each iteration. |
| D | In an iterative model, regression testing is done once at the end | Wrong. Frequent changes need fast feedback and frequent regression testing. |

**Main explanation:** The lifecycle has an effect on the scope and timing of tests, the level of detail of documents, the techniques, the automation and the role of a tester.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q10 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New draft, not published

**Question:** Which good practice applies to ALL software development lifecycle models?

| | Option | Explanation |
|---|---|---|
| A | For each work product, testers wait for the final version | Wrong. Testers should review drafts as soon as they are available. |
| B | For each test level, analysis begins when the code is ready | Wrong. Test analysis and design begin in the matching development phase. |
| C | For each test level, the same test objectives are used | Wrong. Each level should have specific and different objectives. |
| ✅ D | For each development activity, there is a matching test activity | Correct. Every development activity is then checked for quality. |

**Main explanation:** Good practices: a test activity for each development activity, specific objectives for each level, early test analysis and design, and early reviews of drafts.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q11 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New draft, not published

**Question:** In which approach are tests written from acceptance criteria, as part of the system design, before the code is developed?

| | Option | Explanation |
|---|---|---|
| A | TDD | Wrong. TDD writes tests that direct the coding, usually at component level. |
| B | Regression testing | Wrong. This checks existing functions after a change. |
| C | Exploratory testing | Wrong. Tests are designed while they are run. |
| ✅ D | ATDD | Correct. The tests come from the acceptance criteria and are written before that part is built. |

**Main explanation:** TDD, ATDD and BDD are test-first approaches. ATDD derives the tests from acceptance criteria. BDD describes behavior with simple language, often Given/When/Then.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q12 · priority A

**FL-2.1.4 (K2)** Summarize how DevOps might have an impact on testing  
**Syllabus v4.0.1:** section 2.1.4, page 26–27  
**Why review:** New draft, not published

**Question:** A manager says: "We have an automated DevOps pipeline now, so we do not need manual testing." What is the BEST answer?

| | Option | Explanation |
|---|---|---|
| ✅ A | Manual tests can still be needed, especially from the user's point of view | Correct. Automation is part of DevOps, but it does not cover each need. |
| B | Manual tests are needed, because a pipeline can run component tests only | Wrong. A pipeline can also run API tests, UI tests and non-functional tests. |
| C | This is right, as soon as the pipeline runs regression tests | Wrong. Regression tests do not answer all questions about the product. |
| D | This is right, if the developers write the automated tests | Wrong. The author of the tests does not change this. |

**Main explanation:** DevOps brings fast feedback and less repetitive manual work. Manual testing, especially from the user's perspective, can still be needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q13 · priority A

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** New draft, not published

**Question:** A team tests how its weather app gets data from the service of another company. The focus is on the connection between the two systems. Which test level is this?

| | Option | Explanation |
|---|---|---|
| A | Component integration testing | Wrong. It tests interfaces between components inside one system. |
| B | System testing | Wrong. It looks at the behavior of the whole system, not mainly at the connection to others. |
| ✅ C | System integration testing | Correct. It tests the interfaces between the system under test and other systems or services. |
| D | Acceptance testing | Wrong. It checks if the system is ready and meets the business needs of the users. |

**Main explanation:** Look at the test object. Here it is the interface to an external system.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q14 · priority A

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** New draft, not published

**Question:** After a fix in the login, a tester runs 20 old tests for the profile page and the settings page. All of them passed before the fix. What is the purpose?

| | Option | Explanation |
|---|---|---|
| A | To check that the login defect is solved | Wrong. This would be confirmation testing with the failing login case. |
| B | To find out why the login failed before the fix | Wrong. This is the diagnosis step of debugging. |
| C | To check if users accept the new login page | Wrong. This would be part of acceptance testing. |
| ✅ D | To check that the fix had no bad effect on other parts | Correct. This is regression testing. |

**Main explanation:** Regression testing confirms that a change did not harm other parts. Confirmation testing checks the fix itself.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q15 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New draft, not published

**Question:** For which group of work products can a team use static testing?

| | Option | Explanation |
|---|---|---|
| A | Final documents, but not drafts | Wrong. Early drafts are a good moment for static testing. |
| B | Requirements and designs, but not testware | Wrong. Test plans, test cases and test charters can be examined too. |
| C | Source code and running programs | Wrong. Static testing does not run the program. |
| ✅ D | Requirements, test cases and source code | Correct. Almost any work product that people can read and understand can be examined. |

**Main explanation:** Almost any work product can be examined with static testing. Exceptions are products that are hard for people to interpret and should not be analyzed by tools.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q16 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New draft, not published

**Question:** A review of the code finds a part that can never run. Later, a load test shows that the shop becomes slow with 300 users. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | Both problems are failures | Wrong. The unused code is a defect in the code. Nobody can see a failure from it. |
| ✅ B | Each problem was found with a suitable method | Correct. Code that never runs is visible in static testing. Speed can be measured only when the software runs. |
| C | Both problems could be found only by running the software | Wrong. A dynamic test cannot reach code that never runs. |
| D | Both problems could be measured better in a review | Wrong. Speed under load needs a dynamic test. |

**Main explanation:** Static and dynamic testing complement each other. Static testing finds defects directly. Dynamic testing causes failures, and the defects are found after that.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q17 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New draft, not published

**Question:** The author has corrected the defects from a review. The review leader checks the exit criteria and writes the review report. Which activity of the review process is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Fixing and reporting | Correct. It is the last activity. The work product can be accepted when the exit criteria are met. |
| B | Planning | Wrong. Here the exit criteria are defined, not checked. |
| C | Review initiation | Wrong. This is at the beginning: everyone gets access and knows the role. |
| D | Individual review | Wrong. Here each reviewer examines the work product alone. |

**Main explanation:** The five activities are: planning, review initiation, individual review, communication and analysis, and fixing and reporting.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q18 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New draft, not published

**Question:** Two reviewers argue for 20 minutes about one word, and the others stop listening. Which role should step in, because it makes review meetings effective?

| | Option | Explanation |
|---|---|---|
| A | Manager | Wrong. This role decides what is reviewed and provides the resources. |
| ✅ B | Moderator | Correct. This role leads the discussion, watches the time and makes it safe to speak. |
| C | Author | Wrong. This role answers questions and fixes the work product. |
| D | Scribe | Wrong. This role records the anomalies and decisions. |

**Main explanation:** The moderator (facilitator) ensures the effective running of review meetings, including mediation and time management.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q19 · priority A

**FL-4.1.1 (K2)** Distinguish black-box test techniques, white-box test techniques and experience-based test techniques  
**Syllabus v4.0.1:** section 4.1.1, page 39  
**Why review:** New draft, not published

**Question:** A team wants to use white-box test techniques for its tax component. What must it know about them?

| | Option | Explanation |
|---|---|---|
| A | The test cases stay the same when the code is written again | Wrong. This is a property of black-box tests. |
| B | The test cases are based mainly on the experience of the tester | Wrong. This describes experience-based techniques. |
| ✅ C | The test cases depend on how the software is designed or coded | Correct. They are based on the internal structure. |
| D | The test cases can be finished before the design exists | Wrong. They need the design or the implementation. |

**Main explanation:** White-box techniques analyze the internal structure and processing. So the test cases can be created only after the design or the implementation of the test object.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q20 · priority A

**FL-4.2.1 (K3)** Use equivalence partitioning to derive test cases  
**Syllabus v4.0.1:** section 4.2.1, page 39–40  
**Why review:** New draft, not published

**Question:** A parking machine uses the rules in the table. It can receive only whole numbers from 1. Which set covers all equivalence partitions with the smallest number of tests?

*Parking fees*

| Minutes | Result |
|---|---|
| 1 to 30 | Free |
| 31 to 120 | $4 |
| 121 to 600 | $15 |
| 601 or more | Call the staff |

| | Option | Explanation |
|---|---|---|
| ✅ A | 15, 60, 300, 700 | Correct. One value from each of the four partitions. |
| B | 15, 60, 300 | Wrong. The partition "601 or more" is missing. |
| C | 30, 31, 121, 600, 601 | Wrong. All partitions are covered, but 121 and 600 are in the same one. Four tests are enough. |
| D | 1, 30, 120, 600 | Wrong. 1 and 30 are in the same partition, and "601 or more" is missing. |

**Main explanation:** One value per partition is enough for 100% partition coverage. More values from the same partition add no coverage.

**Step by step:**

1. There are four partitions, so at least four tests are needed.
2. Give each value its partition.
3. Remove the sets that miss a partition.
4. Of the remaining sets, take the one with four values.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q21 · priority A

**FL-4.2.2 (K3)** Use boundary value analysis to derive test cases  
**Syllabus v4.0.1:** section 4.2.2, page 40  
**Why review:** New draft, not published

**Question:** An app accepts photos from 1 to 25 MB, in whole megabytes. A tester has used 1 and 25. Which values complete the 2-value boundary value coverage?

| | Option | Explanation |
|---|---|---|
| A | 2 and 24 | Wrong. These neighbors are needed for 3-value BVA, but not for 2-value BVA. |
| B | 0 and 24 | Wrong. 24 is in the same partition as 25. The value 26 is missing. |
| ✅ C | 0 and 26 | Correct. They are the closest neighbors in the invalid partitions. |
| D | 2 and 26 | Wrong. 2 is in the same partition as 1. The value 0 is missing. |

**Main explanation:** 2-value BVA needs each boundary value and its closest neighbor in the next partition.

**Step by step:**

1. The limits of the valid partition are 1 and 25.
2. The closest value in the partition below is 0.
3. The closest value in the partition above is 26.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q22 · priority A

**FL-4.2.3 (K3)** Use decision table testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.3, page 41  
**Why review:** New draft, not published

**Question:** A shop plans the rules in the table for returned goods. Which customer is NOT covered by any rule?

*Rules for returned goods (T = true, F = false, X = the action happens)*

|  | R1 | R2 | R3 |
|---|---|---|---|
| Has a receipt | T | T | F |
| Within 30 days | T | F | T |
| Money back | X |  |  |
| Voucher |  | X | X |

| | Option | Explanation |
|---|---|---|
| ✅ A | No receipt, returned after 45 days | Correct. No column has F in both condition rows. The team must ask what should happen. |
| B | Receipt, returned after 45 days | Wrong. R2 covers this customer. |
| C | Receipt, returned after 10 days | Wrong. R1 covers this customer. |
| D | No receipt, returned after 10 days | Wrong. R3 covers this customer. |

**Main explanation:** Decision tables help to find gaps. With two yes/no conditions there are four combinations, but the table has only three rules.

**Step by step:**

1. Write all combinations: TT, TF, FT, FF.
2. TT is R1, TF is R2, FT is R3.
3. FF is missing: no receipt, and more than 30 days.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q23 · priority A

**FL-4.2.4 (K3)** Use state transition testing to derive test cases  
**Syllabus v4.0.1:** section 4.2.4, page 41–42  
**Why review:** New draft, not published

**Question:** One test case starts in the state Open. How many events does it need at least to cover all valid transitions in the diagram?

*State transition diagram of a support ticket. Start: Open*

| From | Event | To |
|---|---|---|
| Open | assign | In work |
| In work | solve | Solved |
| Solved | reopen | In work |
| Solved | close | Closed |

| | Option | Explanation |
|---|---|---|
| A | 4 | Wrong. There are four transitions, but "solve" must be used again after "reopen" to reach "close". |
| ✅ B | 5 | Correct. assign, solve, reopen, solve, close. |
| C | 6 | Wrong. One event less is enough. |
| D | 8 | Wrong. This is the sum of states and transitions, not the length of a test. |

**Main explanation:** A test case is a sequence of events. Sometimes it must use one transition twice to reach the next one.

**Step by step:**

1. "close" leads to the end, so it must be last.
2. Before that, the test must use "reopen" and come back to Solved.
3. assign → solve → reopen → solve → close: 5 events.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q24 · priority A

**FL-4.3.1 (K2)** Explain statement testing  
**Syllabus v4.0.1:** section 4.3.1, page 42  
**Why review:** New draft, not published

**Question:** A component has 40 executable statements. The tests run 30 of them. What does the result tell the team?

| | Option | Explanation |
|---|---|---|
| A | Some requirements have never been built in the code | Wrong. Statement coverage does not look at requirements. |
| B | One quarter of the decisions gave a wrong result | Wrong. The number is about statements, not about wrong results. |
| C | One quarter of the tests have failed in this run | Wrong. Coverage says nothing about passed or failed tests. |
| ✅ D | Some code has never been executed by these tests | Correct. 30 of 40 is 75%, so 10 statements were not run. |

**Main explanation:** Statement coverage is executed statements ÷ all executable statements. Here it is 75%. Defects in the other 25% cannot be found by these tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q25 · priority A

**FL-4.3.3 (K2)** Explain the value of white-box testing  
**Syllabus v4.0.1:** section 4.3.3, page 43  
**Why review:** New draft, not published

**Question:** A team uses only black-box tests. What could white-box testing add?

| | Option | Explanation |
|---|---|---|
| A | A list of the requirements that users have forgotten to mention | Wrong. White-box tests do not know the needs of the users. |
| ✅ B | A measure of how much of the code the tests have executed | Correct. This measure helps to design more tests and raises the trust in the code. |
| C | A guarantee that all failures in production are prevented | Wrong. No technique can guarantee this. |
| D | A way to test without comparing the results with expected results | Wrong. Each test needs an expected result. |

**Main explanation:** Black-box testing alone gives no measure of the actual code coverage. White-box coverage gives an objective measure.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q26 · priority A

**FL-4.4.1 (K2)** Explain error guessing  
**Syllabus v4.0.1:** section 4.4.1, page 43–44  
**Why review:** New draft, not published

**Question:** Before a test of a date field, a tester writes: "February 29, empty field, letters instead of numbers, a date in the past". She remembers that similar fields had these problems. Which technique is this?

| | Option | Explanation |
|---|---|---|
| A | Each Choice testing | Wrong. She does not use each partition of several fields. |
| B | State transition testing | Wrong. She does not look at states and events. |
| ✅ C | Error guessing | Correct. She uses her knowledge of earlier failures to choose the tests. |
| D | Decision table testing | Wrong. She does not combine conditions and actions. |

**Main explanation:** Error guessing is based on the knowledge of the tester: how the application worked before, which errors are typical, and which failures happened in similar applications.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q27 · priority A

**FL-4.4.3 (K2)** Explain checklist-based testing  
**Syllabus v4.0.1:** section 4.4.3, page 44–45  
**Why review:** New draft, not published

**Question:** Which TWO statements about checklist-based testing are correct? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | Checklists can support functional and non-functional testing | Correct. For example, a list for usability checks. |
| B | Checklists should contain the exit criteria of the test level | Wrong. Entry and exit criteria belong in the test plan. |
| C | Checklists should list everything that a tool can check | Wrong. Such checks should be automated instead. |
| D | Checklists should stay the same, to make results comparable | Wrong. They should be updated, based on defect analysis. |
| ✅ E | High-level checklists can lead to different tests by different testers | Correct. This can raise the coverage, but it lowers the repeatability. |

**Main explanation:** Checklist items are test conditions, often written as questions. They should be easy to check, and the list should be kept up to date and not too long.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q28 · priority A

**FL-4.5.2 (K2)** Classify the different options for writing acceptance criteria  
**Syllabus v4.0.1:** section 4.5.2, page 45–46  
**Why review:** New draft, not published

**Question:** A team writes: "Given my cart is empty, when I open the checkout, then I see the message 'Your cart is empty'." Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | It is the "card" part of a user story | Wrong. The card describes who wants what and why. |
| B | It is a test charter for an exploratory session | Wrong. A charter gives the objectives of a session. |
| C | It is a rule-oriented acceptance criterion | Wrong. Rules are written as a list, or as a table of inputs and outputs. |
| ✅ D | It is a scenario-oriented acceptance criterion | Correct. Given/When/Then is the typical form of this format. |

**Main explanation:** The two common formats are scenario-oriented (Given/When/Then) and rule-oriented (checklist or input/output table).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q29 · priority A

**FL-4.5.3 (K3)** Use acceptance test-driven development (ATDD) to derive test cases  
**Syllabus v4.0.1:** section 4.5.3, page 46  
**Why review:** New draft, not published

**Question:** A team uses ATDD for the story in the table. The demo data has 12 hotels, and 5 of them allow pets. Which acceptance test fits the criteria?

*Story: As a traveler, I want to filter hotels, so that I find a place for me and my dog*

| Criterion | Text |
|---|---|
| AC1 | The filter "Pets allowed" shows only hotels that allow pets |
| AC2 | If no hotel fits, the page shows "No hotels found" |
| AC3 | "Clear filter" shows the full list again |

| | Option | Explanation |
|---|---|---|
| A | Use the pet filter and then clear it: the page shows 5 hotels | Wrong. After clearing, AC3 says that the full list is shown. |
| ✅ B | Use the pet filter and then clear it: the page shows 12 hotels | Correct. This is AC3 after AC1. |
| C | Use the pet filter: the page shows 12 hotels | Wrong. AC1 says that only the 5 hotels that allow pets are shown. |
| D | Use a filter without results: the page shows an empty list and no message | Wrong. AC2 asks for a message. |

**Main explanation:** Acceptance tests are examples. Each expected result must follow from the criteria and the data.

**Step by step:**

1. Filter on: 5 hotels (AC1).
2. Filter cleared: 12 hotels (AC3).
3. No result: a message (AC2).
4. Only one option has the right expected result.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q30 · priority A

**FL-5.1.1 (K2)** Exemplify the purpose and content of a test plan  
**Syllabus v4.0.1:** section 5.1.1, page 48  
**Why review:** New draft, not published

**Question:** Where should the team find the entry and exit criteria, the needed test environments and the deviations from the test strategy?

| | Option | Explanation |
|---|---|---|
| A | In the test cases | Wrong. They contain inputs, steps and expected results. |
| B | In the defect reports | Wrong. They describe single problems. |
| ✅ C | In the test plan | Correct. The test approach in the plan contains this information. |
| D | In the test log | Wrong. It records what happened during test execution. |

**Main explanation:** A test plan shows how the testing will follow the test strategy, or explains why it will deviate from it.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q31 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** The team for a data migration updates its three-point estimation after a meeting. By how much does the ESTIMATE grow?

*Estimates for the migration test (hours)*

|  | Best case | Most likely | Worst case |
|---|---|---|---|
| Before the meeting | 8 | 14 | 26 |
| After the meeting | 8 | 14 | 38 |

| | Option | Explanation |
|---|---|---|
| ✅ A | 2 hours | Correct. The estimate grows from 15 to 17 hours. |
| B | 4 hours | Wrong. This uses the simple average. The most likely value counts four times, so we divide by 6, not by 3. |
| C | 6 hours | Wrong. This is half of the change. The worst case counts only one sixth. |
| D | 12 hours | Wrong. This is the change of the worst case, not of the estimate. |

**Main explanation:** E = (a + 4m + b) ÷ 6. The worst case b counts only one sixth.

**Step by step:**

1. Before: (8 + 4 × 14 + 26) ÷ 6 = 90 ÷ 6 = 15 hours.
2. After: (8 + 4 × 14 + 38) ÷ 6 = 102 ÷ 6 = 17 hours.
3. 17 − 15 = 2 hours.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q32 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** A team uses RISK-BASED test case prioritization. In which order do the three tests run?

*Three tests for a webshop*

| Test | Risk score | Branches covered | Requirement priority (1 = highest) |
|---|---|---|---|
| T1 | 6 | 40 | 3 |
| T2 | 20 | 10 | 2 |
| T3 | 12 | 25 | 1 |

| | Option | Explanation |
|---|---|---|
| A | T1, T2, T3 | Wrong. This only follows the numbers of the tests. |
| B | T1, T3, T2 | Wrong. This is coverage-based prioritization: the test with the most branches runs first. |
| ✅ C | T2, T3, T1 | Correct. The test for the highest risk runs first: 20, then 12, then 6. |
| D | T3, T2, T1 | Wrong. This is requirements-based prioritization: the most important requirement comes first. |

**Main explanation:** The same tests can have a different order. It depends on the strategy: risk, coverage or requirements.

**Step by step:**

1. Use only the column with the risk score.
2. T2 has 20, T3 has 12 and T1 has 6.
3. So the order is T2, T3, T1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q33 · priority A

**FL-5.1.7 (K2)** Summarize the testing quadrants and their relationships with test levels and test types  
**Syllabus v4.0.1:** section 5.1.7, page 51  
**Why review:** New draft, not published

**Question:** A team plans tests that support the development, and business people can read them: examples and functional tests for each user story. Which testing quadrant is this?

| | Option | Explanation |
|---|---|---|
| A | Q1 | Wrong. Technology facing and supports the team, for example component tests. |
| ✅ B | Q2 | Correct. Business facing, and it supports the team. |
| C | Q3 | Wrong. Business facing, but it critiques the product, for example exploratory testing. |
| D | Q4 | Wrong. Technology facing and critiques the product, for example performance tests. |

**Main explanation:** Q2 contains functional tests, examples, user story tests, UX prototypes, API tests and simulations. They check the acceptance criteria.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q34 · priority A

**FL-5.2.1 (K1)** Identify risk level by using risk likelihood and risk impact  
**Syllabus v4.0.1:** section 5.2.1, page 52  
**Why review:** New draft, not published

**Question:** What is the difference between risk likelihood and risk impact?

| | Option | Explanation |
|---|---|---|
| A | Likelihood is for product risks, and impact is for project risks | Wrong. Both factors are used for both types of risks. |
| B | Likelihood is the number of open defects, and impact is their priority | Wrong. Defects already exist. A risk is about a possible future event. |
| C | Likelihood is the harm of the event, and impact is how often it is tested | Wrong. Harm is the impact. Testing frequency is not part of it. |
| ✅ D | Likelihood is how probable the event is, and impact is the harm it causes | Correct. Together they give the risk level. |

**Main explanation:** Risk likelihood is a probability greater than 0 and less than 1. Risk impact describes the consequences.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q35 · priority A

**FL-5.2.2 (K2)** Distinguish between project risks and product risks  
**Syllabus v4.0.1:** section 5.2.2, page 52  
**Why review:** New draft, not published

**Question:** Which statement about the risks of a new taxi app is correct?

| | Option | Explanation |
|---|---|---|
| A | "The app may crash at night" is a project risk, because the team has to fix it | Wrong. A crash is about product quality. |
| B | "The map supplier may stop its service" is a product risk, because users need the map | Wrong. A supplier problem is a project risk. |
| C | "The budget may be cut in March" is a product risk, because fewer features are built | Wrong. Budget cuts are an organizational issue, so this is a project risk. |
| ✅ D | "The app may show a wrong price" is a product risk, because it is about the quality of the app | Correct. Wrong calculations are a typical product risk. |

**Main explanation:** Ask what the risk is about: the quality of the product, or the management and control of the project.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q36 · priority A

**FL-5.3.2 (K2)** Summarize the purposes, content, and audiences for test reports  
**Syllabus v4.0.1:** section 5.3.2, page 54–55  
**Why review:** New draft, not published

**Question:** System testing takes six weeks. Why does the QA lead write a test PROGRESS report each week?

| | Option | Explanation |
|---|---|---|
| A | It gives developers the steps to reproduce each open defect | Wrong. This is the purpose of defect reports. |
| ✅ B | It gives information for changes of the schedule, the people or the plan | Correct. Progress reports support the ongoing control of testing. |
| C | It gives the final evaluation of the product when a project is over | Wrong. This is a purpose of the test completion report. |
| D | It gives the detailed steps and data for the next tests | Wrong. This is in the test cases and test procedures. |

**Main explanation:** Test progress reports are written regularly. They must contain enough information to change the plan when this is needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q37 · priority A

**FL-5.4.1 (K2)** Summarize how configuration management supports testing  
**Syllabus v4.0.1:** section 5.4.1, page 56  
**Why review:** New draft, not published

**Question:** Look at these statements about configuration management (CM) in testing.  
i. Each test item has a unique ID and a version  
ii. CM decides which defects are fixed first  
iii. Changes to a baseline are recorded  
iv. CM can cover test environments and test scripts  
Which statements are correct?

| | Option | Explanation |
|---|---|---|
| A | i, ii and iii | Wrong. Statement ii is not CM. Stakeholders set the priority of defects. |
| ✅ B | i, iii and iv | Correct. They describe identification, change control and the scope of CM. |
| C | ii and iv | Wrong. Statement ii is not CM, and i and iii are missing. |
| D | iii and iv | Wrong. Statement i is correct too. |

**Main explanation:** CM identifies, controls and tracks work products such as test plans, test cases, scripts, results and environments. It supports traceability and the reproduction of earlier results.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q38 · priority A

**FL-5.5.1 (K3)** Prepare a defect report  
**Syllabus v4.0.1:** section 5.5.1, page 56–57  
**Why review:** New draft, not published

**Question:** A developer cannot reproduce the defect in the table. Which field should the tester improve FIRST?

*Defect report BUG-31*

| Field | Content |
|---|---|
| Title | Search page closes after several searches |
| Environment | Pixel 8, Android 15, app version 2.4 |
| Steps to reproduce | Open the app and do some searches |
| Expected result | The list of results appears |
| Actual result | The app closes without a message |
| Severity | High |

| | Option | Explanation |
|---|---|---|
| A | Environment | Wrong. The device, the system version and the app version are there. |
| B | Expected result | Wrong. It is clear: the list of results appears. |
| ✅ C | Steps to reproduce | Correct. "Do some searches" is not exact. The developer needs the search words and the order of the steps. |
| D | Title | Wrong. It names the problem and the place. |

**Main explanation:** A defect report must help the reader to reproduce and solve the problem. Exact steps and test data are needed for this.

**Step by step:**

1. Try to follow the report as a developer.
2. Opening the app is clear. "Do some searches" is not: which words, and how many?
3. The other fields give enough information.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q39 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A team wants to see in one place which requirements have test cases, which tests failed and which defects belong to them. Which type of tool supports this MOST?

| | Option | Explanation |
|---|---|---|
| A | Coverage tool | Wrong. It shows which code the tests have executed. |
| B | Static analysis tool | Wrong. It checks code without running it. |
| C | Test design tool | Wrong. It helps to create test cases and test data. |
| ✅ D | Test management tool | Correct. It supports the management of requirements, tests and defects, and their links. |

**Main explanation:** Test management tools increase the efficiency of the test process, because they manage requirements, tests, defects and configuration.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### M1-Q40 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 60  
**Why review:** New draft, not published

**Question:** All 300 automated checks are green, so a team releases without looking at the app. Customers then report a page that nobody can read. Which risk of test automation does this show?

| | Option | Explanation |
|---|---|---|
| A | Choosing a tool that does not work with the platform | Wrong. The checks run without problems on this platform. |
| B | Using an open-source tool that nobody updates anymore | Wrong. The story does not say anything about updates of the tool. |
| C | Needing more time than planned to write the test scripts | Wrong. The scripts are finished, and they all run. |
| ✅ D | Relying too much on the tool and not thinking critically | Correct. Automated checks see only what they were written for. People still have to think and look. |

**Main explanation:** A typical risk of test automation is to rely on a tool too much, for example to ignore the need for human critical thinking.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
