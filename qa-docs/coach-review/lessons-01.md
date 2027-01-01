# Coach review: Chapter 01 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-1.1: What is Testing? · priority C

**Syllabus v4.0.1:** section 1.1, page 15–16  
**Why review:** Normal check

### 1.1.1 Test Objectives

Testing is more than running the app and clicking buttons. It is a set of activities that help us find problems and check the quality of the software and its documents.

Testing can be static (we don't run the software, for example reviews and static analysis) or dynamic (we run the software).

Testing is not only verification (does it meet the specified requirements?). It is also validation (does it meet the needs of users and other stakeholders in real use?).

Typical test objectives: evaluate work products (requirements, user stories, designs, code), cause failures and find defects, reach the coverage we need, reduce the risk of poor quality, check that the specified requirements are met, check legal, contract, and regulatory rules, give stakeholders information to make decisions, build confidence in quality, and check that the product is complete and works the way stakeholders expect.

The objectives depend on the context: the work product, the test level, the risks, the SDLC, and business factors like time to market. A quick startup app and a banking app will not have the same test objectives.

### 1.1.2 Testing and Debugging

Testing and debugging are separate activities. Dynamic testing can trigger failures, and static testing can find defects directly. Debugging finds, analyzes, and removes the defects.

When dynamic testing triggers a failure, debugging usually means: reproduce the failure, diagnose it (find the defect), and fix the defect. Then confirmation testing checks that the fix works. It is best done by the same person who ran the first test. Regression testing can also check that the fix didn't break other parts.

When static testing finds a defect, debugging just removes it. There is nothing to reproduce or diagnose, because static testing finds defects directly and cannot cause failures.

### Practical QA example: Login bug in a mobile app

1. I test the login screen and see that a valid user gets "Invalid password" when the email has capital letters. That is testing: I found a failure.
2. I write a Jira bug with steps to reproduce, actual result, and expected result.
3. The developer reproduces it, finds that the email is compared case-sensitively, and fixes the code. That is debugging.
4. I re-test the same steps (confirmation testing) and run my login regression checklist (regression testing).

### Important terms

- **Testing:** Activities to find defects and evaluate the quality of software and related work products.
- **Static testing:** Testing without running the code, for example reviewing a user story.
- **Dynamic testing:** Testing by running the software.
- **Debugging:** Finding the defects that cause a failure, analyzing them, and removing them. A separate activity from testing.
- **Confirmation testing:** Re-testing to check that a fix really works.
- **Verification:** Checking whether the system meets the specified requirements.
- **Validation:** Checking whether the system meets the needs of users and other stakeholders in its real environment.

### Common mistakes

- Thinking testing is only running the software. Reviews are testing too.
- Thinking debugging is part of testing. In ISTQB terms, debugging is a separate, non-testing activity.
- Mixing up confirmation testing (re-test the fix) and regression testing (check nothing else broke).

### Exam tips

- If a question says "find the cause" or "fix the code", that is debugging, not testing.
- Watch for answers that say testing can prove there are no defects. That is always wrong.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-1.2: Why is Testing Necessary? · priority C

**Syllabus v4.0.1:** section 1.2, page 16–17  
**Why review:** Normal check

### 1.2.1 Testing’s Contributions to Success

Testing finds defects early and in a cost-effective way, so they can be fixed before users see them.

Testing gives information about quality at different stages, which helps the team decide things like "Are we ready to release?"

Testers also speak for the users. We think about how real people will use the product.

Sometimes testing is required by a contract, a law, or an industry rule.

### 1.2.2 Testing and Quality Assurance (QA)

People often say "QA" when they mean testing. In ISTQB terms they are different.

Testing is product-oriented and corrective: it supports reaching the right level of quality in the product. Testing is a major form of quality control (QC). Other forms include formal methods, simulation, and prototyping.

QA is process-oriented and preventive: it improves the way we work, based on the idea that a good process, followed correctly, gives a good product. QA covers both development and testing processes, and everyone on the project is responsible for it.

Test results help both: in testing they are used to fix defects, and in QA they give feedback on how well the development and test processes work.

### 1.2.3 Errors, Defects, Failures, and Root Causes

An error (mistake) is a human action, like misreading a requirement. People make errors because of time pressure, complex work, being tired, or not enough training.

A defect (bug, fault) is the result of the error inside a work product: source code, documentation like requirements or a test script, or a supporting work product like a build file.

A failure happens when the system does not do what it should, or does something it shouldn't, for example a wrong total. Some defects always cause a failure when executed, some only in special situations, and some never.

Errors and defects are not the only causes of failures. Environmental conditions can also cause them, for example when radiation or electromagnetic fields cause defects in firmware.

A root cause is the basic reason the problem happened, for example no time for requirement reviews. Root cause analysis helps prevent similar defects.

### Practical QA example: Wrong discount in an e-commerce checkout

1. Root cause: the team skipped the requirements review because of a tight deadline.
2. Error: the developer misread "10% off orders over $50" as "over or equal to $50".
3. Defect: the code uses >= 50 instead of > 50.
4. Failure: a customer with a cart of exactly $50.00 gets a discount they should not get.
5. Prevention idea (QA): add a short requirements review step to the sprint process.

### Important terms

- **Error (mistake):** A human action that produces a wrong result.
- **Defect (bug, fault):** A flaw in a work product, caused by an error.
- **Failure:** The system does not do what it should, or does something it shouldn't.
- **Root cause:** The main, basic reason a problem happened.
- **Quality assurance (QA):** Process-oriented, preventive activities. Everyone on the project is responsible for QA.
- **Quality control (QC):** Product-oriented, corrective activities. Testing is a major form of QC.

### Common mistakes

- Using "QA" and "testing" as the same thing on the exam.
- Calling the wrong total on screen a defect. What the user sees is the failure.
- Thinking every failure comes from a defect. Environment conditions can cause failures too.

### Exam tips

- Order to remember: root cause → error → defect → failure.
- Preventive + process-oriented = QA. Corrective + product-oriented = testing (a major form of QC).

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-1.3: Testing Principles · priority C

**Syllabus v4.0.1:** section 1.3, page 17–18  
**Why review:** Normal check

### The seven principles

1. Testing shows the presence, not the absence of defects. Testing can show that defects exist, but it can't prove there are none. It lowers the chance that defects stay hidden. Example: 200 checkout tests passed. That does not prove checkout has no bugs.

2. Exhaustive testing is impossible. Testing everything is not possible, except in trivial cases. Instead, we use test techniques, test case prioritization, and risk-based testing to focus. Example: a registration form with 8 fields has too many combinations.

3. Early testing saves time and money. Defects removed early don't cause more defects in later work products, and fewer failures happen later, so the cost of quality goes down. Start both static and dynamic testing as early as possible. Example: I review a user story and find a missing rule for expired coupons before any code is written.

4. Defects cluster together. A small number of components usually contains most of the defects or causes most failures (the Pareto principle). Predicted and actual clusters are an important input for risk-based testing. Example: most bugs in our app are in the payment module, so we test it more.

5. Tests wear out. If the same tests are repeated many times, they find fewer and fewer new defects. We may need to change existing tests and test data, and write new tests. But repeating the same tests can still be useful, for example in automated regression testing. Example: our regression suite has found nothing new for months, so we update and add test cases.

6. Testing is context dependent. There is no one way to test everything. Example: a medical app needs much more formal testing than a simple recipe app.

7. Absence-of-defects fallacy. It's a mistake to expect that verification alone makes a system successful. Even after testing all the requirements and fixing all defects, the system may not meet users' needs or business goals, or may be worse than competitors. Validation is needed too. Example: a shopping cart works perfectly, but users wanted guest checkout, and it is missing.

### Practical QA example: Principles in a real sprint

1. Early testing: I join backlog refinement and ask questions about the new "Save cart" story.
2. Defects cluster: past Jira bugs show the cart and payment area break most often, so I plan more tests there.
3. Tests wear out: I update old regression cases because they no longer find anything new.
4. Exhaustive testing is impossible: I use equivalence partitioning for the quantity field instead of trying every number.

### Important terms

- **Exhaustive testing:** Testing all possible inputs and preconditions. Not possible except in trivial cases.
- **Defect clustering:** Most defects are found in a small number of components.
- **Tests wear out:** Repeating the same tests finds fewer new defects over time (older name: pesticide paradox).
- **Absence-of-defects fallacy:** Expecting that verification alone (testing requirements and fixing defects) makes a system successful. Validation is needed too.

### Common mistakes

- Choosing "testing proves the software is correct". Testing cannot prove the absence of defects.
- Mixing up "tests wear out" and "defects cluster together".
- Thinking the absence-of-defects fallacy means "there are no defects". It means "no defects is not enough".

### Exam tips

- Most principle questions are scenarios. Look for the key idea: same tests again = tests wear out; one module with most bugs = defects cluster; wrong product built = absence-of-defects fallacy.
- Older study materials say "pesticide paradox". Syllabus v4.0 uses "tests wear out".
- Repeating tests is not always bad: automated regression tests are repeated on purpose.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-1.4: Test Activities, Testware and Test Roles · priority C

**Syllabus v4.0.1:** section 1.4, page 18–21  
**Why review:** Normal check

### 1.4.1 Test Activities and Tasks

Test planning: define the test objectives and choose the approach that best meets them within the context's limits.

Test monitoring and control: check progress against the plan (monitoring) and take action when needed (control).

Test analysis: study the test basis (requirements, user stories) to find testable features, then define and prioritize test conditions based on risk. We also check the test basis and test object for defects and testability. Analysis answers "WHAT to test?"

Test design: turn test conditions into test cases and other testware (like test charters), often using coverage items. Design also defines test data requirements, designs the test environment, and finds the needed infrastructure and tools. Design answers "HOW to test?"

Test implementation: create or get the testware needed to run tests, like test data. Organize test cases into test procedures and test suites, create manual and automated test scripts, arrange them in a test execution schedule, and build and check the test environment.

Test execution: run the tests by the schedule (manual or automated), compare actual and expected results, log the results, analyze anomalies to find their likely causes, and report them.

Test completion: at milestones (release, end of iteration, end of a test level), create change requests or backlog items for unresolved defects, archive or hand over useful testware, shut down the test environment to an agreed state, collect lessons learned, and write a test completion report.

These activities often happen iteratively or in parallel. They do not have to happen one strictly after another.

### 1.4.2 Test Process in Context

How we test depends on the context. Things that change our test process include: the stakeholders, the team's skills and experience, the business domain and its risks, technical factors (type of software, architecture), project limits (time, budget, scope), the organization, the SDLC, and the tools we have.

These factors affect the test strategy, test techniques, how much is automated, the coverage needed, how detailed the testware is, and test reporting.

### 1.4.3 Testware

Testware is everything we create during testing. Each activity has its own testware:

Planning: test plan, schedule, risk register, entry and exit criteria.

Monitoring and control: test progress reports, control directives, risk information.

Analysis: prioritized test conditions (for example acceptance criteria) and defect reports about defects in the test basis (if not fixed directly).

Design: prioritized test cases, test charters, coverage items, test data and environment requirements.

Implementation: test procedures, manual and automated test scripts, test suites, test data, test execution schedule, and test environment items such as stubs, drivers, simulators, and service virtualizations.

Execution: test logs and defect reports.

Completion: test completion report, action items, lessons learned, change requests.

### 1.4.4 Traceability

Traceability means we keep links between the test basis (requirements, user stories), the related testware (test conditions, risks, test cases), test results, and defects. It is important for effective test monitoring and test control.

Why it helps: we can evaluate coverage (which requirements have tests), see the remaining (residual) risk by tracing test results to risks, find the impact of changes, support audits and IT governance, and make test progress and completion reports easier for stakeholders to understand.

### 1.4.5 Roles in Testing

The syllabus describes two main roles.

Test management role: overall responsibility for the test process, the test team, and leading the test activities. Focus is on test planning, test monitoring, test control, and test completion. In Agile teams, some of these tasks may be done by the team.

Testing role: responsible for the engineering (technical) side of testing. Focus is on analysis, design, implementation, and execution.

Different people can take these roles, or one person can take both, depending on the context.

### Practical QA example: From user story to bug report (login and registration)

1. Analysis: I read the registration story and list test conditions: valid sign-up, email already used, weak password, missing required fields.
2. Design: for "weak password" I write test cases with inputs like 7 characters (too short) and 8 characters (minimum).
3. Implementation: I create the test data (test accounts), group the cases into a "Registration" suite in TestRail, and put them in execution order.
4. Execution: I run the suite, log results, and report a Jira bug when the API in Postman accepts a 7-character password.
5. Traceability: each test case is linked to the user story ID, so I can show which acceptance criteria are covered.

### Important terms

- **Test basis:** What we use to create tests, for example requirements or user stories.
- **Test condition:** Something we want to test (the WHAT).
- **Test case:** Preconditions, inputs, actions, expected results, and postconditions, based on test conditions (the HOW).
- **Test procedure:** The order in which we run test cases, with any setup steps.
- **Testware:** Work products created by the test activities, for example test plans, test cases, test logs, and reports.
- **Traceability:** The links between the test basis, testware, results, and defects.

### Common mistakes

- Mixing up analysis (WHAT to test) and design (HOW to test).
- Putting test procedures in design. They belong to implementation.
- Thinking the test activities must always run in a fixed order.

### Exam tips

- Learn the testware list per activity. Exams often ask which work product comes from which activity.
- "Test conditions" = analysis. "Test cases, test charters, coverage items" = design. "Test procedures, suites, scripts, test data" = implementation. "Test logs" = execution.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-1.5: Essential Skills and Good Practices in Testing · priority C

**Syllabus v4.0.1:** section 1.5, page 21–23  
**Why review:** Normal check

### 1.5.1 Generic Skills Required for Testing

Good testers have testing knowledge, and they are thorough, careful, curious, methodical, and pay attention to details. This helps find defects that are hard to find.

Communication is very important: active listening, being a team player, and explaining problems clearly.

Other useful skills: analytical and critical thinking, creativity, technical knowledge, and domain knowledge.

Testers often bring "bad news" (bugs), and people may blame the messenger. Test results can feel like criticism of the product and its author, and confirmation bias can make it hard to accept them. So we communicate defects and failures in a constructive way: neutral, factual, and about the product, not the person.

### 1.5.2 Whole Team Approach

The whole team approach comes from Extreme Programming. Anyone with the right knowledge and skills can do any task, and everyone is responsible for quality. The team shares one workspace (physical or virtual), which helps communication.

Testers work closely with business people (for example to write acceptance tests) and with developers (for example on the test strategy and automation).

Benefits: better team dynamics, better communication and collaboration, and synergy, because the team can use all its different skills for the project.

It is not always the best choice. For example, safety-critical systems may need a high level of test independence.

### 1.5.3 Independence of Testing

Independence can be at different levels: no independence (the author tests their own work), some (a teammate tests it), high (testers from outside the team but inside the company), very high (testers from outside the company).

Benefits: independent testers have different backgrounds, technical perspectives, and biases than the author, so they recognize different kinds of failures and defects. They can also check, challenge, or disprove assumptions stakeholders made during specification and implementation. But independence doesn't replace familiarity: developers can find many defects in their own code efficiently.

Drawbacks: independent testers can be isolated from the team, communication can suffer, the relationship can become "us vs. them", developers may feel less responsible for quality, and testers may be seen as a bottleneck or blamed for delays.

Most projects are best tested with several levels of independence, for example: developers do component and component integration testing, a test team does system and system integration testing, and business representatives do acceptance testing.

### Practical QA example: Reporting a bug in a friendly way (Jira)

1. Bad: "Your code is broken again. Cart total is wrong."
2. Better: "Summary: Cart total ignores coupon after quantity change. Steps to reproduce: 1) Add item, 2) Apply coupon SAVE10, 3) Change quantity to 2. Actual: total shows full price. Expected: 10% off the new total. Environment: Chrome 131, staging."
3. Whole team: I pair with the developer to agree on acceptance criteria before the next sprint, so this kind of bug is less likely.

### Important terms

- **Whole team approach:** Anyone with the needed skills can do any task, and everyone on the team is responsible for quality.
- **Independence of testing:** How separate the tester is from the author of the work product. Different biases help find different defects.
- **Confirmation bias:** Favoring information that agrees with what we already believe. It can make it hard for people to accept test results that disagree with their beliefs.

### Common mistakes

- Thinking more independence is always better. It has drawbacks too.
- Forgetting that developers lose a sense of responsibility for quality is a listed drawback.
- Thinking the whole team approach means "no testers". Testers are still part of the team.

### Exam tips

- For independence questions, check whether the answer is a benefit (different biases, challenges assumptions) or a drawback (isolation, bottleneck, less developer responsibility).
- Skill questions often focus on communication: neutral, factual, and constructive defect reporting.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
