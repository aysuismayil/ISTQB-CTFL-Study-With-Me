# Coach review: Chapter 06

Made by `node tools/build-review-pack.js`. Not independently validated yet.

### CH06-Q001 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A team keeps requirements, tests and defects in separate files. Nobody can see which defects belong to which test. Which type of tool helps MOST?

| | Option | Explanation |
|---|---|---|
| ✅ A | Test management tool | Correct. It keeps requirements, tests and defects together and links them. |
| B | Static testing tool | Wrong. It helps with reviews and static analysis. |
| C | Test execution tool | Wrong. It runs tests, but the team has a problem with information. |
| D | Collaboration tool | Wrong. It helps people talk, but it does not link tests with defects. |

**Main explanation:** Test management tools help to manage requirements, tests, defects and configuration in one place.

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
| A | It writes the test cases from the requirements | Wrong. That is the job of a test design tool. |
| B | It checks the code of the site without running it | Wrong. That is static analysis. |
| ✅ C | It makes a test possible that people cannot do by hand | Correct. Nobody can bring 5,000 people to click at the same moment. |
| D | It shows which defects are still open for the site | Wrong. That is the job of a test management tool. |

**Main explanation:** Some non-functional tests, such as load tests, are very hard or impossible to do by hand. The tool creates the load.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q004 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** After every code change, the software must be built, tested and deployed without manual steps. Which type of tool supports this MOST directly?

| | Option | Explanation |
|---|---|---|
| A | Test design tool | Wrong. It helps to create test cases and test data. |
| B | Static testing tool | Wrong. It can be one step in the pipeline, but it does not build or deploy. |
| C | Collaboration tool | Wrong. It helps people to communicate. |
| ✅ D | DevOps tool | Correct. It supports automated builds and the CI/CD pipeline. |

**Main explanation:** DevOps tools support the delivery pipeline: automated builds, tests and deployment.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q005 · priority A

**FL-6.1.1 (K2)** Explain how different types of test tools support testing  
**Syllabus v4.0.1:** section 6.1.1, page 59  
**Why review:** New draft, not published

**Question:** A tester uses a spreadsheet to compare the test results of two builds. Which statement about the spreadsheet is correct?

| | Option | Explanation |
|---|---|---|
| ✅ A | It is a test tool here, because it helps with testing | Correct. Any tool that helps with testing can be a test tool. |
| B | It is not a test tool, because it was made for office work | Wrong. What matters is how the team uses it. |
| C | It becomes a test tool after it is linked to a defect tracker | Wrong. No link is needed. |
| D | It would be a test tool if it could run the tests by itself | Wrong. Many test tools do not run tests. |

**Main explanation:** The name of the product does not matter. A spreadsheet is a test tool when it supports testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q006 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published; Very similar to CH06-Q007; Very similar to CH06-Q008

**Question:** Which of these is a potential BENEFIT of test automation?

| | Option | Explanation |
|---|---|---|
| A | The tool needs no maintenance after setup | Wrong. Scripts and tools need maintenance. |
| B | People no longer need to think about results | Wrong. Too much trust in the tool is a risk. |
| ✅ C | Regression tests need less manual work | Correct. The tool repeats the same tests, so people save time. |
| D | The vendor decides the test strategy | Wrong. The team decides the strategy. Depending on a vendor is a risk. |

**Main explanation:** Automation saves time on work that repeats, such as regression tests.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q007 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published; Very similar to CH06-Q008

**Question:** Which of these is a potential RISK of test automation?

| | Option | Explanation |
|---|---|---|
| A | Faster feedback about a new build | Wrong. This is a benefit. |
| ✅ B | Script maintenance is underestimated | Correct. Teams often plan too little time for maintenance. |
| C | Tests run in the same order each time | Wrong. This is a benefit, because the results are easy to repeat. |
| D | Coverage is easier to measure | Wrong. This is a benefit. |

**Main explanation:** Wrong estimates of time, cost and maintenance effort are a typical risk.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH06-Q008 · priority A

**FL-6.2.1 (K1)** Recall the benefits and risks of test automation  
**Syllabus v4.0.1:** section 6.2.1, page 59–60  
**Why review:** New draft, not published

**Question:** Which TWO of these are potential benefits of test automation?

| | Option | Explanation |
|---|---|---|
| A | The team depends on one vendor | Wrong. This is a risk. |
| ✅ B | There are fewer simple human errors | Correct. A tool repeats the steps in the same way each time. |
| C | The tool may not fit the platform | Wrong. This is a risk. |
| ✅ D | Testers get more time to design new tests | Correct. The tool does the repeated work. |
| E | People trust the tool too much | Wrong. This is a risk. |

**Main explanation:** Consistent execution prevents simple mistakes, and testers get time for deeper tests.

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
