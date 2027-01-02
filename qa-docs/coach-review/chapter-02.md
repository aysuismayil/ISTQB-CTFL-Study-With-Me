# Coach review: Chapter 02 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### CH02-Q001 · priority A

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** New or changed wording

**Question:** A team delivers a working increment every two weeks. How does this MOST likely affect testing?

| | Option | Explanation |
|---|---|---|
| A | Dynamic testing starts only after the last increment is ready | Wrong. Each increment can be tested. Waiting is more typical of a sequential lifecycle. |
| B | Regression testing is needed less often, as increments are small | Wrong. A small change can still break existing features. |
| ✅ C | Regression testing is done often, as each increment adds changes | Correct. Frequent increments need fast feedback and frequent regression testing. |
| D | Test documents must be more detailed than in other lifecycles | Wrong. Frequent changes usually favor lighter documents. |

**Main explanation:** In iterative and incremental development, each iteration delivers something that can be tested. Frequent changes need fast feedback and regular regression testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q002 · priority A

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** New or changed wording

**Question:** In a sequential project, code is not available during early requirements work. What can testers do now?

| | Option | Explanation |
|---|---|---|
| A | Run system tests for the main user flows | Wrong. There is no system to run yet. |
| ✅ B | Review the requirements and start test design | Correct. Both activities are possible without code. |
| C | Run component tests for the first modules | Wrong. There is no component to run yet. |
| D | Run confirmation tests for reported defects | Wrong. There is no fix to check, because nothing has been built. |

**Main explanation:** In a sequential lifecycle, testers can take part in early reviews, test analysis and test design. Dynamic testing usually has to wait for code.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q003 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New or changed wording

**Question:** A team is moving from a sequential lifecycle to two-week iterations. Which good testing practice applies in BOTH?

| | Option | Explanation |
|---|---|---|
| ✅ A | Testers review work products as soon as drafts are available | Correct. Early reviews help in every lifecycle and support shift left. |
| B | Every test level uses the same objective to compare results | Wrong. Each level needs its own objective. |
| C | Test analysis for a level starts when that level is ready to run | Wrong. It should start earlier, during the matching development phase. |
| D | Testers join the project when the first build is available | Wrong. Testers can work on requirements before a build exists. |

**Main explanation:** Some practices do not depend on the lifecycle: a test activity for every development activity, different objectives per level, early test analysis and design, and reviews of early drafts.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q004 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New or changed wording

**Question:** A payment team runs component, integration, system and acceptance tests, but each level repeats the same UI flow. What would BEST improve the test approach?

| | Option | Explanation |
|---|---|---|
| ✅ A | Give each test level its own specific objective | Correct. Different objectives make testing broad and avoid repeating work. |
| B | Run the same flow at one more test level | Wrong. This adds more repetition. |
| C | Automate the repeated flow at every level | Wrong. Faster repetition is still repetition. |
| D | Replace the lower levels with acceptance testing | Wrong. Lower levels find defects earlier and closer to their cause. |

**Main explanation:** Each test level should have a specific and different objective. This keeps testing complete without unnecessary repetition.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q005 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New or changed wording

**Question:** Before coding a new delivery fee rule, a team writes a failing developer test, agrees on acceptance examples with the product owner, and writes Given/When/Then behavior examples. Which approaches are represented?

| | Option | Explanation |
|---|---|---|
| A | CI, CD, DevOps | Wrong. These are about building and delivering software, not writing tests first. |
| ✅ B | TDD, ATDD, BDD | Correct. They match the developer test, the acceptance examples and the Given/When/Then examples. |
| C | TDD, CI, UAT | Wrong. Only TDD is a test-first approach here. |
| D | BDD, SDLC, ATDD | Wrong. SDLC is the lifecycle, not a test-first approach. |

**Main explanation:** TDD starts with a failing developer test. ATDD derives tests from acceptance criteria. BDD describes behavior in simple language, often as Given/When/Then.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q006 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New or changed wording

**Question:** Before building a feature, a team derives tests from its acceptance criteria. Which approach is this?

| | Option | Explanation |
|---|---|---|
| A | Test-driven development (TDD) | Wrong. TDD guides the code with tests written by developers. |
| B | Behavior-driven development (BDD) | Wrong. BDD describes the expected behavior, often as Given/When/Then. |
| C | Continuous integration (CI) | Wrong. CI merges and checks code often. It does not define how tests are derived. |
| ✅ D | Acceptance test-driven development (ATDD) | Correct. In ATDD, tests come from acceptance criteria before the feature is built. |

**Main explanation:** ATDD derives tests from acceptance criteria as part of designing the system. The tests are written before that part of the application is developed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q007 · priority A

**FL-2.1.4 (K2)** Summarize how DevOps might have an impact on testing  
**Syllabus v4.0.1:** section 2.1.4, page 26–27  
**Why review:** New or changed wording

**Question:** A CI pipeline runs component checks and a regression suite after a code change. What is a likely benefit?

| | Option | Explanation |
|---|---|---|
| ✅ A | Fast feedback on whether something broke | Correct. Automated checks run right after the change. |
| B | Less need to maintain the automated tests | Wrong. Automated tests still need maintenance. |
| C | No need for manual testing from the user's view | Wrong. Manual testing is still needed, especially from the user's view. |
| D | Proof that the change has no defects | Wrong. Passing tests cannot prove that there are no defects. |

**Main explanation:** Running automated checks for every change gives fast feedback on code quality and shows whether existing code is affected.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q008 · priority A

**FL-2.1.4 (K2)** Summarize how DevOps might have an impact on testing  
**Syllabus v4.0.1:** section 2.1.4, page 26–27  
**Why review:** New or changed wording

**Question:** A team adds CI/CD and plans to automate many checks. The project manager says this means testing will need no ongoing effort. Which response is MOST accurate?

| | Option | Explanation |
|---|---|---|
| ✅ A | The pipeline and the automated tests need regular upkeep | Correct. Tools and test automation need people and time. |
| B | The automated tests need effort only when a test fails | Wrong. They must also be updated when the product changes. |
| C | Operations will keep the tests up to date for the testers | Wrong. DevOps means shared work, not handing it over. |
| D | The pipeline removes the regression risk, so no upkeep is needed | Wrong. It reduces the risk but does not remove it. |

**Main explanation:** DevOps has costs too. The pipeline must be set up, CI/CD tools must be maintained, and test automation needs extra resources.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q009 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New or changed wording

**Question:** A tester receives a draft story that says "password reset should be fast". There is no code yet. What should the tester do FIRST to support shift left?

| | Option | Explanation |
|---|---|---|
| A | Prepare a performance test to run after the release | Wrong. After the release is late. The target is also not clear yet. |
| ✅ B | Review the story and ask for a measurable target | Correct. This removes the unclear wording before anyone writes code. |
| C | Wait for the code and then measure the response time | Wrong. Without a target, nobody can say if the result is good. |
| D | Report a failure about the slow password reset | Wrong. Nothing has run yet, so there is no failure. |

**Main explanation:** Reviewing a specification from the tester's view is a shift-left practice. It can find unclear, incomplete or conflicting requirements early.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q010 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New or changed wording

**Question:** A team moves its security review and component checks earlier in development. Someone proposes deleting system and acceptance testing. Which response is BEST?

| | Option | Explanation |
|---|---|---|
| ✅ A | Later test levels are still needed after earlier testing | Correct. Shift left adds early testing. It does not remove later testing. |
| B | Later test levels can go if the component tests pass | Wrong. Component tests do not cover the whole system or user needs. |
| C | Later test levels are needed only for performance checks | Wrong. They also check functions, interfaces and user needs. |
| D | Later test levels can be replaced by static analysis | Wrong. Static analysis does not show how the running system behaves. |

**Main explanation:** Shift left means testing earlier. It does not mean that testing later in the lifecycle can be skipped.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q011 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New or changed wording

**Question:** After a sprint, the team finds that vague acceptance criteria caused rework. What should it do?

| | Option | Explanation |
|---|---|---|
| A | Ask the testers to write all the criteria alone | Wrong. This does not use the knowledge of the whole team. |
| B | Report the cause to management and wait | Wrong. Waiting does not improve the next sprint. |
| C | Discuss the problem again after the release | Wrong. This delays the improvement. |
| ✅ D | Agree on an improvement and follow it up | Correct. Improvements need an action and a check that it works. |

**Main explanation:** A retrospective is useful only when the team agrees on improvements and follows them up.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q012 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New or changed wording

**Question:** A team notices at its retrospective that bug reports often omit the app version. It adds a required version field and checks the effect next sprint. What benefit does this BEST show?

| | Option | Explanation |
|---|---|---|
| A | Better cooperation with the business side | Wrong. The scenario does not involve the business side. |
| B | A higher level of test independence | Wrong. The change does not affect who tests. |
| C | A lower number of test levels | Wrong. The change does not affect test levels. |
| ✅ D | Better quality of the team's testware | Correct. Defect reports are testware, and they now have the missing detail. |

**Main explanation:** The agreed change improves the quality and consistency of defect reports, a form of testware.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q013 · priority A

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** New or changed wording

**Question:** A hospital app will go live next week. Which check is ACCEPTANCE testing?

| | Option | Explanation |
|---|---|---|
| A | A developer checks one function with a unit test | Wrong. One function in isolation is component testing. |
| B | A team checks the connection to the laboratory system | Wrong. A connection to another system is system integration testing. |
| ✅ C | The operations staff checks if backup and restore work | Correct. This is operational acceptance testing, one of the six main forms. |
| D | A test team checks all functions against the specification | Wrong. The whole system against its specification is system testing. |

**Main explanation:** Acceptance testing shows that a system is ready for use. Its main forms are user, operational, contractual and regulatory acceptance testing, alpha testing and beta testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q014 · priority A

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** New or changed wording

**Question:** A developer tests interactions between two modules inside one application. Which level is this?

| | Option | Explanation |
|---|---|---|
| A | Acceptance testing | Wrong. The aim is not to check whether the product is ready for users. |
| B | System integration testing | Wrong. Both modules are inside one application, so no external system is involved. |
| C | System testing | Wrong. The test is about one interface, not the whole system. |
| ✅ D | Component integration testing | Correct. It checks interfaces and interactions between components. |

**Main explanation:** Component integration testing checks the interfaces and interactions between components of the same system.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q015 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New or changed wording

**Question:** In a shopping app, the tax shown on the final receipt differs from the documented tax rule. A tester checks the expected calculation without looking at code. Which test type is the MAIN focus?

| | Option | Explanation |
|---|---|---|
| A | Non-functional testing | Wrong. It checks how well the system behaves. This test checks what it does. |
| B | White-box testing | Wrong. The tester does not use the code structure. |
| ✅ C | Functional testing | Correct. The test checks whether the function gives the correct tax. |
| D | Maintenance testing | Wrong. The scenario does not describe a change to a live system. |

**Main explanation:** Functional testing checks what the system should do: whether a function is complete, correct and appropriate.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q016 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New or changed wording

**Question:** The checkout result is correct, but customers wait 12 seconds even though the agreed target is two seconds. Which test type is the MAIN focus?

| | Option | Explanation |
|---|---|---|
| A | Component testing | Wrong. This is a test level, not a test type. |
| ✅ B | Non-functional testing | Correct. Response time shows how well the system behaves. |
| C | Functional testing | Wrong. The function already gives the correct result. |
| D | Confirmation testing | Wrong. There is no fixed defect to check. |

**Main explanation:** Non-functional testing checks how well the system behaves. Response time belongs to performance efficiency.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q017 · priority A

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** New or changed wording

**Question:** A fixed password reset bug is checked with the steps that previously failed. What is this?

| | Option | Explanation |
|---|---|---|
| A | Regression testing | Wrong. It looks for side effects in other parts. |
| B | Acceptance testing | Wrong. The test checks one fix, not whether the product is ready for users. |
| ✅ C | Confirmation testing | Correct. The same steps are repeated to check that the defect is fixed. |
| D | Static testing | Wrong. The software is running, so this is dynamic testing. |

**Main explanation:** Confirmation testing checks that a defect was fixed, for example by repeating the steps that caused the failure.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q018 · priority A

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** New or changed wording

**Question:** After a password reset fix, a tester checks login and account recovery for side effects. What is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Regression testing | Correct. It checks that a change did not harm other parts. |
| B | Component testing | Wrong. This is a test level. The question is about the purpose of the test. |
| C | Confirmation testing | Wrong. It checks the original defect, not the features around it. |
| D | Static testing | Wrong. The tester runs the software. |

**Main explanation:** Regression testing checks that a change, including a fix, has no bad effect on other parts of the system.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q019 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New or changed wording

**Question:** A live banking app moves to a new cloud platform and user data is converted. The features are unchanged. Which maintenance test is MOST appropriate?

| | Option | Explanation |
|---|---|---|
| A | Repeat only the tests for the features that changed | Wrong. No feature changed, but the platform and the data did. |
| B | Repeat the component tests on the old platform | Wrong. The risk is on the new platform. |
| ✅ C | Test the new platform and the converted data | Correct. Both the environment and the data can cause failures. |
| D | Check only that the app starts on the new platform | Wrong. A successful start does not show that the data is correct. |

**Main explanation:** Moving to a new platform is a trigger for maintenance testing. The new environment and the converted data both need tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q020 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New or changed wording

**Question:** A clinic retires its old records app but must keep records readable for years. Which testing activity is MOST relevant?

| | Option | Explanation |
|---|---|---|
| A | Regression testing of the old app's user interface | Wrong. The interface will not be used anymore. |
| B | Confirmation testing of its last fixed defects | Wrong. The old app is being retired, so its fixes are not the main risk. |
| ✅ C | Testing the archiving and retrieval of the records | Correct. The records must stay available after the app is gone. |
| D | Acceptance testing of the replacement app's design | Wrong. This does not show that the old records are safe. |

**Main explanation:** When a system is retired, long data retention can require tests of archiving, and of restoring and retrieving the archived data.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q021 · priority A

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** New or changed wording

**Question:** A team changes from one long release to monthly increments. A tester wants to keep one big test cycle at the end. What is the BEST response?

| | Option | Explanation |
|---|---|---|
| A | Keep the cycle at the end, but plan more testers for it | Wrong. Feedback would still come too late. |
| B | Test the new features each month, and the old ones at the end | Wrong. New changes can break old features each month. |
| C | Run acceptance tests each month, and drop the lower levels | Wrong. Lower levels find other defects, and find them earlier. |
| ✅ D | Test each increment, and include regression tests | Correct. Each increment needs feedback, and earlier features can break. |

**Main explanation:** In incremental development, each increment is tested. Regression testing grows in importance, because each increment can affect earlier features.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q022 · priority A

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** New or changed wording

**Question:** A team moves from a sequential lifecycle to Agile development. Requirements can now change in any sprint. Which change in testing fits BEST?

| | Option | Explanation |
|---|---|---|
| ✅ A | Lighter test documents and more automated regression tests | Correct. Frequent changes are easier to handle with less documentation and more automation. |
| B | More detailed test cases, written before the first sprint | Wrong. Many of them would be out of date after the first changes. |
| C | Fewer regression tests, because each change is small | Wrong. Small changes can break existing features too. |
| D | Dynamic tests that start after the last sprint | Wrong. Each sprint delivers something that can be tested. |

**Main explanation:** Agile development expects change. It favors light documentation, automated regression tests and experience-based manual tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q023 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New or changed wording

**Question:** The developers draft an API contract while testers design integration checks. Which good practice does this illustrate?

| | Option | Explanation |
|---|---|---|
| A | Use the same objective at every test level | Wrong. Each level should have its own objective. |
| B | Start test design after the component tests pass | Wrong. This would delay feedback. |
| C | Keep test design separate from development work | Wrong. The two activities happen together here. |
| ✅ D | Start test design during the matching phase | Correct. Testers design the integration checks while the contract is written. |

**Main explanation:** Test analysis and design for a level should start during the matching development phase. This supports early testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q024 · priority A

**FL-2.1.2 (K1)** Recall good testing practices that apply to all software development lifecycles  
**Syllabus v4.0.1:** section 2.1.2, page 25–26  
**Why review:** New or changed wording

**Question:** The team checks a module alone, then checks its interface to another module. Why are both levels useful?

| | Option | Explanation |
|---|---|---|
| A | The second level repeats the first one with more data | Wrong. It looks at an interface, not at more data. |
| B | The first level is needed only if the second one fails | Wrong. Component testing finds defects earlier and closer to their cause. |
| ✅ C | Each level has a different test object and objective | Correct. One checks a module, the other checks an interface. |
| D | Both levels look for the same types of defects | Wrong. Defects inside a module differ from interface defects. |

**Main explanation:** Test levels differ in their test object, objectives, test basis, typical defects and responsibilities.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q025 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New or changed wording

**Question:** A developer writes a failing test for a price function, writes the minimum code to pass, then cleans up the code. What is this?

| | Option | Explanation |
|---|---|---|
| A | Behavior-driven development (BDD) | Wrong. BDD describes behavior in simple language for business and technical people. |
| ✅ B | Test-driven development (TDD) | Correct. The cycle is: write a test, write the code, then improve the code. |
| C | Acceptance test-driven development (ATDD) | Wrong. ATDD derives tests from acceptance criteria. |
| D | Component integration testing | Wrong. This is a test level, not a way to drive coding. |

**Main explanation:** In TDD, tests guide the coding. The test comes first, then the code that makes it pass, then refactoring.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q026 · priority A

**FL-2.1.3 (K1)** Recall the examples of test-first approaches to development  
**Syllabus v4.0.1:** section 2.1.3, page 26  
**Why review:** New or changed wording

**Question:** A team writes plain-language examples in Given/When/Then form so business and technical people can discuss expected behavior. What approach does this BEST describe?

| | Option | Explanation |
|---|---|---|
| A | Test-driven development (TDD) | Wrong. TDD tests are usually code written by developers. |
| ✅ B | Behavior-driven development (BDD) | Correct. BDD uses simple language that stakeholders understand, often Given/When/Then. |
| C | Exploratory testing | Wrong. The tester designs and runs tests while learning. No examples are written first. |
| D | Continuous delivery (CD) | Wrong. This is about delivering software, not describing behavior. |

**Main explanation:** BDD describes behavior in stakeholder-readable examples.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q027 · priority A

**FL-2.1.4 (K2)** Summarize how DevOps might have an impact on testing  
**Syllabus v4.0.1:** section 2.1.4, page 26–27  
**Why review:** New or changed wording

**Question:** After a team introduces DevOps, each build shows load and security results on the team's dashboard. Which benefit for testing is this?

| | Option | Explanation |
|---|---|---|
| A | Less need to maintain the delivery pipeline | Wrong. The pipeline still needs maintenance. |
| B | Less need for tests from the user's point of view | Wrong. Manual tests from the user's view can still be needed. |
| ✅ C | A better view of non-functional quality | Correct. Performance and reliability become easier to see with DevOps. |
| D | A higher level of independent testing | Wrong. DevOps brings development, testing and operations closer together. |

**Main explanation:** From a testing view, one benefit of DevOps is a better view of non-functional quality characteristics, such as performance.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q028 · priority A

**FL-2.1.4 (K2)** Summarize how DevOps might have an impact on testing  
**Syllabus v4.0.1:** section 2.1.4, page 26–27  
**Why review:** New or changed wording

**Question:** A team has a CI pipeline, but its checks often fail because the test environment is unstable. What should the team do?

| | Option | Explanation |
|---|---|---|
| A | Let operations solve it without the development team | Wrong. DevOps depends on shared work. |
| B | Skip the automated checks until the next release | Wrong. This removes the fast feedback. |
| C | Report every failed check as a defect in the product | Wrong. Here the environment causes the failures, not the product. |
| ✅ D | Fix and maintain the environment as a team | Correct. A stable environment is part of a useful pipeline. |

**Main explanation:** A CI/CD pipeline needs setup and maintenance. Stable test environments are one of the things that it should support.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q029 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New or changed wording

**Question:** A team writes its test cases for a discount rule before it writes the code. The code is then written to pass these tests. Why is this an example of shift left?

| | Option | Explanation |
|---|---|---|
| A | The tests make later system testing unnecessary | Wrong. Shift left does not remove testing later in the lifecycle. |
| ✅ B | Testing starts before the code exists | Correct. Writing tests first moves testing to an earlier point. |
| C | The tests check the code without running it | Wrong. This is static testing. These tests run the code. |
| D | The users run the tests during development | Wrong. The team writes and runs these tests. |

**Main explanation:** Writing test cases before the code, and running the code against them during implementation, is a shift-left practice.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q030 · priority A

**FL-2.1.5 (K2)** Explain shift left  
**Syllabus v4.0.1:** section 2.1.5, page 27  
**Why review:** New or changed wording

**Question:** A team runs static analysis before any dynamic tests and starts feasible performance checks at component level. What do these choices have in common?

| | Option | Explanation |
|---|---|---|
| A | They replace system testing with cheaper checks | Wrong. They add early checks. System testing can still be needed. |
| B | They test the software without running it | Wrong. Static analysis does this, but performance checks run the software. |
| C | They are done by users before the release | Wrong. These checks are usually done by the team. |
| ✅ D | They move suitable test activities earlier | Correct. Both give feedback earlier in the lifecycle. |

**Main explanation:** Static analysis before dynamic testing and early non-functional testing at component level are both shift-left examples.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q031 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New or changed wording

**Question:** A retrospective shows that three defects came from missing rules in the requirements. The team now checks new requirements together with a tester. Which benefit does this show BEST?

| | Option | Explanation |
|---|---|---|
| A | Higher test independence | Wrong. Testers now work closer with the others. |
| B | Shorter test execution | Wrong. The change is about requirements, not about running tests. |
| C | More accurate test reports | Wrong. The scenario is not about reports. |
| ✅ D | Better quality of the test basis | Correct. Requirements are part of the test basis, and they become more complete. |

**Main explanation:** Retrospectives can improve the quality of the test basis, for example when the team finds and solves problems in the requirements.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q032 · priority A

**FL-2.1.6 (K2)** Explain how retrospectives can be used as a mechanism for process improvement  
**Syllabus v4.0.1:** section 2.1.6, page 28  
**Why review:** New or changed wording

**Question:** A retrospective reveals that QA and developers use different definitions of “ready to test.” Which result would BEST show process improvement?

| | Option | Explanation |
|---|---|---|
| A | The test manager writes a longer completion report | Wrong. A longer report does not solve the disagreement. |
| B | The QA team decides alone what "ready" means | Wrong. The developers still would not share the definition. |
| ✅ C | The team agrees on shared criteria and uses them | Correct. A shared definition improves cooperation. |
| D | The team runs each test twice to avoid disagreement | Wrong. Running tests twice does not define "ready to test". |

**Main explanation:** Shared expectations and follow-up improve cooperation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q033 · priority A

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** New or changed wording

**Question:** An app combines internal cart and tax modules, then calls an outside payment provider. Which check is at SYSTEM INTEGRATION level?

| | Option | Explanation |
|---|---|---|
| A | Check the tax function in isolation | Wrong. An isolated function is component testing. |
| ✅ B | Check the app-to-payment-provider interface | Correct. An external service interface is system integration. |
| C | Check cart-to-tax module messages | Wrong. Internal modules are component integration. |
| D | Ask users whether the whole purchase flow meets their needs | Wrong. Business readiness is acceptance testing. |

**Main explanation:** The test object decides the level. One function is component testing, two internal modules are component integration testing, and a connection to another system is system integration testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q034 · priority A

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** New or changed wording

**Question:** A tester checks complete end-to-end ordering in a representative build against the system specification. The external payment service is simulated. What is the main test level?

| | Option | Explanation |
|---|---|---|
| A | Component | Wrong. The object is the complete product, not a component. |
| B | Component integration | Wrong. The focus is more than an internal interface. |
| C | System integration | Wrong. The external service is simulated, and its interface is not the main focus. |
| ✅ D | System | Correct. The complete system and its behavior are the focus. |

**Main explanation:** System testing looks at the behavior of the complete product. Simulating an external service does not change the level, because the test object is still the whole system.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q035 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New or changed wording

**Question:** A tester derives cases from a payment requirement without inspecting code. Another tester derives cases from code branches. Which pair of test types is represented?

| | Option | Explanation |
|---|---|---|
| A | Functional and non-functional | Wrong. These describe a quality aspect, not the source of test cases. |
| ✅ B | Black-box and white-box | Correct. Specification-based is black-box; structure-based is white-box. |
| C | System and acceptance | Wrong. These are levels, not the two test types here. |
| D | Confirmation and regression | Wrong. These concern changes, not the basis for deriving cases. |

**Main explanation:** Black-box tests come from the specification. White-box tests come from the internal structure, such as the code. Both types can be used at any test level.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q036 · priority A

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** New or changed wording

**Question:** A banking app transfers money correctly, but its screen reader users do not hear the confirmation. Which testing is the MAIN focus for this issue?

| | Option | Explanation |
|---|---|---|
| A | Functional testing of the transfer | Wrong. The transfer already gives the correct result. |
| ✅ B | Non-functional testing of usability | Correct. The issue is how well people can use the app. |
| C | White-box testing of the confirmation | Wrong. The issue is not described from the code structure. |
| D | Confirmation testing of a fixed defect | Wrong. No fix has been made yet. |

**Main explanation:** Accessibility is part of how well a product can be used. It belongs to usability (also known as interaction capability), one of the eight non-functional quality characteristics.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q037 · priority A

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** New or changed wording

**Question:** A developer fixes a cart discount defect. A tester repeats the failing discount case and then checks totals with gift cards. Which statement is CORRECT?

| | Option | Explanation |
|---|---|---|
| ✅ A | The first is confirmation testing, the second is regression testing | Correct. First the fix is checked, then possible side effects. |
| B | The first is regression testing, the second is confirmation testing | Wrong. The two purposes are the other way around. |
| C | Both are confirmation testing, because the same defect is involved | Wrong. The gift card check looks for side effects. |
| D | Both are regression testing, because the code has changed | Wrong. The first test checks if the defect is fixed. |

**Main explanation:** Confirmation testing checks that the defect is fixed. Regression testing checks that the change has no bad effect on other parts.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q038 · priority A

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** New or changed wording

**Question:** A minor tax fix might also affect refund calculations in a connected service. What should guide the selection of regression tests?

| | Option | Explanation |
|---|---|---|
| ✅ A | Impact analysis of possibly affected areas | Correct. It shows which parts the change could affect. |
| B | The exact steps that showed the tax defect | Wrong. These steps check the fix, but they miss side effects. |
| C | The time that the developer spent on the fix | Wrong. A quick fix can still have a wide effect. |
| D | The test level where the defect was found | Wrong. Side effects can appear at other levels. |

**Main explanation:** Impact analysis shows which parts of the software a change could affect. This helps to choose regression tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q039 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New or changed wording

**Question:** A hotel uses a live booking system and is building a new loyalty app. Which event is a trigger for MAINTENANCE testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | The booking system moves to a new version of its database | Correct. A change in the environment of a live system is a trigger. |
| B | The team finds an unclear rule in the plan for the loyalty app | Wrong. The app is not live. This comes from static testing. |
| C | A component test of the loyalty app fails during development | Wrong. This is part of the normal development of a new product. |
| D | The product owner accepts the first design of the loyalty app | Wrong. Accepting a design does not change a live system. |

**Main explanation:** Triggers for maintenance testing are modifications, upgrades or migrations of the environment, and retirement of a live system.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q040 · priority A

**FL-2.3.1 (K2)** Summarize maintenance testing and its triggers  
**Syllabus v4.0.1:** section 2.3.1, page 31  
**Why review:** New or changed wording

**Question:** A production patch changes one payment rule in a very large app. What should decide the scope of maintenance testing?

| | Option | Explanation |
|---|---|---|
| A | The number of defects found in the last release | Wrong. Past defects are useful to know, but they do not define the scope of this change. |
| B | The number of changed lines of code and nothing else | Wrong. A small change can have a high risk. |
| ✅ C | The risk and size of the change, and the app size | Correct. All three factors affect the scope. |
| D | The time since the last full regression test | Wrong. Time alone does not show what the patch could affect. |

**Main explanation:** The scope of maintenance testing usually depends on the risk of the change, the size of the existing system and the size of the change.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
