# Coach review: Chapter 05 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### CH05-Q001 · priority A

**FL-5.1.1 (K2)** Exemplify the purpose and content of a test plan  
**Syllabus v4.0.1:** section 5.1.1, page 48  
**Why review:** New draft, not published

**Question:** A new stakeholder asks: "We already have test cases. Why do we need a test plan?" What is the BEST answer?

| | Option | Explanation |
|---|---|---|
| A | It lists the steps and the expected result of each test | Wrong. This is the content of the test cases. |
| B | It records which tests have passed and which have failed | Wrong. This is in the test logs and the test reports. |
| ✅ C | It shows how and when the test objectives will be reached | Correct. It documents the means and the schedule, and it helps the team to communicate. |
| D | It describes the defects that the team expects to find | Wrong. Nobody can list the defects in advance. The plan can contain risks. |

**Main explanation:** A test plan describes the test objectives, resources and processes. It helps the team to think about risks, schedules, people, tools, costs and effort.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q002 · priority A

**FL-5.1.1 (K2)** Exemplify the purpose and content of a test plan  
**Syllabus v4.0.1:** section 5.1.1, page 48  
**Why review:** New draft, not published

**Question:** A QA lead writes a test plan for a new booking app. Which TWO items belong in the test plan? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | The test approach, with test levels and techniques | Correct. The approach is typical content of a test plan. |
| B | The steps to reproduce a payment defect | Wrong. They belong in a defect report. |
| ✅ C | A risk register with the known risks | Correct. Product risks and project risks are typical content. |
| D | The log of the tests that ran yesterday | Wrong. A test log is created during test execution. |
| E | The code of the automated login test | Wrong. Test scripts are created during test implementation. |

**Main explanation:** Typical content: context, assumptions and constraints, stakeholders, communication, risk register, test approach, budget and schedule.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q003 · priority A

**FL-5.1.2 (K1)** Recognize how a tester adds value to iteration and release planning  
**Syllabus v4.0.1:** section 5.1.2, page 48–49  
**Why review:** New draft, not published

**Question:** Which task does a tester typically do in ITERATION planning?

| | Option | Explanation |
|---|---|---|
| A | Plan the testing for the whole release | Wrong. This is part of release planning. |
| ✅ B | Break down user stories into testing tasks | Correct. In iteration planning, stories are divided into tasks, especially testing tasks. |
| C | Help to create the product backlog for the release | Wrong. The product backlog is a topic of release planning. |
| D | Choose the test approach for all the iterations | Wrong. This belongs to release planning. |

**Main explanation:** Iteration planning looks at one iteration. Testers analyze the risk of its stories, check their testability, break them down into tasks and estimate the test effort.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q004 · priority A

**FL-5.1.2 (K1)** Recognize how a tester adds value to iteration and release planning  
**Syllabus v4.0.1:** section 5.1.2, page 48–49  
**Why review:** New draft, not published

**Question:** A team looks three months ahead to the next product release. What can a tester contribute to this planning?

| | Option | Explanation |
|---|---|---|
| A | Estimate the testing tasks of the next two weeks | Wrong. This belongs to iteration planning. |
| B | Split a story of this iteration into testing tasks | Wrong. This belongs to iteration planning. |
| C | Refine the details of a feature for this iteration | Wrong. This belongs to iteration planning. |
| ✅ D | Help to write testable stories with acceptance criteria | Correct. Testers also take part in risk analysis and plan the testing for the release. |

**Main explanation:** Release planning looks ahead to the release. Testers help to write testable user stories and acceptance criteria, take part in risk analyses, estimate the effort and choose the test approach.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q005 · priority A

**FL-5.1.3 (K2)** Compare and contrast entry criteria and exit criteria  
**Syllabus v4.0.1:** section 5.1.3, page 49  
**Why review:** New draft, not published

**Question:** A team defines criteria for system testing. Which one is an ENTRY criterion?

| | Option | Explanation |
|---|---|---|
| ✅ A | The smoke tests of the new build have passed | Correct. It shows that the quality is good enough to start. |
| B | The planned requirements coverage has been reached | Wrong. This shows if system testing can stop. |
| C | All the planned regression tests have been automated | Wrong. This is a typical exit criterion. |
| D | All defects that were found have been reported | Wrong. This is a typical exit criterion. |

**Main explanation:** Entry criteria are conditions before an activity starts: people, tools, environments, testware and a first level of quality. Exit criteria define when the activity is done.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q006 · priority A

**FL-5.1.3 (K2)** Compare and contrast entry criteria and exit criteria  
**Syllabus v4.0.1:** section 5.1.3, page 49  
**Why review:** New draft, not published

**Question:** In a Scrum team, a story can enter a sprint only when it has acceptance criteria and an estimate. The story is finished when its tests have passed and no major defect is open. What are these two rules called?

| | Option | Explanation |
|---|---|---|
| A | First: Definition of Done. Second: Definition of Ready | Wrong. The two names are the other way around. |
| B | Both rules together are the Definition of Done | Wrong. The first rule is about starting, not about finishing. |
| ✅ C | First: Definition of Ready. Second: Definition of Done | Correct. Ready is for the start, and Done is for the end. |
| D | Both rules together are the acceptance criteria | Wrong. Acceptance criteria belong to one story. These rules are for all stories. |

**Main explanation:** In Agile development, the entry criteria for a user story are called Definition of Ready. Exit criteria are often called Definition of Done.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q007 · priority A

**FL-5.1.3 (K2)** Compare and contrast entry criteria and exit criteria  
**Syllabus v4.0.1:** section 5.1.3, page 49  
**Why review:** New draft, not published

**Question:** The time for testing is over, but the coverage target has not been reached. Can the team stop testing?

| | Option | Explanation |
|---|---|---|
| A | No, testing has to go on until the target is reached | Wrong. Other exit criteria are possible, for example the end of the budget. |
| ✅ B | Yes, if the stakeholders know the risk and accept it | Correct. They must review and accept the risk of the release without more testing. |
| C | Yes, because the date shows that the quality is good | Wrong. A date says nothing about quality. |
| D | Yes, if the testers lower the target on their own | Wrong. The stakeholders need to know about this and decide. |

**Main explanation:** Running out of time or budget can also be a valid exit criterion. The stakeholders must have reviewed the risk and accepted it.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q008 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** Experts estimate a test task with three-point estimation. Best case: 3 hours. Most likely: 6 hours. Worst case: 15 hours. What are the estimate and the standard deviation?

| | Option | Explanation |
|---|---|---|
| A | 6 ± 2 hours | Wrong. 6 is only the most likely value. The other two values count too. |
| ✅ B | 7 ± 2 hours | Correct. The estimate is 42 ÷ 6 = 7, and the standard deviation is 12 ÷ 6 = 2. |
| C | 7 ± 4 hours | Wrong. The standard deviation is (15 − 3) ÷ 6, not ÷ 3. |
| D | 8 ± 2 hours | Wrong. This is the simple average. The most likely value counts four times. |

**Main explanation:** Estimate E = (a + 4m + b) ÷ 6. Standard deviation SD = (b − a) ÷ 6. The result means that the task probably needs 5 to 9 hours.

**Step by step:**

1. a = 3 (best), m = 6 (most likely), b = 15 (worst).
2. E = (3 + 4 × 6 + 15) ÷ 6 = 42 ÷ 6 = 7.
3. SD = (15 − 3) ÷ 6 = 12 ÷ 6 = 2.
4. Result: 7 ± 2 hours, so between 5 and 9 hours.

Calculation: (3 + 4 × 6 + 15) ÷ 6 = 7

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q009 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** In a similar project, the ratio of development effort to test effort was 5:2. The new project needs 350 person-hours of development. What is the estimated test effort?

| | Option | Explanation |
|---|---|---|
| A | 875 person-hours | Wrong. The ratio is turned around: 350 × 5 ÷ 2. |
| B | 250 person-hours | Wrong. This treats 350 as the total and calculates the development part: 350 × 5 ÷ 7. |
| ✅ C | 140 person-hours | Correct. 350 ÷ 5 × 2 = 140. |
| D | 100 person-hours | Wrong. This treats 350 as the total effort: 350 × 2 ÷ 7. |

**Main explanation:** The ratio 5:2 means: 5 parts of development need 2 parts of testing. The 350 hours are only the development part.

**Step by step:**

1. 5 parts = 350 person-hours.
2. 1 part = 350 ÷ 5 = 70.
3. Testing has 2 parts: 2 × 70 = 140 person-hours.

Calculation: 350 ÷ 5 × 2 = 140

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q010 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** The team estimates the test effort of a sprint as the average of the three sprints before it. If a sprint is not finished yet, its estimate is used. What is the estimate for sprint 5?

*Test effort so far*

| Sprint | Hours |
|---|---|
| 1 | 30 |
| 2 | 36 |
| 3 | 42 |
| 4 | Not finished |

| | Option | Explanation |
|---|---|---|
| A | 36 hours | Wrong. This is the estimate for sprint 4. |
| ✅ B | 38 hours | Correct. It is the average of 36, 42 and the estimate 36. |
| C | 42 hours | Wrong. This only repeats the last finished sprint. |
| D | 54 hours | Wrong. This adds 6 hours per sprint. The team uses an average. |

**Main explanation:** Extrapolation uses data from the current project. It fits iterative development well. Here the model is the average of the last three sprints.

**Step by step:**

1. Sprint 4: (30 + 36 + 42) ÷ 3 = 108 ÷ 3 = 36.
2. Sprint 5 uses sprints 2, 3 and 4: 36, 42 and 36.
3. (36 + 42 + 36) ÷ 3 = 114 ÷ 3 = 38 hours.

Calculation: (36 + 42 + (30 + 36 + 42) ÷ 3) ÷ 3 = 38

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q011 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** A team uses three-point estimation for the tasks in the table. It wants to talk again about the task with the most UNCERTAIN estimate. Which task is this?

*Estimates in hours*

| Task | Best case | Most likely | Worst case |
|---|---|---|---|
| Test data | 2 | 5 | 20 |
| Test design | 3 | 6 | 9 |
| Test execution | 14 | 17 | 26 |
| Test report | 1 | 2 | 4 |

| | Option | Explanation |
|---|---|---|
| ✅ A | Test data | Correct. It has the largest standard deviation: 3 hours. |
| B | Test design | Wrong. Its standard deviation is 1 hour. |
| C | Test execution | Wrong. It needs the most time, but its standard deviation is only 2 hours. |
| D | Test report | Wrong. Its standard deviation is 0.5 hours. |

**Main explanation:** The standard deviation SD = (b − a) ÷ 6 shows how uncertain an estimate is. A large task can have a more certain estimate than a small one.

**Step by step:**

1. Test data: (20 − 2) ÷ 6 = 3.
2. Test design: (9 − 3) ÷ 6 = 1.
3. Test execution: (26 − 14) ÷ 6 = 2.
4. Test report: (4 − 1) ÷ 6 = 0.5. The largest value is 3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q012 · priority A

**FL-5.1.4 (K3)** Use estimation techniques to calculate the required test effort  
**Syllabus v4.0.1:** section 5.1.4, page 49–50  
**Why review:** New draft, not published

**Question:** A tester uses three-point estimation for two tasks in the table and adds the two estimates. What is the total?

*Estimates in hours*

| Task | Best case | Most likely | Worst case |
|---|---|---|---|
| Test design | 2 | 5 | 8 |
| Test execution | 4 | 6 | 14 |

| | Option | Explanation |
|---|---|---|
| A | 22 hours | Wrong. This adds the worst cases: 8 + 14. |
| B | 13 hours | Wrong. This adds the simple averages: 5 + 8. |
| ✅ C | 12 hours | Correct. The estimates are 5 and 7 hours. |
| D | 11 hours | Wrong. This adds the most likely values: 5 + 6. |

**Main explanation:** Calculate E = (a + 4m + b) ÷ 6 for each task. Then add the results. Small tasks are easier to estimate well than one large task.

**Step by step:**

1. Test design: (2 + 20 + 8) ÷ 6 = 30 ÷ 6 = 5.
2. Test execution: (4 + 24 + 14) ÷ 6 = 42 ÷ 6 = 7.
3. Total: 5 + 7 = 12 hours.

Calculation: (2 + 4 × 5 + 8) ÷ 6 + (4 + 4 × 6 + 14) ÷ 6 = 12

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q013 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** Test cases with a higher priority should run as early as possible. Some test cases can run only after another one. Which order is correct?

*Test cases (priority 1 = highest)*

| Test case | Priority | Can run only after |
|---|---|---|
| T1 | 3 |  |
| T2 | 1 | T5 |
| T3 | 2 |  |
| T4 | 4 | T1 |
| T5 | 5 |  |

| | Option | Explanation |
|---|---|---|
| A | T2, T3, T1, T4, T5 | Wrong. T2 cannot run before T5. |
| ✅ B | T5, T2, T3, T1, T4 | Correct. T5 makes the most important test, T2, possible. The others follow by priority. |
| C | T3, T1, T4, T5, T2 | Wrong. T2 has the highest priority, but here it runs last. |
| D | T5, T4, T1, T3, T2 | Wrong. This is the reverse order of the priorities, and T4 runs before T1. |

**Main explanation:** If a test case depends on another one with a lower priority, the one with the lower priority must run first.

**Step by step:**

1. T2 has the highest priority, but it needs T5. So start with T5, then T2.
2. Next priority: T3 (2). It has no dependency.
3. Then T1 (3), and then T4 (4), which needs T1.
4. Order: T5, T2, T3, T1, T4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q014 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** A team uses ADDITIONAL coverage to prioritize its test cases. There are no dependencies between them. The table shows which requirements each test case covers. Which order is correct?

*Coverage of the requirements*

| Test case | Requirements |
|---|---|
| T1 | R1, R2, R3, R4, R5 |
| T2 | R1, R2, R3, R6 |
| T3 | R6, R7 |
| T4 | R4, R8 |

| | Option | Explanation |
|---|---|---|
| A | T1, T2, T3, T4 | Wrong. T2 covers 4 requirements, but after T1 it adds only one new one. T3 adds two. |
| B | T1, T4, T3, T2 | Wrong. After T1, T4 adds one new requirement. T3 adds two, so it comes first. |
| C | T2, T1, T3, T4 | Wrong. T1 covers the most requirements, so it runs first. |
| ✅ D | T1, T3, T4, T2 | Correct. Each step takes the test case that adds the most new requirements. |

**Main explanation:** With additional coverage, the test case with the highest coverage runs first. After that, the next one is always the test case that adds the most new coverage.

**Step by step:**

1. T1 covers 5 requirements, more than the others. Start with T1.
2. Still open: R6, R7 and R8.
3. T2 adds R6 (1), T3 adds R6 and R7 (2), T4 adds R8 (1). Take T3.
4. Only R8 is open. T4 adds it. T2 adds nothing new, so it is last.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q015 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** A team uses risk-based prioritization. The risk level is likelihood × impact, and the highest risk runs first. Which order is correct?

*Risks (1 = low, 5 = high)*

| Test case | Likelihood | Impact |
|---|---|---|
| A | 2 | 5 |
| B | 4 | 3 |
| C | 5 | 1 |
| D | 3 | 5 |

| | Option | Explanation |
|---|---|---|
| ✅ A | D, B, A, C | Correct. The risk levels are 15, 12, 10 and 5. |
| B | C, B, D, A | Wrong. This looks only at the likelihood. |
| C | A, D, B, C | Wrong. This looks only at the impact. |
| D | C, A, B, D | Wrong. This starts with the lowest risk. |

**Main explanation:** In risk-based prioritization, the test cases that cover the most important risks run first.

**Step by step:**

1. A: 2 × 5 = 10. B: 4 × 3 = 12.
2. C: 5 × 1 = 5. D: 3 × 5 = 15.
3. From high to low: D (15), B (12), A (10), C (5).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q016 · priority A

**FL-5.1.5 (K3)** Apply test case prioritization  
**Syllabus v4.0.1:** section 5.1.5, page 50  
**Why review:** New draft, not published

**Question:** Testing starts on Monday morning. Each test takes half a day, and only one test can run at a time. The tests should follow the importance of their requirements as far as possible. In which order should they run?

*Test cases*

| Test case | Importance of the requirement | Available |
|---|---|---|
| T1 | High | Any time |
| T2 | Medium | Any time |
| T3 | Low | Monday morning only |

| | Option | Explanation |
|---|---|---|
| A | T1, T2, T3 | Wrong. The payment test system is not available on Tuesday, so T3 could not run. |
| B | T1, T3, T2 | Wrong. On Monday afternoon, the payment test system is not available anymore. |
| C | T3, T2, T1 | Wrong. T1 covers a more important requirement than T2. |
| ✅ D | T3, T1, T2 | Correct. T3 needs its time slot. The others follow the importance. |

**Main explanation:** The order also depends on the availability of resources, such as tools, environments or people that are available only at a certain time.

**Step by step:**

1. T3 can run only on Monday morning. So it must be first.
2. T1 is more important than T2, so it is next.
3. Order: T3, T1, T2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q017 · priority A

**FL-5.1.6 (K1)** Recall the concepts of the test pyramid  
**Syllabus v4.0.1:** section 5.1.6, page 50–51  
**Why review:** New draft, not published

**Question:** What is typical for the tests at the BOTTOM of the test pyramid?

| | Option | Explanation |
|---|---|---|
| ✅ A | They are small, fast and isolated | Correct. Each one checks a small part of the functionality, so many of them are needed. |
| B | They check complete user journeys | Wrong. End-to-end tests are at the top. |
| C | They are few, but cover large parts | Wrong. This describes the top of the pyramid. |
| D | They need a complete system to run | Wrong. This is typical for the tests at the top. |

**Main explanation:** The lower the layer, the smaller, faster and more isolated the tests are. The higher the layer, the larger and slower they are.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q018 · priority A

**FL-5.1.6 (K1)** Recall the concepts of the test pyramid  
**Syllabus v4.0.1:** section 5.1.6, page 50–51  
**Why review:** New draft, not published

**Question:** A team has 20 component tests, 50 API tests and 600 slow UI tests. What does the test pyramid suggest?

| | Option | Explanation |
|---|---|---|
| A | Write the same number of tests for each layer | Wrong. The pyramid has more tests at the bottom than at the top. |
| B | Replace the API tests with more UI tests | Wrong. This makes the top even larger and slower. |
| C | Keep the numbers, but run the UI tests first | Wrong. The order does not change the structure of the test set. |
| ✅ D | Move many of the checks to the lower layers | Correct. The pyramid has many small, fast tests at the bottom and few at the top. |

**Main explanation:** The pyramid helps the team to decide on test automation and on the effort for each layer. Here it stands on its head.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q019 · priority A

**FL-5.1.7 (K2)** Summarize the testing quadrants and their relationships with test levels and test types  
**Syllabus v4.0.1:** section 5.1.7, page 51  
**Why review:** New draft, not published

**Question:** Match each test (1–4) with its testing quadrant (Q1–Q4).  
1. Automated component tests in the CI pipeline  
2. Usability tests with real users  
3. Tests of a user story, agreed with the product owner  
4. Performance tests of the login

| | Option | Explanation |
|---|---|---|
| A | 1–Q1, 2–Q2, 3–Q3, 4–Q4 | Wrong. Usability tests critique the product (Q3). Story tests support the team (Q2). |
| ✅ B | 1–Q1, 2–Q3, 3–Q2, 4–Q4 | Correct. Each test is in its typical quadrant. |
| C | 1–Q2, 2–Q3, 3–Q1, 4–Q4 | Wrong. Component tests are technology facing (Q1). Story tests are business facing (Q2). |
| D | 1–Q4, 2–Q3, 3–Q2, 4–Q1 | Wrong. Component tests support the team (Q1). Performance tests critique the product (Q4). |

**Main explanation:** Ask two questions. Does it face the business or the technology? Does it support the team or critique the product?

**Step by step:**

1. 1: technology facing, supports the team: Q1.
2. 2: business facing, critiques the product: Q3.
3. 3: business facing, supports the team: Q2.
4. 4: technology facing, critiques the product: Q4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q020 · priority A

**FL-5.1.7 (K2)** Summarize the testing quadrants and their relationships with test levels and test types  
**Syllabus v4.0.1:** section 5.1.7, page 51  
**Why review:** New draft, not published

**Question:** Before a release, testers explore the product from the point of view of its users, mostly by hand. Which description fits this testing in the testing quadrants?

| | Option | Explanation |
|---|---|---|
| A | Technology facing, and it supports the team | Wrong. This is Q1, for example component tests. |
| B | Business facing, and it supports the team | Wrong. This is Q2, for example tests of user stories. |
| ✅ C | Business facing, and it critiques the product | Correct. This is Q3: exploratory, usability and user acceptance testing. |
| D | Technology facing, and it critiques the product | Wrong. This is Q4, for example smoke tests and non-functional tests. |

**Main explanation:** Quadrant Q3 contains user-oriented tests, which are often manual. They question the finished product from the user's view.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q021 · priority A

**FL-5.2.1 (K1)** Identify risk level by using risk likelihood and risk impact  
**Syllabus v4.0.1:** section 5.2.1, page 52  
**Why review:** New draft, not published

**Question:** Which two factors give the level of a risk?

| | Option | Explanation |
|---|---|---|
| A | The number of defects and their priority | Wrong. These are defect metrics. A risk is something that may happen in the future. |
| B | The cost of testing and the project budget | Wrong. They can influence decisions, but they do not give the risk level. |
| C | The severity and the age of the open defects | Wrong. These describe defects that already exist. |
| ✅ D | The likelihood and the impact of the risk | Correct. Likelihood is the probability, and impact is the harm. |

**Main explanation:** Risk likelihood is a probability between 0 and 1. Risk impact is the consequence if the risk happens. Together they give the risk level.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q022 · priority A

**FL-5.2.1 (K1)** Identify risk level by using risk likelihood and risk impact  
**Syllabus v4.0.1:** section 5.2.1, page 52  
**Why review:** New draft, not published

**Question:** A team uses the risk matrix in the table. A data leak in its app is unlikely (likelihood: low), but it would be a disaster (impact: high). Which risk level does the matrix give?

*Risk matrix of the team*

| Likelihood | Low impact | Medium impact | High impact |
|---|---|---|---|
| Low | Low | Low | Medium |
| Medium | Low | Medium | High |
| High | Medium | High | High |

| | Option | Explanation |
|---|---|---|
| A | Low | Wrong. This would be the level for low likelihood and low impact. |
| ✅ B | Medium | Correct. Go to the row "Low" and the column "High impact". |
| C | High | Wrong. The matrix gives "High" only if the likelihood is at least medium. |
| D | No level, because the event is unlikely | Wrong. A risk with a low likelihood still has a level. |

**Main explanation:** The risk level is a measure of the risk. It is found from the likelihood and the impact, for example with numbers or with a risk matrix.

**Step by step:**

1. Likelihood: low. Take the first row.
2. Impact: high. Take the last column.
3. The cell says "Medium".

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q023 · priority A

**FL-5.2.2 (K2)** Distinguish between project risks and product risks  
**Syllabus v4.0.1:** section 5.2.2, page 52  
**Why review:** New draft, not published

**Question:** A team builds a banking app and writes down what could go wrong. Which one is a PRODUCT risk?

| | Option | Explanation |
|---|---|---|
| ✅ A | The app may calculate the interest wrongly | Correct. It is about the quality of the product. |
| B | The supplier of the test environment may close | Wrong. This is a project risk: a supplier issue. |
| C | The only security tester may leave the company | Wrong. This is a project risk: a people issue. |
| D | The list of features may grow during the project | Wrong. Scope creep is a project risk. |

**Main explanation:** Product risks are about the quality of the product. Project risks are about the management and control of the project.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q024 · priority A

**FL-5.2.2 (K2)** Distinguish between project risks and product risks  
**Syllabus v4.0.1:** section 5.2.2, page 52  
**Why review:** New draft, not published

**Question:** A team builds an app for a hospital. Which TWO are PROJECT risks? Select TWO options.

| | Option | Explanation |
|---|---|---|
| A | The search for a patient may be too slow | Wrong. Slow response is a product risk. |
| ✅ B | The external team may deliver its part too late | Correct. A problem with a supplier is a project risk. |
| C | Patient data may be visible to other people | Wrong. A security problem is a product risk. |
| D | The report may show a wrong total | Wrong. A wrong calculation is a product risk. |
| ✅ E | The testers may not have the needed skills | Correct. Missing skills are a people issue, so this is a project risk. |

**Main explanation:** Project risks: organizational, people, technical and supplier issues. Product risks: missing functions, wrong results, slow response, poor usability or security problems.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q025 · priority A

**FL-5.2.2 (K2)** Distinguish between project risks and product risks  
**Syllabus v4.0.1:** section 5.2.2, page 52  
**Why review:** New draft, not published

**Question:** In the middle of a project, the only performance tester becomes ill for two months. This was in the risk register. Which statement is correct?

| | Option | Explanation |
|---|---|---|
| A | It was a product risk, and it makes the app slower | Wrong. The illness does not change the app itself. |
| B | It was a product risk, and it can lead to legal penalties | Wrong. It is about people in the project, not about product quality. |
| ✅ C | It was a project risk, and it can affect the schedule | Correct. Project risks can affect the schedule, the budget or the scope. |
| D | It was a project risk, and it lowers the risk impact | Wrong. The impact is the harm. It does not become lower when the risk happens. |

**Main explanation:** When a project risk happens, it can affect the schedule, budget or scope. This affects the ability of the project to reach its objectives.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q026 · priority A

**FL-5.2.3 (K2)** Explain how product risk analysis may influence thoroughness and test scope  
**Syllabus v4.0.1:** section 5.2.3, page 52–53  
**Why review:** New draft, not published

**Question:** A product risk analysis gives a high risk level for payments and a low one for the help pages. How should this influence the testing?

| | Option | Explanation |
|---|---|---|
| A | Test both areas in the same way, to be fair | Wrong. Then the effort does not follow the risk. |
| B | Test the help pages first, as they are quick to finish | Wrong. Critical defects should be found as early as possible. |
| C | Leave out the help pages in each test level | Wrong. A low risk can mean less testing. It does not automatically mean no testing. |
| ✅ D | Test payments earlier and with a higher coverage | Correct. The results influence the order, the techniques and the coverage. |

**Main explanation:** Product risk analysis helps to focus the test effort, so that the remaining product risk becomes as low as possible.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q027 · priority A

**FL-5.2.3 (K2)** Explain how product risk analysis may influence thoroughness and test scope  
**Syllabus v4.0.1:** section 5.2.3, page 52–53  
**Why review:** New draft, not published

**Question:** Which TWO decisions can the results of a product risk analysis influence? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | Which test levels and test types to use | Correct. They are chosen to fit the risks. |
| B | Which team member caused the risk | Wrong. Risk analysis is not about blame. |
| ✅ C | Which test cases to run first | Correct. Tests for high risks run early, to find critical defects soon. |
| D | Which defects have already been closed | Wrong. This comes from defect management. |
| E | Which lessons were learned in the last project | Wrong. Lessons learned are collected during test completion. They can be an input for the analysis, but not its result. |

**Main explanation:** The results influence the scope, the test levels and test types, the techniques and coverage, the effort, the order of the tests and other activities that reduce risk.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q028 · priority A

**FL-5.2.4 (K2)** Explain what measures can be taken in response to analyzed product risks  
**Syllabus v4.0.1:** section 5.2.4, page 53  
**Why review:** New draft, not published

**Question:** Match each action (1–4) with a response to a product risk (A–D).  
1. The company buys insurance for data loss  
2. The team adds security tests to the login  
3. The team prepares a switch back to the old system, in case the new one fails  
4. The team knows about a small risk and does nothing  
A. Mitigation by testing  
B. Acceptance  
C. Transfer  
D. Contingency plan

| | Option | Explanation |
|---|---|---|
| A | 1C, 2A, 3B, 4D | Wrong. Preparing a way back (3) is a contingency plan. Doing nothing (4) is acceptance. |
| ✅ B | 1C, 2A, 3D, 4B | Correct. Each action fits its response. |
| C | 1D, 2A, 3C, 4B | Wrong. Insurance (1) moves the risk to another company. This is a transfer. |
| D | 1A, 2C, 3D, 4B | Wrong. Tests (2) reduce the risk. Insurance (1) transfers it. |

**Main explanation:** Mitigation makes the risk smaller. Transfer moves it to another party. Acceptance means to live with it. A contingency plan says what to do if it happens.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q029 · priority A

**FL-5.2.4 (K2)** Explain what measures can be taken in response to analyzed product risks  
**Syllabus v4.0.1:** section 5.2.4, page 53  
**Why review:** New draft, not published

**Question:** Security is a high product risk for a new login. Which TWO actions reduce this risk by testing? Select TWO options.

| | Option | Explanation |
|---|---|---|
| A | Accept the risk, and write it into the test plan | Wrong. This is risk acceptance, not mitigation. |
| ✅ B | Choose testers with experience in security | Correct. The right experience and skills help to find these defects. |
| C | Ask a partner company to carry the cost of an attack | Wrong. This is risk transfer. |
| ✅ D | Do reviews and static analysis of the login code | Correct. They can find security defects early. |
| E | Make fewer regression tests, to have more time | Wrong. This does not lower the security risk, and it adds a regression risk. |

**Main explanation:** Testing can reduce product risks: the right testers, independence, reviews and static analysis, suitable techniques and coverage, the right test types and dynamic testing with regression tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q030 · priority A

**FL-5.2.4 (K2)** Explain what measures can be taken in response to analyzed product risks  
**Syllabus v4.0.1:** section 5.2.4, page 53  
**Why review:** New draft, not published

**Question:** The team has started its actions against the main risks. Each week it checks if the actions work and looks for new risks. What is this activity called?

| | Option | Explanation |
|---|---|---|
| A | Risk identification | Wrong. This creates the list of risks during risk analysis. Here the team also checks if the actions work. |
| B | Risk assessment | Wrong. This gives each risk a likelihood, an impact and a level. |
| C | Risk transfer | Wrong. This moves a risk to another party. |
| ✅ D | Risk monitoring | Correct. It makes sure that the actions are effective, and it finds new risks. |

**Main explanation:** Product risk control has two parts: risk mitigation (do the actions) and risk monitoring (check the actions, improve the assessment and find new risks).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q031 · priority A

**FL-5.3.1 (K1)** Recall metrics used for testing  
**Syllabus v4.0.1:** section 5.3.1, page 54  
**Why review:** New draft, not published

**Question:** Which metric belongs to TEST PROGRESS?

| | Option | Explanation |
|---|---|---|
| ✅ A | The number of tests run, passed and failed | Correct. It shows how far the testing is. |
| B | The mean time to failure of the system | Wrong. This is a product quality metric. |
| C | The defect density of each component | Wrong. This is a defect metric. |
| D | The residual level of the product risks | Wrong. This is a risk metric. |

**Main explanation:** Typical test progress metrics: progress of test implementation, test environment preparation, tests run or not run, passed or failed, and test execution time.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q032 · priority A

**FL-5.3.1 (K1)** Recall metrics used for testing  
**Syllabus v4.0.1:** section 5.3.1, page 54  
**Why review:** New draft, not published

**Question:** A manager wants to know how good the PRODUCT itself is, not how far the testing is. Which metric helps?

| | Option | Explanation |
|---|---|---|
| A | The number of prepared test cases | Wrong. This is a test progress metric. |
| B | The cost of the testing so far | Wrong. This is a cost metric. |
| ✅ C | The mean time to failure | Correct. Availability, response time and mean time to failure describe product quality. |
| D | The number of completed tasks | Wrong. This is a project progress metric. |

**Main explanation:** Product quality metrics are, for example, availability, response time and mean time to failure.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q033 · priority A

**FL-5.3.2 (K2)** Summarize the purposes, content, and audiences for test reports  
**Syllabus v4.0.1:** section 5.3.2, page 54–55  
**Why review:** New draft, not published

**Question:** Each Friday, a QA lead reports: 60% of the tests are done, the environment was down for one day, there is one new risk, and these tests are planned for next week. What is this, and why?

| | Option | Explanation |
|---|---|---|
| A | A test completion report, because it contains metrics | Wrong. Both reports contain metrics. Testing is still running here. |
| ✅ B | A test progress report, because testing is still running | Correct. It is regular, and it supports the control of the testing. |
| C | A test plan, because it lists the tests for next week | Wrong. A plan describes the whole approach. This report looks at one week. |
| D | A defect report, because the environment was down | Wrong. The problem with the environment is an impediment in the report. |

**Main explanation:** Progress reports are written regularly. They show the period, the progress, impediments, metrics, new and changed risks, and the testing that is planned next.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q034 · priority A

**FL-5.3.2 (K2)** Summarize the purposes, content, and audiences for test reports  
**Syllabus v4.0.1:** section 5.3.2, page 54–55  
**Why review:** New draft, not published

**Question:** The system test of a release is finished. What belongs in the test COMPLETION report?

| | Option | Explanation |
|---|---|---|
| A | The tests that are planned for the next reporting period | Wrong. This is typical for a test progress report. |
| B | The steps to reproduce each defect that was found | Wrong. They are in the defect reports. |
| ✅ C | An evaluation of the testing against the original plan | Correct. It also contains deviations, remaining risks, open defects and lessons learned. |
| D | The daily tasks of each tester for the coming week | Wrong. This is part of planning the daily work. |

**Main explanation:** A test completion report summarizes a finished stage: an evaluation of testing and product quality against the plan, deviations, impediments, metrics, risks, open defects and lessons learned.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q035 · priority A

**FL-5.3.3 (K2)** Exemplify how to communicate the status of testing  
**Syllabus v4.0.1:** section 5.3.3, page 55  
**Why review:** New draft, not published

**Question:** A test team works in three countries with different time zones. What is the BEST way to share the daily test status?

| | Option | Explanation |
|---|---|---|
| A | A short talk in front of the task board in one office | Wrong. People in the other countries cannot take part. |
| B | The test completion report at the end of the project | Wrong. This is too late for a daily status. |
| C | A phone call with the people who are awake at that time | Wrong. The others miss the information. |
| ✅ D | An online dashboard and a short written message | Correct. Everyone can read it during their own working day. |

**Main explanation:** Distributed teams often need more formal, written communication, because direct talks are not always possible.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q036 · priority A

**FL-5.3.3 (K2)** Exemplify how to communicate the status of testing  
**Syllabus v4.0.1:** section 5.3.3, page 55  
**Why review:** New draft, not published

**Question:** Before a release, managers ask if the risk is acceptable. Developers ask which checks failed. What is the BEST way to communicate the test status?

| | Option | Explanation |
|---|---|---|
| ✅ A | Use a form and a level of detail that fits each group | Correct. Stakeholders have different interests, so the communication should fit them. |
| B | Send the full test log of the release to both groups | Wrong. Managers would have to search for the information that they need. |
| C | Send a summary of the risks to both groups | Wrong. Developers need the details of the failed checks. |
| D | Wait until both groups agree on one report format | Wrong. Both groups need the information before the release. |

**Main explanation:** Communication should be tailored. Possible ways are talks, dashboards, emails, chats, online documents and formal reports. They can be combined.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q037 · priority A

**FL-5.4.1 (K2)** Summarize how configuration management supports testing  
**Syllabus v4.0.1:** section 5.4.1, page 56  
**Why review:** New draft, not published

**Question:** A defect was found in build 3.2 last month. A tester must repeat the same test with the same conditions. How does configuration management help?

| | Option | Explanation |
|---|---|---|
| A | It decides if the defect should be fixed | Wrong. The stakeholders decide this during defect management. |
| ✅ B | It gives access to the same versions of app, tests and environment | Correct. All these items have versions, so an earlier state can be created again. |
| C | It finds the line in the code that caused the defect | Wrong. This is part of debugging. |
| D | It writes new regression tests for each build | Wrong. Testers create these tests. |

**Main explanation:** Configuration management identifies, controls and tracks work products. It is possible to go back to an earlier baseline and reproduce earlier test results.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q038 · priority A

**FL-5.4.1 (K2)** Summarize how configuration management supports testing  
**Syllabus v4.0.1:** section 5.4.1, page 56  
**Why review:** New draft, not published

**Question:** A set of test cases is approved for the release and becomes a baseline. What does this mean?

| | Option | Explanation |
|---|---|---|
| A | The test cases can never be changed again | Wrong. Changes are possible, but they are controlled. |
| B | Each tester can change a private copy without a record | Wrong. Then nobody knows which version was used. |
| ✅ C | The test cases can be changed through formal change control | Correct. Changes to a baseline are recorded. |
| D | The test cases are deleted after the release | Wrong. Testware can be kept and used again. |

**Main explanation:** A configuration item becomes a baseline when it is approved for testing. After that, it changes only through a formal change control process.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q039 · priority A

**FL-5.5.1 (K3)** Prepare a defect report  
**Syllabus v4.0.1:** section 5.5.1, page 56–57  
**Why review:** New draft, not published

**Question:** A developer follows the report in the table, but on his device the total goes down as it should. Which missing information would help him MOST to reproduce the problem?

*Defect report BUG-214*

| Field | Content |
|---|---|
| Title | Total does not change after a coupon is added |
| Date and author | January 4, tester of the shop team |
| Environment | iPhone 14, iOS 18, app version 5.2 |
| Steps | 1. Add an item to the cart. 2. Open the cart. 3. Enter a coupon |
| Expected result | The total goes down by 10% |
| Actual result | The total stays the same |
| Severity / priority | High / High |
| Status | Open |

| | Option | Explanation |
|---|---|---|
| ✅ A | The test data: which item and which coupon were used | Correct. The problem may happen only with one coupon or one type of item. |
| B | The environment: on which device the tester worked | Wrong. The device, the system version and the app version are in the report. |
| C | The expected result: what the total should be | Wrong. The expected result is there: the total goes down by 10%. |
| D | The severity: how strong the effect is | Wrong. It is in the report, and it does not help to reproduce the problem. |

**Main explanation:** A defect report must contain enough detail to reproduce the problem. Exact steps include the test data, for example the item, the price and the coupon code.

**Step by step:**

1. Play the steps through like the developer.
2. "Add an item" and "enter a coupon": which ones? The report does not say.
3. Environment, expected result and severity are there.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH05-Q040 · priority A

**FL-5.5.1 (K3)** Prepare a defect report  
**Syllabus v4.0.1:** section 5.5.1, page 56–57  
**Why review:** New draft, not published

**Question:** A tester writes a defect report for the failed test in the table. Which title is the BEST?

*Failed test*

| Field | Content |
|---|---|
| Start | Account with a balance of $80 |
| Action | Transfer $100 to another account |
| Expected result | Message "Not enough money", balance stays $80 |
| Actual result | The transfer is done, balance is −$20 |

| | Option | Explanation |
|---|---|---|
| A | Transfers to other accounts do not work correctly | Wrong. This is too general. Other transfers may work. |
| B | Developer forgot to check the balance of the account | Wrong. This blames a person, and it guesses the cause. |
| C | Balance of the account is wrong, please fix it soon | Wrong. It does not say when the problem happens. |
| ✅ D | Transfer of $100 is accepted with a balance of $80 | Correct. It is short and neutral, and it names the problem and the condition. |

**Main explanation:** A good title summarizes the problem in a short, neutral and precise way. The person who fixes it must understand what happens and when.

**Step by step:**

1. What happened? The transfer was accepted.
2. Under which condition? The balance was lower than the amount.
3. Choose the title with both facts and without blame.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
