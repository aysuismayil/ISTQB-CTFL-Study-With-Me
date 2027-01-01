# Coach review: Chapter 06 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-6.1: Tool Support for Testing · priority A

**Syllabus v4.0.1:** section 6.1, page 59  
**Why review:** New draft, not published

### Why do testers use tools?

Test tools support many test activities. Some run tests. Others help to plan, design, check or communicate.

For the exam, learn which type of tool supports which activity. The syllabus does not ask about products.

### Types of tools

The product names below are examples to help you remember. One product can belong to more than one type. For example, Postman can store test requests and also run them.

*Types of test tools*

| Type | How it helps | Example from daily QA work |
|---|---|---|
| Test management | Manages requirements, tests, defects and configuration | TestRail: link a test case to a story. Jira: manage the defect |
| Static testing | Supports reviews and static analysis | SonarQube or ESLint: find a broken coding rule |
| Test design and test implementation | Helps to create test cases, test data and test procedures | A data generator: create 200 test users |
| Test execution and test coverage | Supports automated test execution and measures coverage | Playwright or Postman: run the regression tests |
| Non-functional testing | Supports tests that are difficult or impossible by hand | JMeter: simulate 5,000 users |
| DevOps | Supports the delivery pipeline, workflow tracking, automated builds and CI/CD | GitHub Actions: build and test each code change |
| Collaboration | Supports communication | Slack or Confluence: discuss and document a decision |
| Scalability and deployment standardization | Gives the same environment again and again | Docker or a virtual machine: start a clean test environment |
| Any other tool that assists in testing | Depends on how the team uses it | A spreadsheet: compare the results of two builds |

### Practical QA example: One login story, many tools

1. I write the test cases in TestRail and link them to the Jira story.
2. A static analysis tool checks the new code before we run it.
3. I send valid and wrong logins to the API with Postman and save the requests as a collection.
4. GitHub Actions runs this collection after each code change.
5. One check fails. I report the defect in Jira with the request, the expected result and the actual result.
6. Before the release, a load testing tool simulates many logins at the same moment.

### Important terms

- **Test management tool:** A tool to manage requirements, tests, defects and versions.
- **Static analysis:** A tool checks code or a model without running it.
- **CI/CD:** A pipeline that builds, tests and delivers changes automatically.

### Common mistakes

- Thinking that a test tool must run tests.
- Mixing up static testing tools and test execution tools.
- Learning product names instead of the types of tools.

### Exam tips

- Look for the activity in the question: manage, check, design, run, measure or talk.
- “Without running the code” points to a static testing tool.
- “Impossible by hand” points to a non-functional testing tool.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-6.2: Benefits and Risks of Test Automation · priority A

**Syllabus v4.0.1:** section 6.2, page 59–60  
**Why review:** New draft, not published

### A tool alone is not enough

Buying a tool does not bring success by itself. The team needs effort to introduce it, to learn it and to maintain it. The benefits below are possible, not promised.

### Potential benefits

Time is saved on repeated work, such as regression tests, entering the same test data again, comparing results and checking coding standards.

Consistent and repeatable tests help to prevent simple human errors.

Measures such as coverage are more objective, and some are too complex to calculate by hand.

Information for test reports is easier to get: statistics, graphs, test progress, failure rates and execution times.

Shorter test runs can find defects earlier, give faster feedback and help the team to release sooner.

Testers get more time to design new, deeper and more effective tests.

### Potential risks

Expectations about the tool can be unrealistic.

Estimates of time, cost and effort can be wrong: for introducing the tool, maintaining the scripts and changing the manual process.

A tool may be used when manual testing fits better.

People may rely on the tool too much and stop thinking critically.

The team depends on the vendor. The vendor can close, retire or sell the tool, or give poor support.

Open-source software can be abandoned, or its parts may need frequent updates.

The tool may not be compatible with the development platform.

A tool may not meet the regulatory requirements or safety standards.

### Benefit or risk?

The exam can describe a short situation. First ask: does it help the team, or can it hurt the team?

*Examples from a QA team*

| Situation | Benefit or risk | Why |
|---|---|---|
| Postman checks run after each build and need two minutes | Benefit | Faster feedback |
| The UI scripts break each sprint, and nobody planned the repair time | Risk | Maintenance effort was underestimated |
| The dashboard shows passed and failed tests for each build | Benefit | Easier access to test information |
| A green pipeline is accepted without looking at what it tests | Risk | Too much trust in the tool |
| A tool checks if a page looks nice | Risk | Manual testing fits better |

### Practical QA example: Is it worth automating?

1. Our API regression tests take one day by hand before each release.
2. I automate the stable requests that we repeat most often in Postman.
3. GitHub Actions runs them after each code change and keeps the results.
4. I plan time in each sprint to update the collection.
5. A person still checks the look and feel of new pages.
6. Now we get feedback on the same day, and I have more time for exploratory testing.

### Important terms

- **Test automation:** Using software to run or support tests.
- **Regression testing:** Testing to check that a change did not break something else.
- **Vendor:** The company that sells or supports the tool.

### Common mistakes

- Thinking that automation replaces testers.
- Forgetting the cost of maintenance.
- Reading a potential benefit as a guaranteed result.

### Exam tips

- These questions are K1: you need to recall the lists.
- Read if the question asks for a benefit or for a risk.
- Be careful with options that promise too much about a tool.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
