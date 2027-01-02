# Coach review: Chapter 02 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-2.1: Testing in the Context of a Software Development Lifecycle · priority C

**Syllabus v4.0.1:** section 2.1, page 25–28  
**Why review:** Normal check

### 2.1.1 How the SDLC changes testing

The development lifecycle shapes when testing happens, how much we document, what we automate, and what testers do. In a sequential project, we can review requirements early, but usually run the software later when code exists.

In short iterations, each new working increment needs quick feedback and regression testing. Agile teams expect changing needs, lighter documents, and useful automation. The right testing approach depends on the project.

### 2.1.2 Good practices in any lifecycle

Pair each development activity with a matching test activity. Review draft work products early. Give each test level its own objective, and start analysis and design during the matching development phase. This avoids gaps and repeated work.

### 2.1.3 Test-first approaches

TDD: write a failing test, write code to pass it, then improve the code. ATDD: agree on acceptance criteria and tests before building the feature. BDD: describe expected behavior in simple language, often Given/When/Then. All three define tests before code.

### 2.1.4 DevOps and testing

Development, testing, and operations work together with fast feedback. CI/CD pipelines can run component checks, static analysis, and regression tests after changes. This helps find problems early, but the pipeline and automated tests need upkeep. Human testing from the user view is still useful.

### 2.1.5 Shift left

Do testing work earlier: review a user story, design tests before coding, use static analysis, and run checks in CI. Shift left does not mean stopping system or acceptance testing later. Some upfront effort can save costly rework.

### 2.1.6 Retrospectives

After an iteration or release, the team discusses what worked, what did not, and one concrete change to try. Record the action and follow up next time. A retrospective can improve testware, the test basis, teamwork, and test speed.

### Practical QA example: A checkout story in a short sprint

1. Before coding, I review the story and ask what happens when a coupon has expired.
2. The team writes acceptance examples; developers add automated checks for the discount logic.
3. When code is ready, I test checkout from the user view and run a focused regression check.
4. At the retrospective, we agree to add missing coupon rules to stories before the next sprint.

### Important terms

- **SDLC:** The way a team organizes software work over time.
- **TDD:** Tests guide coding: test first, code, then refactor.
- **ATDD:** Acceptance criteria and tests are agreed before the feature is built.
- **BDD:** Expected behavior expressed in easy-to-read examples.
- **DevOps:** Development and operations collaborate, often using automated delivery and fast feedback.
- **Shift left:** Moving suitable test activities earlier in the lifecycle.
- **Retrospective:** A team meeting to learn from work and agree on improvements.

### Common mistakes

- Thinking Agile means no test documentation or no planning.
- Thinking a CI pipeline removes the need for user-focused testing.
- Thinking shift left removes testing at later levels.

### Exam tips

- Match the question to the lifecycle and timing.
- Remember TDD, ATDD, and BDD all define tests before implementation.
- A retrospective is useful only when improvement actions are followed up.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-2.2: Test Levels and Test Types · priority C

**Syllabus v4.0.1:** section 2.2, page 28–30  
**Why review:** Normal check

### 2.2.1 Five test levels

A test level tells us what part of the product is being tested and for what purpose. Component testing checks one unit in isolation. Component integration checks connections between components. System testing checks the whole product. System integration checks its connections to other systems and services. Acceptance testing checks readiness for business use, ideally with intended users.

Levels can overlap in time. Tell them apart by the test object, objective, test basis, likely defects, and who performs the work.

Acceptance testing has six main forms. All of them check if the system is ready to be used.

*Six main forms of acceptance testing*

| Form | What it is about |
|---|---|
| User acceptance testing (UAT) | Does the system meet the needs of its intended users? |
| Operational acceptance testing | Can the operations team run it, for example with backup and restore? |
| Contractual acceptance testing | Does it meet the criteria in the contract? |
| Regulatory acceptance testing | Does it follow the laws, rules and standards? |
| Alpha testing | People outside the development team test it at the place of the developers |
| Beta testing | Users test it in their own environment |

### 2.2.2 Four test types

A test type tells us what quality aspect or view we test. Functional testing checks what the product does. Non-functional testing checks how well it behaves. The table shows the eight quality characteristics that it covers. Black-box testing derives tests from expected behavior without using internal structure. White-box testing uses internal structure, such as code or architecture.

Any of these four types may be used at any test level. A level and a type answer different questions.

*Eight non-functional quality characteristics (ISO/IEC 25010)*

| Characteristic | Example question |
|---|---|
| Performance efficiency | Does the page open in two seconds? |
| Compatibility | Does the app work together with other systems? |
| Usability (also known as interaction capability) | Can users reach their goal easily? |
| Reliability | Does it keep working for 48 hours? |
| Security | Is the data safe from people without permission? |
| Maintainability | Can developers change it easily? |
| Portability (also known as flexibility) | Can it move to a new platform? |
| Safety | Does it avoid danger for people and the environment? |

### 2.2.3 After a change

Confirmation testing checks whether the reported defect is fixed, often by rerunning the failing steps. Regression testing checks whether the change harmed other behavior. An impact analysis helps select the right regression scope. Both can be needed at any test level.

### Practical QA example: A login fix and its connected service

1. A developer checks the password rule in one function: component level. The team checks the connection between login and a local session module: component integration.
2. I test login in the full app: system level. I check the app with its external identity provider: system integration.
3. A user checks that sign-in supports the business workflow: acceptance. After a fix, I rerun the failing case for confirmation and check related account flows for regression.

### Important terms

- **Test level:** A group of tests focused on a part or stage of the system.
- **Test type:** A group of tests focused on a quality aspect or testing view.
- **Component integration testing:** Testing connections between components inside a system.
- **System integration testing:** Testing connections between the system and external systems or services.
- **Functional testing:** Checking what the product does.
- **Non-functional testing:** Checking how well the product works.
- **Black-box testing:** Deriving tests from expected behavior without looking inside.
- **White-box testing:** Deriving tests from internal structure.
- **Regression testing:** Checking that a change did not harm existing behavior.

### Common mistakes

- Calling an external API check component integration testing.
- Treating functional testing as a level instead of a type.
- Using confirmation and regression as if they meant the same thing.

### Exam tips

- Ask: What object is tested? That points to the level.
- Ask: What quality or view is tested? That points to the type.
- Same failing steps after a fix = confirmation; nearby existing behavior = regression.
- UAT is only one of the six main forms of acceptance testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-2.3: Maintenance Testing · priority C

**Syllabus v4.0.1:** section 2.3, page 31  
**Why review:** Normal check

### 2.3.1 Testing a system already in use

Maintenance testing happens when an operational system changes or its environment changes. Test the change itself and check for unwanted effects in unchanged areas. The scope depends on change risk, system size, and change size.

Triggers include a planned enhancement or urgent fix; a platform upgrade or data migration; and retirement of a system. For retirement, check data archiving and the ability to restore or retrieve data when required. Impact analysis helps decide what to retest.

### Practical QA example: A production mobile app moves to a new login provider

1. I review the affected login and account flows and the risks of migrating user records.
2. I check that existing users can sign in through the new provider and that migrated records are correct.
3. I run regression checks on password reset and account recovery. I record the coverage and any gaps for the release decision.

### Important terms

- **Maintenance testing:** Testing changes to a system that is already in use.
- **Impact analysis:** Finding which areas might be affected by a change.
- **Migration:** Moving a system or its data to a different environment.
- **Retirement:** Taking a system out of service, often with data archiving requirements.

### Common mistakes

- Thinking maintenance testing only means retesting bug fixes.
- Skipping data conversion checks during migration.
- Testing a change without checking likely effects on unchanged parts.

### Exam tips

- Remember the three trigger groups: modification, migration or upgrade, retirement.
- Scope follows risk, system size, and size of change.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
