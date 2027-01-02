# Coach review: Chapter 05 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-5.1: Test Planning · priority A

**Syllabus v4.0.1:** section 5.1, page 48–51  
**Why review:** New draft, not published

### 5.1.1 The test plan

A test plan describes the objectives, resources and processes of a test project. It shows how and when the objectives will be reached. It helps to make sure that the testing meets the agreed criteria, it is a way to communicate, and it shows that the testing follows the test policy and the test strategy, or why it does not.

*Typical content of a test plan*

| Part | Examples |
|---|---|
| Context of testing | Scope, test objectives, test basis |
| Assumptions and constraints | Only two testers until March |
| Stakeholders | Roles, responsibilities, training |
| Communication | Forms and frequency, templates |
| Risk register | Product risks and project risks |
| Test approach | Levels, types, techniques, deliverables, entry and exit criteria, independence, metrics, test data, environment |
| Budget and schedule | Costs and dates |

### 5.1.2 What a tester adds to planning

Iterative projects usually have two kinds of planning.

*Release planning and iteration planning*

| Release planning | Iteration planning |
|---|---|
| Looks ahead to the release of the product | Looks at one iteration |
| Help to write testable user stories and acceptance criteria | Analyze the risks of the stories in detail |
| Take part in project and quality risk analyses | Check if the stories are testable |
| Estimate the test effort for the stories | Break stories into tasks, especially testing tasks, and estimate them |
| Choose the test approach and plan the testing for the release | Find and refine functional and non-functional details |

### 5.1.3 Entry and exit criteria

Entry criteria are conditions before an activity can start. Without them, the work is harder, slower, more expensive and riskier. Exit criteria say what must be achieved to finish an activity. Define both for each test level.

Agile teams often use the names Definition of Ready (a story can start) and Definition of Done (the work is finished).

No more time or budget can also be a valid exit criterion, if the stakeholders have reviewed and accepted the risk.

*Typical criteria*

| Entry | Exit |
|---|---|
| People, tools, environments, test data, budget and time are available | The planned coverage is reached |
| The test basis and the test cases are available | The number of open defects or failed tests is acceptable |
| First quality: all smoke tests have passed | Planned tests are done, static testing is done, all defects are reported, regression tests are automated |

### 5.1.4 Estimation techniques

An estimate is based on assumptions and is never exact. Small tasks are easier to estimate than large ones, so divide large tasks.

Ratios: use the ratio of a similar earlier project. Development to test was 3:1, and the new development needs 90 hours: 90 ÷ 3 × 1 = 30 hours for testing.

Extrapolation: measure early in the current project and continue the trend, for example with the average of the last three iterations: (20 + 24 + 28) ÷ 3 = 24 hours.

Wideband Delphi: experts estimate alone. Estimates that are far apart are discussed, and everyone estimates again until there is a consensus. Planning Poker is a variant with cards.

Three-point estimation: a = best case, m = most likely, b = worst case. E = (a + 4m + b) ÷ 6, and the standard deviation is SD = (b − a) ÷ 6.

*Three-point estimation: 4, 7 and 16 hours*

| Step | Calculation | Result |
|---|---|---|
| Estimate | (4 + 4 × 7 + 16) ÷ 6 = 48 ÷ 6 | 8 hours |
| Standard deviation | (16 − 4) ÷ 6 = 12 ÷ 6 | 2 hours |
| Final estimate | 8 ± 2 | 6 to 10 hours |

### 5.1.5 Test case prioritization

Risk-based: the test cases for the most important risks run first.

Coverage-based: the test case with the highest coverage runs first. Variant "additional coverage": the next one is the test case that adds the most new coverage.

Requirements-based: the test cases for the most important requirements run first. The stakeholders define the importance.

Dependencies come first: if an important test case needs a less important one, the less important one must run before it. Also look at the time when tools, environments and people are available.

Example for additional coverage: T1 covers R1 and R2. T2 covers R3 and R4. T3 covers R2, R3 and R4. There are no dependencies or other limits. T3 covers the most requirements, so it runs first.

*Additional coverage, step by step*

| Step | Open requirements | New coverage of each open test | Next test |
|---|---|---|---|
| 1 | R1, R2, R3, R4 | T1: 2, T2: 2, T3: 3 | T3 |
| 2 | R1 | T1: 1, T2: 0 | T1 |
| 3 | None | T2: 0 | T2 |

### 5.1.6 The test pyramid

Different tests have different sizes. Lower layers have small, fast, isolated tests, and many of them. Higher layers have large, slow end-to-end tests, and only a few of them.

The names of the layers can differ: for example, unit, service and UI tests, or unit, integration and end-to-end tests. The pyramid helps with decisions about test automation and effort.

### 5.1.7 The testing quadrants

The quadrants group tests in Agile projects. Tests face the business or the technology. They support the team (help to build the product) or critique the product (measure it against expectations).

*Testing quadrants*

| Quadrant | Facing | Purpose | Typical tests |
|---|---|---|---|
| Q1 | Technology | Supports the team | Component and component integration tests, automated in CI |
| Q2 | Business | Supports the team | Functional tests, examples, user story tests, API tests, UX prototypes, simulations |
| Q3 | Business | Critiques the product | Exploratory, usability and user acceptance testing, often manual |
| Q4 | Technology | Critiques the product | Smoke tests and non-functional tests, except usability, often automated |

### Practical QA example: Planning the testing of a new checkout

1. In release planning, I help to write testable stories. I also point out a risk: the payment provider has a test system only in the mornings.
2. I estimate the regression tests with three points: 4, 7 and 16 hours. The result is 8 ± 2 hours.
3. Entry criterion for system testing: all smoke tests of the build have passed.
4. In TestRail, I order the test cases: first the payment tests in the morning, then the others by risk.
5. Exit criterion: all payment requirements are covered, and no critical defect is open.

### Important terms

- **Test plan:** A document with the objectives, resources, processes and schedule of a test project.
- **Entry criteria:** Conditions that must be met before an activity starts.
- **Exit criteria:** Conditions that must be met to finish an activity.
- **Three-point estimation:** An estimate from the best, most likely and worst case.
- **Extrapolation:** Using data from the current project to estimate the remaining work.
- **Additional coverage:** Choosing the next test case by the new coverage that it adds.
- **Test pyramid:** A model with many small tests at the bottom and few large ones at the top.
- **Testing quadrants:** A model that groups tests by facing and purpose.

### Common mistakes

- Using the simple average in three-point estimation.
- Turning the ratio around.
- Following the priority and forgetting a dependency.
- Mixing up entry and exit criteria.
- Putting usability tests into Q4.

### Exam tips

- Write the formula first. Then put in the numbers.
- In a ratio question, check if the given number is the development effort or the total.
- For prioritization, mark the dependencies before you sort.
- Q1 and Q2 support the team. Q2 and Q3 face the business.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-5.2: Risk Management · priority A

**Syllabus v4.0.1:** section 5.2, page 51–53  
**Why review:** New draft, not published

### Why risk management?

Risk management helps the organization to reach its objectives and to improve the quality of its products. It has two parts: risk analysis (identify and assess risks) and risk control (mitigate and monitor risks). Risk-based testing means that test activities are chosen, prioritized and managed based on this.

### 5.2.1 Likelihood and impact

A risk is a possible event that causes harm if it happens. Likelihood is the probability, more than 0 and less than 1. Impact is the harm.

Together they give the risk level. The higher the level, the more important is the treatment.

*Risk level = likelihood × impact*

| Risk | Likelihood | Impact | Risk level |
|---|---|---|---|
| Payment is charged twice | 20% | $50,000 | $10,000 |
| Icon is in the wrong place | 60% | $500 | $300 |

### 5.2.2 Project risks and product risks

Project risks are about managing the project. Product risks are about the quality of the product.

*Compare the two types*

|  | Project risk | Product risk |
|---|---|---|
| Examples | Late delivery, wrong estimates, missing staff or skills, scope creep, poor tools, supplier closes | Missing or wrong function, wrong calculation, crash, slow response, poor usability, security problem |
| Possible result | Problems with schedule, budget or scope | Unhappy users, lost money, trust or reputation, damage to other people, high maintenance costs, penalties, even injury or death |

### 5.2.3 Product risk analysis

The goal is to know the product risks, so that the test effort can reduce the remaining risk. It should start early.

Identification: make a complete list, for example with brainstorming, workshops, interviews or cause-effect diagrams.

Assessment: group the risks, decide on likelihood, impact and level, prioritize them and propose how to handle them. Quantitative means numbers (likelihood × impact). Qualitative means a risk matrix, for example low, medium and high. Both can be mixed.

The results influence: the test scope, the test levels and test types, the techniques and coverage, the effort, the order of the tests, and other activities that reduce risk.

### 5.2.4 Product risk control

Mitigation means doing the planned actions to lower the risk level. Monitoring means checking that the actions work, improving the assessment and finding new risks.

*Responses to a risk*

| Response | Example |
|---|---|
| Mitigation by testing | More tests for the payment, security tests, reviews |
| Acceptance | The team knows about a small risk and lives with it |
| Transfer | Insurance, or another company carries the risk |
| Contingency plan | Switch back to the old version if the new one fails |

### How testing can reduce a risk

Choose testers with the right experience and skills. Use the right level of independence. Do reviews and static analysis. Use suitable test techniques and coverage. Use the test types for the affected quality characteristics. Do dynamic testing, including regression testing.

### Practical QA example: A risk workshop for a pet clinic app

1. We list the risks: wrong medicine dose, slow calendar, and a tester who leaves in May.
2. The dose and the calendar are product risks. The tester is a project risk.
3. We give points from 1 to 5. Dose: likelihood 2, impact 5, level 10. Calendar: 4 and 2, level 8.
4. We test the dose calculation first, with boundary values and a review of the code.
5. We write a contingency plan for the calendar: the clinic can print the list for the day.
6. Each Friday, we check if the levels have changed.

### Important terms

- **Risk:** A possible event that causes harm if it happens.
- **Risk level:** A measure of a risk, from its likelihood and impact.
- **Product risk:** A risk about the quality of the product.
- **Project risk:** A risk about the management and control of the project.
- **Risk mitigation:** Actions to lower the risk level.
- **Risk-based testing:** Choosing and prioritizing test activities by risk.

### Common mistakes

- Looking only at the impact or only at the likelihood.
- Calling a late supplier a product risk.
- Mixing up a contingency plan and acceptance.

### Exam tips

- Ask: is it about the product or about the project?
- Wrong, slow or not secure: product. Late, missing people or money: project.
- Insurance means transfer.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-5.3: Test Monitoring, Test Control and Test Completion · priority A

**Syllabus v4.0.1:** section 5.3, page 53–55  
**Why review:** New draft, not published

### Three activities

Test monitoring collects information about the testing. It shows the progress and if the exit criteria are met.

Test control uses this information to give direction. Examples: change the order of tests when a risk becomes a problem, check again if an item meets the entry or exit criteria after rework, change the schedule when the environment is late, add people when and where they are needed.

Test completion collects data from finished activities, to keep experience, testware and other useful information. It happens at milestones, for example at the end of a test level, an iteration, a project or a release.

### 5.3.1 Metrics

Metrics show the progress against the schedule and budget, the quality of the test object, and how effective the testing is.

*Common test metrics*

| Group | Examples |
|---|---|
| Project progress | Finished tasks, used resources, test effort |
| Test progress | Test case implementation, environment preparation, tests run, passed and failed, execution time |
| Product quality | Availability, response time, mean time to failure |
| Defects | Number and priority of defects, defect density, defect detection percentage |
| Risk | Residual risk level |
| Coverage | Requirements coverage, code coverage |
| Cost | Cost of testing, organizational cost of quality |

### 5.3.2 Test reports

Reports summarize and communicate test information. The audience decides how formal a report is and how often it is written.

*Two kinds of reports*

|  | Test progress report | Test completion report |
|---|---|---|
| When? | Regularly, during testing | Once, when a project, test level or test type is finished |
| Purpose | Support the control of the testing | Summarize a finished stage |
| Content | Period, progress and deviations, impediments, metrics, new and changed risks, testing planned next | Summary, evaluation of testing and quality against the plan, deviations, impediments, metrics, remaining risks, open defects, lessons learned |
| Style | Often informal inside the team | Often formal, with a template |

### 5.3.3 Communicating the status

Possible ways: talks with the team and stakeholders, dashboards (CI/CD dashboard, task board, burn-down chart), electronic channels (email, chat), online documents and formal reports. They can be combined.

Teams in different places or time zones often need more formal communication. Different stakeholders need different information, so adapt the communication to them.

### Practical QA example: A normal Friday

1. The dashboard shows 60% of the tests done. The plan was 75%. This is monitoring.
2. The reason: the environment was down for one day.
3. The QA lead moves low-risk tests to the next week. This is control.
4. She writes a short progress report with the numbers, the problem, one new risk and the plan for next week.
5. In the chat, she tells the developers which checks failed. The manager gets three sentences about the risk.
6. After the release, the team writes a completion report and saves the lessons learned.

### Important terms

- **Test monitoring:** Collecting information to check the progress of testing.
- **Test control:** Actions to reach the test objectives.
- **Test completion:** Collecting data and experience when a stage is finished.
- **Test progress report:** A regular report while testing is running.
- **Test completion report:** A summary of a finished stage of testing.
- **Defect density:** The number of defects per size of the work product.

### Common mistakes

- Calling the comparison of plan and progress "control". This is monitoring.
- Putting lessons learned into a progress report.
- Sending the same details to all stakeholders.

### Exam tips

- Information = monitoring. Action = control. End of a stage = completion.
- "Next period" points to a progress report. "Lessons learned" points to a completion report.
- Learn one or two examples for each group of metrics.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-5.4: Configuration Management · priority A

**Syllabus v4.0.1:** section 5.4, page 56  
**Why review:** New draft, not published

### What is it for?

Configuration management (CM) identifies, controls and tracks work products: test plans, test conditions, test cases, test scripts, test results, test logs and test reports. They are called configuration items.

For a complex item, such as a test environment, CM records its parts, their relations and their versions.

### Baseline

When an item is approved for testing, it becomes a baseline. After that, it can be changed only through a formal change control process. CM keeps a record of the changes. So it is possible to go back to an earlier baseline and reproduce earlier test results.

### How it supports testing

All items, including the parts of the test object, have a unique ID and a version. Changes are tracked. Items are related to each other, so traceability stays possible during the whole test process.

All documents and software items have a clear reference in the testware.

Continuous integration, delivery and deployment usually use an automated DevOps pipeline. Automated CM is normally part of it.

*Without and with configuration management*

| Question | Without | With |
|---|---|---|
| Which build had the defect? | "The one from last week" | Build 3.2.7 |
| Which test found it? | "The coupon test" | Test case C142, version 4 |
| Can we run it again? | Maybe | Yes: same build, test data and environment |

### Practical QA example: Repeating an old test

1. A customer reports a wrong total in version 3.2. We now have version 3.5.
2. In GitHub, I find the tag v3.2 with the code and the test scripts of that time.
3. The environment file shows the version of the database.
4. I start the same environment and run the same test. The defect is there.
5. In the defect report, I write the build, the test case and the environment with their versions.

### Important terms

- **Configuration management:** Identifying, controlling and tracking work products and their versions.
- **Configuration item:** A work product that is under configuration management.
- **Baseline:** An approved version that changes only through change control.

### Common mistakes

- Thinking that CM is only for source code.
- Thinking that a baseline can never change.

### Exam tips

- Key words for CM: unique ID, version, track, baseline, reproduce.
- CM does not decide on defects, and it does not fix them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-5.5: Defect Management · priority A

**Syllabus v4.0.1:** section 5.5, page 56–57  
**Why review:** New draft, not published

### Why a process?

Finding defects is a major test objective, so a process for them is needed. An anomaly is not always a defect: it can be a false positive or a change request. This is decided later in the process.

The process has at least a workflow and rules for classification. Typical steps: log the anomaly, analyze and classify it, decide on a response (fix it or keep it as it is), and close the report. All stakeholders follow the process.

Defects from static testing, especially from static analysis, should be handled in a similar way.

### Goals of a defect report

It gives the people who fix the problem enough information. It helps to track the quality of the work product. It gives ideas for improving the development and test process.

### What a defect report contains

Tools such as Jira can fill in some fields automatically, for example the ID, the date, the author and the first status.

*Example report from dynamic testing*

| Field | Example |
|---|---|
| ID and title | BUG-87: Transfer of $100 is accepted with a balance of $80 |
| Date and author | January 4, tester of the payments team |
| Test object and environment | App 5.2.1, iPhone 14, iOS 18, test server 2 |
| Context | Test case C142, system testing, boundary value analysis |
| Steps, logs, screenshots | 1. Log in. 2. Open "Transfer". 3. Enter $100 and send. Video attached |
| Expected result | Message "Not enough money". Balance stays $80 |
| Actual result | The transfer is done. Balance is −$20 |
| Severity | Critical: the user gets a negative balance |
| Priority | High: fix before the release |
| Status | Open. Other examples: deferred, duplicate, rejected, closed, re-opened |
| References | Story PAY-12, test case C142 |

### Severity and priority

Severity is the effect of the defect on the interests of the stakeholders or on the requirements. Priority says how soon it should be fixed. A wrong company name on the home page can have a low severity but a high priority.

### Practical QA example: From failure to a good report

1. I see that a transfer works although the balance is too low.
2. I repeat it on two phones, to be sure that it is not a problem of my device.
3. I look in Jira for a duplicate. There is none.
4. I write a short, neutral title and the exact steps.
5. I add the expected result with a link to the rule in the story.
6. I attach a video and the log.
7. After the fix, I run the same steps again (confirmation testing) and check other transfers (regression testing).

### Important terms

- **Anomaly:** Something that is different from what we expect. It may or may not be a defect.
- **Defect report:** A record of a problem with the information needed to handle it.
- **Severity:** How strong the effect of a defect is.
- **Priority:** How soon a defect should be fixed.

### Common mistakes

- Leaving out the expected result.
- Writing titles such as "Does not work".
- Blaming a person or guessing the cause.
- Mixing up severity and priority.

### Exam tips

- Compare the report in the question with the list of fields. What is missing?
- A good title says what happens and under which condition.
- This is a K3 topic: practice writing real reports.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
