# Coach review: Chapter 01 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### CH01-Q001 · priority A

**FL-1.1.1 (K1)** Identify typical test objectives  
**Syllabus v4.0.1:** section 1.1.1, page 15  
**Why review:** New or changed wording

**Question:** Which of the following is a typical test objective?

| | Option | Explanation |
|---|---|---|
| A | Proving that the software has no defects | Wrong. Testing can show that defects are present, but it can never prove there are none. |
| B | Finding the cause of a failure and fixing the code | Wrong. Finding the cause and fixing the code is debugging, which is a separate activity. |
| ✅ C | Giving stakeholders information for their decisions | Correct. This is a typical test objective. |
| D | Approving the release when all the tests have passed | Wrong. Testing gives information about quality. Stakeholders use it to decide on the release. |

**Main explanation:** Giving stakeholders enough information to make decisions (for example, "can we release?") is one of the typical test objectives.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q004 · priority A

**FL-1.2.2 (K1)** Recall the relation between testing and quality assurance  
**Syllabus v4.0.1:** section 1.2.2, page 17  
**Why review:** New or changed wording

**Question:** Which statement BEST describes the difference between testing and quality assurance (QA)?

| | Option | Explanation |
|---|---|---|
| ✅ A | Testing is product-oriented, while QA is process-oriented | Correct. Testing looks at the product. QA looks at how the work is done. |
| B | Testing is preventive, while QA is corrective | Wrong. It is the other way around. Testing is corrective and QA is preventive. |
| C | Testing is done by testers, while QA is done by managers | Wrong. QA is the responsibility of everyone on the project. |
| D | Testing and QA are two names for the same activity | Wrong. Many companies mix them up, but ISTQB treats them as different. |

**Main explanation:** Testing is product-oriented and corrective, and it is a major form of quality control. QA is process-oriented and preventive.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q006 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** New or changed wording

**Question:** After three releases, Jira shows that most production defects came from the payment module, although it is a small part of the app. Which principle is this?

| | Option | Explanation |
|---|---|---|
| A | Absence-of-defects fallacy | Wrong. This fallacy is about thinking few defects means the product is good. |
| B | Testing is context dependent | Wrong. This principle says different contexts need different testing. |
| ✅ C | Defects cluster together | Correct. Most of the defects are in one small part of the system. |
| D | Testing shows the presence, not the absence of defects | Wrong. This principle is about testing not being able to prove there are no defects. |

**Main explanation:** A small number of components often contains most of the defects. Testers can use this to focus their testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q008 · priority A

**FL-1.4.4 (K2)** Explain the value of maintaining traceability  
**Syllabus v4.0.1:** section 1.4.4, page 20–21  
**Why review:** New or changed wording

**Question:** Which TWO of the following are benefits of keeping traceability between requirements and test cases? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | It helps you see which requirements are covered by tests | Correct. Coverage evaluation. |
| B | It makes test completion reports unnecessary for the team | Wrong. Traceability makes reports easier to understand. It does not replace them. |
| ✅ C | It helps you find which tests are affected by a requirement change | Correct. Impact analysis. |
| D | It guarantees that every defect is found before the release | Wrong. Nothing can guarantee that all defects are found. |
| E | It shows which developer is responsible for each defect | Wrong. Traceability links testware to the test basis. It is not about blaming people. |

**Main explanation:** Traceability supports coverage evaluation and impact analysis of changes. It also helps audits and makes reports easier to understand.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q009 · priority A

**FL-1.5.3 (K2)** Distinguish the benefits and drawbacks of independence of testing  
**Syllabus v4.0.1:** section 1.5.3, page 23  
**Why review:** New or changed wording

**Question:** A company moves all testing to a separate team. After a few months, developers stop checking their own code, because "QA will find it". Which effect of independent testing is this?

| | Option | Explanation |
|---|---|---|
| A | Testers find other kinds of defects | Wrong. This is a benefit, and the scenario does not describe it. |
| ✅ B | Developers feel less responsible for quality | Correct. This is a known drawback of independence. |
| C | Testers question the developers' assumptions | Wrong. This is a benefit, and the scenario does not describe it. |
| D | Testers lose contact with the developers | Wrong. This can happen too, but the scenario is about how developers behave. |

**Main explanation:** Independence has benefits and drawbacks. One drawback is that developers may lose their sense of responsibility for quality.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q010 · priority A

**FL-1.5.2 (K1)** Recall the advantages of the whole team approach  
**Syllabus v4.0.1:** section 1.5.2, page 22  
**Why review:** New or changed wording

**Question:** A company introduces the whole team approach. What is an expected advantage?

| | Option | Explanation |
|---|---|---|
| A | Testers work with more independence from the developers | Wrong. The approach usually means less independence. That is why it does not fit every project. |
| B | Testers take over the responsibility for quality | Wrong. The whole team shares this responsibility. |
| ✅ C | Team members use their different skills together | Correct. The approach builds on shared skills, good communication and teamwork. |
| D | Testing needs fewer test levels than before | Wrong. The approach changes how people work together, not the number of test levels. |

**Main explanation:** The whole team approach improves communication and teamwork and uses the different skills in the team for the benefit of the project.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q011 · priority A

**FL-1.2.2 (K1)** Recall the relation between testing and quality assurance  
**Syllabus v4.0.1:** section 1.2.2, page 17  
**Why review:** New or changed wording

**Question:** Which activity is an example of quality assurance (QA) rather than testing?

| | Option | Explanation |
|---|---|---|
| A | Running the regression suite before a release | Wrong. This is testing. It checks the product. |
| B | Reporting a wrong total in the shopping cart | Wrong. This is a result of testing. It is about the product. |
| C | Comparing the actual and the expected result | Wrong. This is part of test execution. |
| ✅ D | Improving the review process to prevent defects | Correct. QA works on the process, so that problems do not happen. |

**Main explanation:** QA is process-oriented and preventive. Testing is product-oriented and corrective, and it is a form of quality control.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q012 · priority A

**FL-1.1.1 (K1)** Identify typical test objectives  
**Syllabus v4.0.1:** section 1.1.1, page 15  
**Why review:** New or changed wording

**Question:** A QA engineer reviews a new checkout user story before any code is written and finds that the rule for expired coupons is missing. Which typical test objective does this review support?

| | Option | Explanation |
|---|---|---|
| ✅ A | Evaluating work products such as requirements and user stories | Correct. A review evaluates a work product. This is static testing. |
| B | Causing failures so that defects can be found | Wrong. This needs running software, and no code exists yet. |
| C | Making sure that the test object has the required coverage | Wrong. No tests have run, so there is no coverage to check. |
| D | Checking that the product follows a contract or a law | Wrong. This is a test objective, but the review is not about legal rules. |

**Main explanation:** Evaluating requirements, user stories, designs and code is a typical test objective. A review is static testing, so no code needs to run.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q014 · priority A

**FL-1.1.2 (K2)** Differentiate testing from debugging  
**Syllabus v4.0.1:** section 1.1.2, page 16  
**Why review:** New or changed wording

**Question:** A tester finds that the "Forgot password" email is never sent. Which sequence is typical after this failure is reported?

| | Option | Explanation |
|---|---|---|
| A | Run confirmation testing, reproduce the failure, fix the defect, diagnose it | Wrong. Confirmation testing comes after the fix, not first. |
| B | Fix the defect, reproduce the failure, diagnose it, run confirmation testing | Wrong. You cannot fix the defect before you find it. |
| ✅ C | Reproduce the failure, diagnose it, fix the defect, run confirmation testing | Correct. This is the typical order. |
| D | Diagnose the failure, run regression testing, reproduce it, fix the defect | Wrong. Regression testing checks for side effects, so it comes after the fix. |

**Main explanation:** After dynamic testing triggers a failure, debugging is: reproduce the failure, diagnose it (find the defect), and fix the defect. Then confirmation testing checks the fix, and regression testing can check that nothing else broke.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q015 · priority A

**FL-1.2.1 (K2)** Exemplify why testing is necessary  
**Syllabus v4.0.1:** section 1.2.1, page 16  
**Why review:** New or changed wording

**Question:** Which is the BEST example of how testing contributes to project success?

| | Option | Explanation |
|---|---|---|
| A | Testers sign off the release, so it has no defects | Wrong. A sign-off cannot guarantee zero defects. |
| ✅ B | Testers review user stories and find unclear criteria early | Correct. Early defect detection saves cost and is a key contribution of testing. |
| C | Testers decide alone when the product can be released | Wrong. Testers give information for this decision. They do not make it alone. |
| D | Testers replace code reviews with system testing | Wrong. System testing does not replace reviews. They find different defects. |

**Main explanation:** Finding defects early, for example in user stories, is a cost-effective way to improve quality.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q016 · priority A

**FL-1.2.1 (K2)** Exemplify why testing is necessary  
**Syllabus v4.0.1:** section 1.2.1, page 17  
**Why review:** New or changed wording

**Question:** A company that builds medical device software must test it because a government regulation requires it. Which contribution of testing does this show?

| | Option | Explanation |
|---|---|---|
| A | Testing represents users when they are not available | Wrong. Testers can represent users, but the scenario is about a regulation. |
| B | Testing improves the development process directly | Wrong. Improving the process is the focus of quality assurance. |
| C | Testing finds defects at a lower cost than users do | Wrong. This can be true, but cost is not the point of the scenario. |
| ✅ D | Testing may be needed to meet a legal requirement | Correct. The regulation makes testing mandatory. |

**Main explanation:** Sometimes testing is required by a contract, a law, or a regulation. This is one of the reasons testing is necessary.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q018 · priority A

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** New or changed wording

**Question:** A heart monitor shows wrong values, but only when it is next to a strong magnet. Tests and code reviews find no defect in the software. Which statement is CORRECT?

| | Option | Explanation |
|---|---|---|
| A | It is not a failure, because the software has no defect | Wrong. The monitor shows wrong values, so this is a failure. |
| B | The software has a defect, because each failure comes from one | Wrong. Most failures come from defects, but the environment can cause them too. |
| ✅ C | It is a failure that the environment can cause | Correct. Radiation or a magnetic field can cause a failure without a software defect. |
| D | It is an error, because the monitor shows a wrong value | Wrong. An error is a mistake made by a person. |

**Main explanation:** Failures are usually caused by defects, but conditions in the environment, such as radiation or a magnetic field, can also cause them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q019 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** New or changed wording

**Question:** A registration form has 10 fields, and each field accepts many different values. The project manager asks the team to test every possible combination. Which principle explains why this is not realistic?

| | Option | Explanation |
|---|---|---|
| A | Early testing saves time and money | Wrong. Early testing is about when we test, not how much. |
| B | Defects cluster together | Wrong. Defect clustering is about most defects being in a few components. |
| C | Tests wear out | Wrong. Tests wear out is about repeating the same tests. |
| ✅ D | Exhaustive testing is impossible | Correct. Ten fields with many values give far too many combinations to test. |

**Main explanation:** Testing everything is not possible, except in trivial cases. Test techniques, test case prioritization, and risk-based testing help focus the effort.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q020 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** New or changed wording

**Question:** A defect in a requirement is found during a review and fixed in 15 minutes. The same defect found in production would need a hotfix, a new release, and customer support. Which principle does this show?

| | Option | Explanation |
|---|---|---|
| A | Testing is context dependent | Wrong. Context dependence means different products need different testing. |
| ✅ B | Early testing saves time and money | Correct. The fix during the review took minutes. The same fix in production needs much more work. |
| C | Absence-of-defects fallacy | Wrong. This fallacy is about thinking few defects means a good product. |
| D | Testing shows the presence, not the absence of defects | Wrong. This principle is about what testing can prove. |

**Main explanation:** Defects removed early don't cause more defects in later work products, and fewer failures happen later, which lowers the cost of quality.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q021 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** New or changed wording

**Question:** A team writes formal, detailed test cases for an online banking app, but mostly uses exploratory testing for a small marketing website. Which principle does this show?

| | Option | Explanation |
|---|---|---|
| A | Defects cluster together | Wrong. Nothing here is about where defects are found. |
| B | Exhaustive testing is impossible | Wrong. Nothing here is about testing every combination. |
| ✅ C | Testing is context dependent | Correct. A bank and a small website have different risks, so the testing is different. |
| D | Tests wear out | Wrong. Nothing here is about repeating the same tests. |

**Main explanation:** There is no single right way to test. The approach depends on the context, like the risks and the type of product.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q022 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** New or changed wording

**Question:** All test cases for a new shopping app passed, and almost no defects are open. After release, customers don't use the app because it doesn't support guest checkout, which they expected. Which principle does this show?

| | Option | Explanation |
|---|---|---|
| A | Early testing saves time and money | Wrong. The problem is not when testing started. |
| B | Tests wear out | Wrong. The problem is not repeated tests. |
| C | Defects cluster together | Wrong. The problem is not where defects are. |
| ✅ D | Absence-of-defects fallacy | Correct. The app has few defects, but it does not meet the needs of its users. |

**Main explanation:** Testing the requirements and fixing defects (verification) does not guarantee success. The system must also meet users' needs and business goals, so validation is needed too.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q023 · priority A

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 17  
**Why review:** New or changed wording

**Question:** A manager says: "All 500 regression tests passed, so this release has no defects." Which testing principle shows that this conclusion is wrong?

| | Option | Explanation |
|---|---|---|
| ✅ A | Testing can show defects, but not that there are none | Correct. Passing tests lower the risk, but they do not prove that the release has no defects. |
| B | Tests that are repeated find fewer new defects | Wrong. This is "tests wear out". It is about old tests, not about proof. |
| C | A few components usually contain most of the defects | Wrong. This is "defects cluster together". It is about where defects are. |
| D | Different products need different ways of testing | Wrong. This is "testing is context dependent". It is about the approach. |

**Main explanation:** Testing shows the presence of defects, not their absence. It lowers the chance that defects stay undiscovered.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q024 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New or changed wording

**Question:** A QA engineer turns the test condition "password is too short" into test cases with inputs of 7 and 8 characters. Which test activity is this?

| | Option | Explanation |
|---|---|---|
| A | Test analysis | Wrong. Analysis identifies test conditions (the WHAT). |
| ✅ B | Test design | Correct. The test condition becomes test cases with concrete inputs. |
| C | Test implementation | Wrong. Implementation prepares testware to run, like test procedures and suites. |
| D | Test execution | Wrong. Execution is running the tests. |

**Main explanation:** Turning test conditions into test cases (the HOW) is test design. Test design also defines test data requirements. The actual test data is created during test implementation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q025 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New or changed wording

**Question:** Before a sprint's test run, a QA engineer groups test cases into test suites in TestRail, puts them in order, and prepares the test environment and test accounts. Which test activity is this?

| | Option | Explanation |
|---|---|---|
| A | Test planning | Wrong. Planning sets objectives and the approach. |
| B | Test design | Wrong. Design creates test cases and defines test data requirements. |
| C | Test completion | Wrong. Completion happens at the end, for example after a release. |
| ✅ D | Test implementation | Correct. She prepares everything that is needed to run the tests. |

**Main explanation:** Creating or getting test data, organizing test cases into test procedures and suites, arranging the test execution schedule, and preparing the test environment are part of test implementation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q026 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New or changed wording

**Question:** After a release, the QA lead archives useful testware, shuts down the test environment, collects lessons learned, and writes a summary report. Which test activity is this?

| | Option | Explanation |
|---|---|---|
| A | Test execution | Wrong. Execution is running tests and logging results. |
| B | Test monitoring and control | Wrong. Monitoring and control happen during the project, comparing progress with the plan. |
| ✅ C | Test completion | Correct. Archiving testware, closing the environment and collecting lessons learned happen at the end. |
| D | Test analysis | Wrong. Analysis decides what to test. |

**Main explanation:** These tasks happen at project milestones, like a release, and are part of test completion.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q027 · priority A

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** New or changed wording

**Question:** In the middle of a sprint, the QA lead compares planned and finished tests. Only 40% are done, so she moves a second tester to the checkout feature. Which part of her work is test CONTROL?

| | Option | Explanation |
|---|---|---|
| ✅ A | Moving a second tester to the checkout feature | Correct. Control means taking action to reach the test objectives. |
| B | Comparing the planned and the finished tests | Wrong. This is test monitoring. |
| C | Calculating that 40% of the tests are done | Wrong. This is a metric used for test monitoring. |
| D | Deciding before the sprint how many tests to run | Wrong. This is test planning. |

**Main explanation:** Monitoring compares the real progress with the plan. Control takes the actions that are needed to meet the objectives.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q028 · priority A

**FL-1.4.2 (K2)** Explain the impact of context on the test process  
**Syllabus v4.0.1:** section 1.4.2, page 19–20  
**Why review:** New or changed wording

**Question:** A startup must release its mobile app in two weeks with only one tester, so the team chooses a lightweight, risk-based test approach. Which context factor influenced the test process the MOST?

| | Option | Explanation |
|---|---|---|
| A | Stakeholders, such as their needs and expectations | Wrong. Stakeholders are a context factor, but the scenario is about time and people. |
| B | Business domain, such as the criticality of the product | Wrong. The domain is a context factor, but the scenario does not describe it. |
| C | Organizational factors, such as company policies | Wrong. These are a context factor, but no policy is mentioned. |
| ✅ D | Project constraints, such as time and resources | Correct. Two weeks and one tester are project constraints. |

**Main explanation:** Project constraints like scope, time, budget, and resources are context factors that change how we test.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q029 · priority A

**FL-1.4.3 (K2)** Differentiate the testware that supports the test activities  
**Syllabus v4.0.1:** section 1.4.3, page 20  
**Why review:** New or changed wording

**Question:** A tester runs a test suite and saves the time and the result of every test. What did the tester create?

| | Option | Explanation |
|---|---|---|
| A | A test plan | Wrong. It is written during test planning. |
| ✅ B | Test logs | Correct. They record what happened during test execution. |
| C | Test conditions | Wrong. They come from test analysis. |
| D | A test completion report | Wrong. It summarizes testing at a milestone, during test completion. |

**Main explanation:** Test execution produces test logs, and defect reports when something fails.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q030 · priority A

**FL-1.4.3 (K2)** Differentiate the testware that supports the test activities  
**Syllabus v4.0.1:** section 1.4.3, page 20  
**Why review:** New or changed wording

**Question:** Test charters for exploratory testing and coverage items are created during which test activity?

| | Option | Explanation |
|---|---|---|
| A | Test analysis | Wrong. Analysis produces test conditions. |
| B | Test implementation | Wrong. Implementation produces test procedures, suites, scripts, and the execution schedule. |
| ✅ C | Test design | Correct. Both are created when the team decides HOW to test. |
| D | Test execution | Wrong. Execution produces test logs and defect reports. |

**Main explanation:** Test design produces test cases, test charters, coverage items, and test data and environment requirements.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q031 · priority A

**FL-1.4.5 (K2)** Compare the different roles in testing  
**Syllabus v4.0.1:** section 1.4.5, page 21  
**Why review:** New or changed wording

**Question:** Which task mainly belongs to the testing role, and not to the test management role?

| | Option | Explanation |
|---|---|---|
| A | Writing the test completion report | Wrong. Test completion is mainly a test management task. |
| B | Writing the test plan | Wrong. Planning is mainly a test management task. |
| C | Monitoring test progress and taking control actions | Wrong. Monitoring and control are mainly test management tasks. |
| ✅ D | Designing test cases | Correct. Test design is technical work and belongs to the testing role. |

**Main explanation:** The testing role focuses on the technical side: test analysis, design, implementation, and execution. The test management role focuses on planning, monitoring and control, and completion.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q032 · priority A

**FL-1.5.1 (K2)** Give examples of the generic skills required for testing  
**Syllabus v4.0.1:** section 1.5.1, page 22  
**Why review:** New or changed wording

**Question:** Which is the BEST way for a tester to report a defect to a developer?

| | Option | Explanation |
|---|---|---|
| ✅ A | Describe the steps, actual result and expected result neutrally | Correct. Facts help the developer and keep the discussion about the product. |
| B | Explain that the developer should have been more careful | Wrong. This is about the person, not the product, and it hurts teamwork. |
| C | Report it to the manager, so the developer is not upset | Wrong. The developer needs this information to fix the defect. |
| D | Collect all the defects and report them at the end of the sprint | Wrong. Late reports make defects more expensive to fix. |

**Main explanation:** Good communication is a key tester skill. Defects should be reported in a neutral, fact-based way that focuses on the product, not the person.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q033 · priority A

**FL-1.5.1 (K2)** Give examples of the generic skills required for testing  
**Syllabus v4.0.1:** section 1.5.1, page 21  
**Why review:** New or changed wording

**Question:** A tester notices that the cart total changes by one cent after the same coupon is applied and removed twice. Which generic skill helped the MOST?

| | Option | Explanation |
|---|---|---|
| A | Technical knowledge of test tools | Wrong. No tool is needed to see this difference. |
| ✅ B | Carefulness and attention to detail | Correct. A one-cent change is easy to miss without careful observation. |
| C | Good communication with the team | Wrong. Communication helps to report the defect, not to notice it. |
| D | Knowledge of test planning methods | Wrong. Planning does not help to notice a small wrong result. |

**Main explanation:** Being careful, curious, and paying attention to details helps testers find defects that others miss.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q034 · priority A

**FL-1.5.3 (K2)** Distinguish the benefits and drawbacks of independence of testing  
**Syllabus v4.0.1:** section 1.5.3, page 23  
**Why review:** New or changed wording

**Question:** A bank asks an external team to test its new payment app. Which effect of this independence is a BENEFIT?

| | Option | Explanation |
|---|---|---|
| A | Developers can spend less time on the quality of their code | Wrong. Less responsibility of the developers for quality is a drawback. |
| B | The external team needs less contact with the developers | Wrong. Isolation and poor communication are drawbacks. |
| ✅ C | The external team can question what the developers assumed | Correct. Independent testers can check or disprove assumptions in the specification and the code. |
| D | The release has to wait until the external team has finished | Wrong. Independent testers can become a bottleneck. This is a drawback. |

**Main explanation:** Independent testers have a different background and other biases, so they can find other kinds of failures and question assumptions.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q035 · priority A

**FL-1.5.2 (K1)** Recall the advantages of the whole team approach  
**Syllabus v4.0.1:** section 1.5.2, page 22  
**Why review:** New or changed wording

**Question:** In a team, a developer helps to automate tests and a tester helps the product owner with acceptance criteria. What does the whole team approach say about quality here?

| | Option | Explanation |
|---|---|---|
| A | The tester is responsible, because testing is her main job | Wrong. Her skills are important, but the responsibility is shared. |
| B | The product owner is responsible, because he accepts the work | Wrong. He shares the responsibility with the others. |
| C | The person who did the last task is responsible | Wrong. Responsibility does not move from person to person. |
| ✅ D | Everyone in the team shares the responsibility | Correct. Team members with the right skills can do any task, and all are responsible for quality. |

**Main explanation:** In the whole team approach, everyone is responsible for quality. People with the needed skills can do any task.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q036 · priority A

**FL-1.4.2 (K2)** Explain the impact of context on the test process  
**Syllabus v4.0.1:** section 1.4.2, page 19–20  
**Why review:** New or changed wording

**Question:** A team tests a heart monitor. A law requires detailed test documents, so the team writes formal test cases. Which context factor has the MOST influence here?

| | Option | Explanation |
|---|---|---|
| A | The skills of the team members | Wrong. Skills are a context factor, but the scenario does not describe them. |
| ✅ B | The business domain of the product | Correct. The domain includes legal rules and how critical the product is. |
| C | The test tools that are available | Wrong. Tools are a context factor, but the scenario does not mention them. |
| D | The budget of the project | Wrong. Budget is a project constraint, and the scenario does not mention it. |

**Main explanation:** Testing depends on its context. In a regulated domain, legal rules can require more formal testing and more detailed documents.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q037 · priority A

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** New or changed wording

**Question:** A tired developer types > instead of >=. The code is merged, but nobody has run it yet. Which statement is CORRECT?

| | Option | Explanation |
|---|---|---|
| A | There is a failure, but there is no defect yet | Wrong. A failure can only be seen when the software runs. |
| B | There is an error, but there is no defect yet | Wrong. The wrong operator is already in the code, so the defect exists. |
| C | There is a defect, and a failure has already happened | Wrong. The code has not run, so no failure has happened. |
| ✅ D | There is a defect, but no failure has happened yet | Correct. The error created a defect. It can cause a failure when the code runs. |

**Main explanation:** A person makes an error, the error creates a defect, and the defect may cause a failure when the software runs. Here the code has not run yet.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q038 · priority A

**FL-1.4.5 (K2)** Compare the different roles in testing  
**Syllabus v4.0.1:** section 1.4.5, page 21  
**Why review:** New or changed wording

**Question:** A small team has one QA engineer. On Monday she plans the test effort for the release. On Tuesday she designs test cases. What does this show about the roles in testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | One person can take on both test roles | Correct. She plans, which is test management, and designs, which is testing. |
| B | Planning is a task of the testing role | Wrong. Planning mainly belongs to the test management role. |
| C | Test design is a test management task | Wrong. Test design mainly belongs to the testing role. |
| D | Each test role needs a different person | Wrong. Different people can have the roles, but this is not required. |

**Main explanation:** There are two main roles: test management and testing. Different people can have these roles, or one person can have both.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q039 · priority A

**FL-1.4.4 (K2)** Explain the value of maintaining traceability  
**Syllabus v4.0.1:** section 1.4.4, page 20  
**Why review:** New or changed wording

**Question:** A new requirement changes the maximum transfer amount. The QA engineer needs to find which cases and results are affected. What helps MOST?

| | Option | Explanation |
|---|---|---|
| ✅ A | A link from the requirement to its test cases and results | Correct. Traceability shows the related cases and results for impact analysis. |
| B | A list of test cases with no requirement references | Wrong. Without links, affected tests are harder to find. |
| C | Only the date when the build was deployed | Wrong. A build date does not identify coverage of this requirement. |
| D | A count of all open bugs across the product | Wrong. A global bug count does not show which tests cover the changed rule. |

**Main explanation:** Traceability connects requirements, test cases, results and defects. When a requirement changes, these links show what the change affects.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q040 · priority A

**FL-1.5.3 (K2)** Distinguish the benefits and drawbacks of independence of testing  
**Syllabus v4.0.1:** section 1.5.3, page 22–23  
**Why review:** New or changed wording

**Question:** A team asks an independent tester to review a feature. Which TWO statements describe likely effects of independence? Select TWO options.

| | Option | Explanation |
|---|---|---|
| ✅ A | A fresh view may find assumptions the author missed | Correct. A different perspective can uncover different defects. |
| ✅ B | The tester may be isolated and miss useful context | Correct. Separation can make communication and collaboration harder. |
| C | The tester can prove that no defects are left | Wrong. No tester can prove that a product has no defects. |
| D | The tester no longer has to talk to stakeholders | Wrong. Testers still need information from stakeholders. |
| E | The developers can stop testing their own code | Wrong. Developer testing is still useful and finds other defects. |

**Main explanation:** A fresh perspective can uncover different defects. Separation can make communication and collaboration harder.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q002 · priority C

**FL-1.1.2 (K2)** Differentiate testing from debugging  
**Syllabus v4.0.1:** section 1.1.2, page 16  
**Why review:** Normal check

**Question:** A tester reports that the shopping cart total is wrong. A developer reproduces the problem, finds a rounding mistake in the code, and fixes it. What did the developer do?

| | Option | Explanation |
|---|---|---|
| A | Confirmation testing | Wrong. Confirmation testing happens after the fix, to check that it works. It is best done by the same person who ran the first test. |
| ✅ B | Debugging | Correct. Reproduce, diagnose, and fix = debugging. |
| C | Regression testing | Wrong. Regression testing checks that the change did not break other parts. |
| D | Test analysis | Wrong. Test analysis decides what to test, based on the test basis. |

**Main explanation:** Reproducing a failure, diagnosing it (finding the defect), and fixing the defect is debugging.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q003 · priority C

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** Normal check

**Question:** A developer misunderstood a requirement and coded the free-shipping rule as "orders of $50 or more" instead of "orders over $50". A customer with a $50.00 order gets free shipping. Which is the FAILURE?

| | Option | Explanation |
|---|---|---|
| A | The developer misunderstanding the requirement | Wrong. A human misunderstanding is an error (mistake). |
| B | The wrong comparison in the code | Wrong. The wrong code is the defect. |
| ✅ C | The customer with a $50.00 order getting free shipping | Correct. This is the visible wrong behavior: a failure. |
| D | There was no time to review the requirement | Wrong. Not having time to review is a possible root cause. |

**Main explanation:** A failure is the wrong behavior we can see when the system runs. Here, the $50.00 order gets free shipping.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q005 · priority C

**FL-1.3.1 (K2)** Explain the seven testing principles  
**Syllabus v4.0.1:** section 1.3, page 18  
**Why review:** Normal check

**Question:** Your team has run the same login regression suite every sprint for a year. It has not found a new defect in months, but users still report login bugs. Which testing principle does this show?

| | Option | Explanation |
|---|---|---|
| A | Defects cluster together | Wrong. Defect clustering is about most defects being in a few modules. |
| ✅ B | Tests wear out | Correct. Repeating the same tests finds fewer new defects over time. |
| C | Exhaustive testing is impossible | Wrong. This principle is about not being able to test all combinations. |
| D | Early testing saves time and money | Wrong. This principle is about testing as early as possible in the lifecycle. |

**Main explanation:** When the same tests are repeated many times, they find fewer new defects. The tests need to be updated or new ones added.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q007 · priority C

**FL-1.4.1 (K2)** Explain the different test activities and related tasks  
**Syllabus v4.0.1:** section 1.4.1, page 19  
**Why review:** Normal check

**Question:** A QA engineer reads a new registration user story and lists what needs to be tested: valid sign-up, email already used, weak password, and empty required fields. Which test activity is this?

| | Option | Explanation |
|---|---|---|
| A | Test planning | Wrong. Planning sets the objectives and the approach. |
| ✅ B | Test analysis | Correct. The list is a set of test conditions. |
| C | Test implementation | Wrong. Implementation prepares testware for running, like test procedures and suites. |
| D | Test execution | Wrong. Execution is running the tests. |

**Main explanation:** Deciding WHAT to test (identifying test conditions from the test basis) is test analysis.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q013 · priority C

**FL-1.1.2 (K2)** Differentiate testing from debugging  
**Syllabus v4.0.1:** section 1.1.2, page 16  
**Why review:** Normal check

**Question:** During a requirements review, a tester finds a defect in the requirement for password rules. What does debugging involve in this case?

| | Option | Explanation |
|---|---|---|
| A | Reproducing the failure in the test environment | Wrong. There is no failure to reproduce, because nothing was executed. |
| B | Diagnosing the failure by reading the application logs | Wrong. Diagnosis is needed for failures found by dynamic testing, not here. |
| C | Running the full regression suite | Wrong. Regression testing is a test activity, not debugging. |
| ✅ D | Removing the defect from the requirement | Correct. The defect is simply removed from the work product. |

**Main explanation:** When static testing finds a defect, debugging is about removing it. There is no failure to reproduce or diagnose.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH01-Q017 · priority C

**FL-1.2.3 (K2)** Distinguish between root cause, error, defect, and failure  
**Syllabus v4.0.1:** section 1.2.3, page 17  
**Why review:** Normal check

**Question:** Analysis shows that many defects in a tax calculation module happened because developers never received training on tax rules. What is the lack of training?

| | Option | Explanation |
|---|---|---|
| ✅ A | A root cause | Correct. The missing training is the underlying root cause. |
| B | A defect | Wrong. A defect is the wrong code or document that results from the error. |
| C | A failure | Wrong. A failure is the wrong behavior seen when the system runs. |
| D | An error | Wrong. An error is the human mistake itself, like misunderstanding one tax rule. |

**Main explanation:** A root cause is the basic reason a problem happened. Fixing it (giving training) helps prevent similar defects in the future.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
