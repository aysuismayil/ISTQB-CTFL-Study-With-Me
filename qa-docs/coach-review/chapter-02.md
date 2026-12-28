# Coach review: Chapter 02

Made by `node tools/build-review-pack.js`. Not independently validated yet.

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

**Question:** A tester checks how an app exchanges tokens with an external identity provider. Which level fits best?

| | Option | Explanation |
|---|---|---|
| A | Component testing | Wrong. The test is not about one isolated component. |
| B | Component integration testing | Wrong. The identity provider is outside the app, so this is not an interface between internal components. |
| ✅ C | System integration testing | Correct. The interface connects the app with an external service. |
| D | Acceptance testing | Wrong. The aim is to check an interface, not whether users accept the product. |

**Main explanation:** System integration testing checks the interfaces between the system and other systems or external services.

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

**Question:** A team moves repeated regression checks from people into its delivery pipeline. What is a likely benefit?

| | Option | Explanation |
|---|---|---|
| A | The automated checks no longer need upkeep | Wrong. Automated tests need maintenance when the product changes. |
| B | The users no longer need to try the product | Wrong. Testing from the user's view is still needed. |
| ✅ C | The risk of regressions becomes lower | Correct. Frequent automated regression tests show problems early. |
| D | The production system can no longer fail | Wrong. No set of checks can guarantee this. |

**Main explanation:** Automated regression tests in the pipeline reduce repeated manual work and lower the risk of regressions.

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

**Question:** A user story says that search results should appear "quickly". Before coding, a tester asks for a measurable target. Why is this an example of shift left?

| | Option | Explanation |
|---|---|---|
| A | A performance test is run earlier than planned | Wrong. No test has been run yet. |
| ✅ B | An unclear requirement is found before coding | Correct. A review of the story finds the problem early. |
| C | Later performance testing is no longer needed | Wrong. The target still has to be tested later. |
| D | A defect in the code is reported to the developer | Wrong. There is no code yet. |

**Main explanation:** The tester finds ambiguity before implementation.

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

**Question:** What should a team discuss in a retrospective to improve its testing?

| | Option | Explanation |
|---|---|---|
| A | Who caused the most defects in the release | Wrong. Blame does not improve the process. |
| B | Which open defects to fix first | Wrong. This is defect management, not a retrospective. |
| C | How many tests each tester has run | Wrong. This number alone does not show what to improve. |
| ✅ D | What went well and what to improve | Correct. These answers lead to improvement actions. |

**Main explanation:** In a retrospective, participants discuss what was successful, what was not, and how to improve. The team records the results and follows them up.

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

**Main explanation:** Accessibility is part of how well a product can be used, so it belongs to non-functional testing.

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
**Why review:** New or changed wording; Short K2 question: check that it asks for understanding, not only memory

**Question:** Which event is a trigger for maintenance testing?

| | Option | Explanation |
|---|---|---|
| ✅ A | An upgrade of the platform that a live system runs on | Correct. A change in the environment of a live system needs maintenance testing. |
| B | A first draft of the requirements for a new product | Wrong. The product does not exist yet. |
| C | A failed component test during initial development | Wrong. This is part of normal development testing. |
| D | A review of the test plan for a new product | Wrong. This is static testing of a new work product. |

**Main explanation:** Triggers for maintenance testing are modifications, upgrades or migrations of the environment, and retirement of the system.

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

---

### CH02-Q021 · priority C

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** Normal check

**Question:** A team changes from a long sequential release to monthly working increments. A tester proposes the same once-at-the-end test cycle. What is the BEST response?

| | Option | Explanation |
|---|---|---|
| A | Keep the old cycle because the product is still the same | Wrong. The lifecycle affects timing even if the product stays the same. |
| B | Run acceptance tests only in the first increment | Wrong. Acceptance testing only in the first increment misses later changes. |
| C | Replace all dynamic testing with document reviews | Wrong. Reviews help but do not replace dynamic checks of each increment. |
| ✅ D | Plan testing and regression checks in each increment | Correct. Every working increment needs timely feedback and regression checks. |

**Main explanation:** Every working increment needs timely feedback and regression checks.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q022 · priority C

**FL-2.1.1 (K2)** Explain the impact of the chosen software development lifecycle on testing  
**Syllabus v4.0.1:** section 2.1.1, page 25  
**Why review:** Normal check

**Question:** In a sequential project, the team has approved detailed specifications but no executable build yet. Which combination of activities is MOST suitable now?

| | Option | Explanation |
|---|---|---|
| ✅ A | Review specifications and derive test cases | Correct. Early reviews, analysis and design are possible before code exists. |
| B | Perform system performance tests and release the app | Wrong. A system build does not exist for these checks. |
| C | Run full regression tests against the missing build | Wrong. Regression execution needs software to run. |
| D | Wait for a complete build before doing any QA work | Wrong. Testing work can begin before a build exists. |

**Main explanation:** Early reviews, analysis and design are possible before code exists.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q033 · priority C

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** Normal check

**Question:** An app combines internal cart and tax modules, then calls an outside payment provider. Which check is at SYSTEM INTEGRATION level?

| | Option | Explanation |
|---|---|---|
| A | Check the tax function in isolation | Wrong. An isolated function is component testing. |
| ✅ B | Check the app-to-payment-provider interface | Correct. An external service interface is system integration. |
| C | Check cart-to-tax module messages | Wrong. Internal modules are component integration. |
| D | Ask users whether the whole purchase flow meets their needs | Wrong. Business readiness is acceptance testing. |

**Main explanation:** An external service interface is system integration.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q034 · priority C

**FL-2.2.1 (K2)** Distinguish the different test levels  
**Syllabus v4.0.1:** section 2.2.1, page 28–29  
**Why review:** Normal check

**Question:** A tester checks complete end-to-end ordering in a representative build against the system specification. The external payment service is simulated. What is the main test level?

| | Option | Explanation |
|---|---|---|
| A | Component | Wrong. The object is the complete product, not a component. |
| B | Component integration | Wrong. The focus is more than an internal interface. |
| C | System integration | Wrong. The external service is simulated, and its interface is not the main focus. |
| ✅ D | System | Correct. The complete system and its behavior are the focus. |

**Main explanation:** The complete system and its behavior are the focus.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q035 · priority C

**FL-2.2.2 (K2)** Distinguish the different test types  
**Syllabus v4.0.1:** section 2.2.2, page 29–30  
**Why review:** Normal check

**Question:** A tester derives cases from a payment requirement without inspecting code. Another tester derives cases from code branches. Which pair of test types is represented?

| | Option | Explanation |
|---|---|---|
| A | Functional and non-functional | Wrong. These describe a quality aspect, not the source of test cases. |
| ✅ B | Black-box and white-box | Correct. Specification-based is black-box; structure-based is white-box. |
| C | System and acceptance | Wrong. These are levels, not the two test types here. |
| D | Confirmation and regression | Wrong. These concern changes, not the basis for deriving cases. |

**Main explanation:** Specification-based is black-box; structure-based is white-box.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH02-Q037 · priority C

**FL-2.2.3 (K2)** Distinguish confirmation testing from regression testing  
**Syllabus v4.0.1:** section 2.2.3, page 30–31  
**Why review:** Normal check

**Question:** A developer fixes a cart discount defect. A tester reruns the failing discount case and then checks totals with gift cards. Which statement is CORRECT?

| | Option | Explanation |
|---|---|---|
| ✅ A | The first is confirmation; the second is regression | Correct. The original failure is confirmed fixed, then other behavior is checked. |
| B | Both are only confirmation tests | Wrong. The gift-card check looks for a side effect. |
| C | The first is regression; the second is confirmation | Wrong. The order of the two purposes is reversed. |
| D | Neither test is needed once the code compiles | Wrong. Compilation does not prove the behavior works. |

**Main explanation:** The original failure is confirmed fixed, then other behavior is checked.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
