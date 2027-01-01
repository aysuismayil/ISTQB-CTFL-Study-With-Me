# Coach review: Chapter 06 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### CH06-Q001 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A team keeps requirements in one file, test cases in another and defects in emails. Nobody can see which defects belong to which test. Which type of tool helps MOST?

| | Option | Explanation |
|---|---|---|
| ✅ A | Test management tool | Correct. For example, TestRail together with Jira can link requirements, tests and defects. |
| B | Static testing tool | Wrong. It supports reviews and static analysis. |
| C | Test execution tool | Wrong. It runs tests, but the team has a problem with managing information. |
| D | Collaboration tool | Wrong. It helps people to communicate, but it does not manage tests and defects. |

**Main explanation:** Test management tools support the management of requirements, tests, defects and configuration.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q002 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A tester wants a tool to find broken naming rules in the code before anyone runs it. Which type of tool fits BEST?

| | Option | Explanation |
|---|---|---|
| A | Non-functional testing tool | Wrong. It measures things like speed while the software runs. |
| ✅ B | Static testing tool | Correct. It checks the code without running it. |
| C | Test execution tool | Wrong. It needs software that can run. |
| D | Test management tool | Wrong. It organizes the work, but it does not check code. |

**Main explanation:** Finding broken naming rules without running the code is static analysis. Static testing tools support this.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q003 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A tester must check how a ticket site behaves with 5,000 users at the same moment. Why is a non-functional testing tool useful here?

| | Option | Explanation |
|---|---|---|
| A | It writes the test cases from the requirements | Wrong. This is typical for a test design tool. |
| B | It checks the code of the site without running it | Wrong. This is static analysis. |
| ✅ C | It supports a test that is very hard to do by hand | Correct. A load testing tool can simulate many users at the same moment. |
| D | It shows which defects are still open for the site | Wrong. This is typical for a test management tool. |

**Main explanation:** Some non-functional tests, such as load tests, are difficult or impossible to do by hand. The tool creates the load.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q004 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** Match each type of tool (1–4) with an example (A–D).  
1. Test design and implementation  
2. Test execution and coverage  
3. DevOps  
4. Scalability and deployment standardization  
A. Runs the regression tests and measures the branch coverage  
B. Builds and tests each code change, for example GitHub Actions  
C. Starts the same container for each tester, for example Docker  
D. Creates 200 test users with different countries and ages

| | Option | Explanation |
|---|---|---|
| A | 1A, 2D, 3B, 4C | Wrong. Creating test data (D) is test design and implementation. Running tests (A) is test execution. |
| B | 1D, 2A, 3C, 4B | Wrong. Building each change (B) is DevOps. The container (C) gives the same environment again. |
| C | 1D, 2B, 3A, 4C | Wrong. Measuring coverage (A) is test execution and coverage. Building each change (B) is DevOps. |
| ✅ D | 1D, 2A, 3B, 4C | Correct. Each type of tool matches its example. |

**Main explanation:** Look at the activity: create test data, run tests and measure coverage, automate the pipeline, or give everyone the same environment.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q005 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A tester uses a spreadsheet to compare the API results of two builds. Which statement about the spreadsheet is correct?

| | Option | Explanation |
|---|---|---|
| ✅ A | It is a test tool here, because it helps with testing | Correct. Any tool that assists in testing can be a test tool. |
| B | It is not a test tool, because it was made for office work | Wrong. What matters is how the team uses it. |
| C | It becomes a test tool after it is linked to a defect tracker | Wrong. No link is needed. |
| D | It would be a test tool if it could run the tests by itself | Wrong. Many test tools do not run tests. |

**Main explanation:** The list of tool types is not complete. A spreadsheet is a test tool when it assists in testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q006 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published

**Question:** A QA engineer automates 200 API checks in Postman. After each build, they send the same requests and compare the responses in the same way. Which potential benefit does this show BEST?

| | Option | Explanation |
|---|---|---|
| A | Less dependence on the tool vendor | Wrong. The team still depends on the tool. |
| B | Better estimates of the maintenance work | Wrong. Automation does not estimate its own maintenance. |
| ✅ C | Repeatable tests with fewer simple mistakes | Correct. The tool repeats the steps in the same way each time. |
| D | More time for the developers to fix defects | Wrong. The scenario is about how the checks are done. |

**Main explanation:** Greater consistency and repeatability help to prevent simple human errors.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q007 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published

**Question:** A team plans two days to automate its regression tests. Since then, the scripts have failed after each change of the screens, and the repairs take hours. Which risk did the team overlook?

| | Option | Explanation |
|---|---|---|
| A | An open-source tool that nobody updates | Wrong. The scripts are the problem, not the updates of the tool. |
| ✅ B | A wrong estimate of the maintenance effort | Correct. The team planned the start, but not the work that comes after it. |
| C | A tool that does not meet the safety rules | Wrong. The scenario has no safety rules. |
| D | Too much trust in the results of the tool | Wrong. The team notices the failures and repairs the scripts. |

**Main explanation:** Inaccurate estimates of the time, cost and effort for introducing a tool and maintaining the scripts are a risk of test automation.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q008 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published

**Question:** A QA lead writes a proposal for an automation tool. Which TWO points belong in the list of potential BENEFITS?

| | Option | Explanation |
|---|---|---|
| A | The same vendor delivers the tool and the support | Wrong. Depending on one vendor is a risk. |
| ✅ B | Earlier feedback about defects in a new build | Correct. Shorter execution times give faster feedback. |
| C | Extra work to make the tool fit the platform | Wrong. Poor compatibility with the platform is a risk. |
| ✅ D | Easier access to data, such as failure rates | Correct. Tools can collect and show this information for test reports. |
| E | Less critical thinking when people check results | Wrong. Relying on a tool too much is a risk. |

**Main explanation:** Faster feedback and easier access to test information are potential benefits. Vendor dependence, platform problems and too much trust are risks.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q009 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 60  
**Why review:** New draft, not published

**Question:** A team automates a check of how nice the new design looks. A person could judge it better and faster. Which risk of test automation is this?

| | Option | Explanation |
|---|---|---|
| A | The tool does not follow safety rules | Wrong. The example has no safety rules. |
| B | The tool vendor stops giving support | Wrong. The vendor is not the problem here. |
| C | An open-source tool is no longer updated | Wrong. The example says nothing about updates. |
| ✅ D | A tool is used where manual testing fits better | Correct. Not every test should be automated. |

**Main explanation:** Some tests need human judgment. Automating them is a known risk.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q010 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 60  
**Why review:** New draft, not published

**Question:** The company that sells a test tool closes. Nobody can fix or update the tool now. Which risk of test automation is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Dependence on the tool vendor | Correct. The team needs a company that no longer exists. |
| B | Unrealistic hopes about the tool | Wrong. The team did not expect too much. |
| C | Too much trust in the test results | Wrong. The results are not the problem. |
| D | Wrong estimates of the tool cost | Wrong. The problem is support, not cost. |

**Main explanation:** A vendor can close, sell the tool or give poor support. That is a risk of depending on it.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
