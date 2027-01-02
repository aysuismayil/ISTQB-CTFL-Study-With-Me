# Coach review: Chapter 03 questions

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

### CH03-Q001 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** Which item can a team check with a review, without running any software?

| | Option | Explanation |
|---|---|---|
| A | The memory use of the app during a call | Wrong. Memory use can only be measured during execution. |
| B | The response time of the login page | Wrong. Response time is measured while the software runs. |
| ✅ C | A test plan for the next release | Correct. People can read and understand a test plan, so they can review it. |
| D | The number of users the server can handle | Wrong. This needs a load test, which is dynamic. |

**Main explanation:** A review needs only a work product that people can read. Memory use, response time and load can be measured only while the software runs.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q002 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** What does a work product need so that a tool can check it with static analysis?

| | Option | Explanation |
|---|---|---|
| A | A test environment that is close to production | Wrong. Static analysis does not run the software. |
| B | The approval of the product owner | Wrong. Approval is not a technical condition. |
| C | Test cases with expected results | Wrong. Static analysis does not need test cases. |
| ✅ D | A structure, such as code or a formal syntax | Correct. The tool compares the work product with the rules of this structure. |

**Main explanation:** For static analysis, a work product needs a structure to check against, such as a model, code or text with a formal syntax.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q003 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** Which work product is usually NOT suitable for static testing?

| | Option | Explanation |
|---|---|---|
| A | A test charter for an exploratory session | Wrong. A charter is short readable text, so it can be reviewed. |
| B | A user story in the backlog | Wrong. People can read and discuss a user story. |
| C | A contract with a supplier | Wrong. A contract is a readable document and can be reviewed. |
| ✅ D | Third-party executable code | Correct. It is hard for people to read, and there can be legal reasons not to analyze it with tools. |

**Main explanation:** Almost any work product can be examined with static testing. Third-party executable code is an exception, because it is hard to understand and a license may not allow tools to analyze it.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q004 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** A team wants to check its testware with static testing. Which statement is CORRECT?

| | Option | Explanation |
|---|---|---|
| ✅ A | Test cases and test charters can be reviewed like other documents | Correct. Almost any work product that people can read can be reviewed. |
| B | Test scripts have to run before someone can review them | Wrong. Scripts are code. People can review them without running them. |
| C | Test plans can be reviewed after the test results are known | Wrong. A review of the plan is most useful before testing starts. |
| D | Testware needs a formal syntax before people can review it | Wrong. Tools need a structure. People can review normal text. |

**Main explanation:** Test plans, test cases, test procedures and test charters are readable work products, so a review works for them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q005 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** A team has a static analysis tool and also does reviews. For which work product should it plan a review, because the tool is not suitable?

| | Option | Explanation |
|---|---|---|
| A | The source code of a Java class | Wrong. Code has a structure, so tools can check it. |
| B | A configuration file in XML format | Wrong. XML has a formal syntax, so tools can check it. |
| ✅ C | A contract written in normal language | Correct. People can read it, but it has no formal structure for a tool. |
| D | A model in a formal notation | Wrong. A tool can compare the model with the rules of the notation. |

**Main explanation:** Reviews need a text that people can understand. Static analysis needs a structure that a tool can check.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q006 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New or changed wording

**Question:** During a story review, a tester finds that the refund rule is missing. No code exists yet. What value of static testing does this show?

| | Option | Explanation |
|---|---|---|
| A | The refund feature is now proven correct | Wrong. A review does not prove that something is correct. |
| ✅ B | Defects can be found early, before they reach the code | Correct. Fixing the story now is easier than changing finished code later. |
| C | Failures can be seen earlier in production | Wrong. No software was run, so no failure was seen. |
| D | Dynamic testing of the refund feature is no longer needed | Wrong. Both kinds of testing are still needed. |

**Main explanation:** Static testing can start before any code exists. It can find gaps, conflicts and unclear rules in the requirements, when a fix is still cheap.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q007 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New or changed wording

**Question:** A manager says: "Reviews take time, so they make the project more expensive." What is the BEST answer?

| | Option | Explanation |
|---|---|---|
| A | Reviews cost more than they save, but they improve teamwork | Wrong. They can improve teamwork, but the total cost is usually lower too. |
| B | Reviews save money when a tool does them instead of people | Wrong. Reviews by people also save money. |
| ✅ C | Reviews take time, but less rework later usually saves more | Correct. Defects that are found early need less time and effort to fix. |
| D | Reviews are free, because they need no test environment | Wrong. Reviews need the time of people. |

**Main explanation:** Reviews can be expensive to do, but the total project cost is usually much lower, because less time is needed for fixing defects later.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q008 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New or changed wording

**Question:** Which defect can static testing find, but dynamic testing cannot?

| | Option | Explanation |
|---|---|---|
| A | A wrong total shown in the cart | Wrong. Running the cart can show a wrong total. |
| B | A slow search page under heavy load | Wrong. You see this only when the software runs. |
| ✅ C | Code that can never be reached | Correct. Unreachable code never runs, so a dynamic test cannot show it. |
| D | A crash after pressing the Pay button twice | Wrong. Dynamic testing can show this failure. |

**Main explanation:** Dynamic testing finds only problems in code that runs. Static testing also finds problems such as unreachable code or design patterns that were not used as planned.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q009 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New or changed wording

**Question:** A product owner, a developer, and a tester review the same requirement together. Besides finding defects, what is another benefit?

| | Option | Explanation |
|---|---|---|
| ✅ A | They build a shared understanding of what is needed | Correct. Static testing improves communication between the people involved. |
| B | They know that the feature will be fast enough | Wrong. Performance is measured while the software runs. |
| C | They need fewer test levels after development | Wrong. A review does not replace later test levels. |
| D | They can write the code without acceptance criteria | Wrong. Clear acceptance criteria are still needed. |

**Main explanation:** A review gives people with different roles the chance to agree on the meaning of a requirement before it is built.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q010 · priority A

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** New or changed wording

**Question:** A team adds a static analysis tool to its pipeline. What is a realistic result?

| | Option | Explanation |
|---|---|---|
| A | Most usability problems for real users are found by the tool automatically | Wrong. Real use needs people and running software. |
| B | Developers no longer need to review the code | Wrong. Tools and reviews find different problems. |
| ✅ C | Some code defects are found with less effort than in dynamic testing | Correct. Tools find certain code defects quickly, and no test cases are needed. |
| D | All code defects are found before dynamic testing starts | Wrong. Static analysis finds only some kinds of defects. |

**Main explanation:** Static analysis can find some code defects with less effort than dynamic testing. It usually leads to fewer code defects, but reviews and dynamic tests are still needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q011 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New or changed wording

**Question:** What is a key difference between static and dynamic testing?

| | Option | Explanation |
|---|---|---|
| A | Static testing is done by tools only; dynamic testing is done by people only | Wrong. Both can be done by people and with tools. |
| ✅ B | Static testing finds defects directly; dynamic testing shows failures that are then analyzed | Correct. In dynamic testing, you see a failure first and then look for the defect behind it. |
| C | Static testing shows failures directly; dynamic testing finds defects in documents | Wrong. This mixes up the two approaches. |
| D | Static testing is done after release; dynamic testing is done before coding | Wrong. Static testing can start very early, and dynamic testing needs software. |

**Main explanation:** Static testing finds the defect itself in the work product. Dynamic testing causes a failure, and the defect behind it is found later, during debugging.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q012 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New or changed wording

**Question:** A project lead wants to stop reviews, because "dynamic testing will find the same defects later". What is the BEST answer?

| | Option | Explanation |
|---|---|---|
| A | This is right, because both find the same types of defects | Wrong. Some types of defects are found by only one of them. |
| B | This is right for documents, but reviews are needed for code | Wrong. Documents cannot run, so they need static testing. |
| C | This is wrong, because reviews show failures and tests show defects | Wrong. It is the other way around. |
| ✅ D | This is wrong, because each of them finds some defects better | Correct. They have the same goal, but they support each other. |

**Main explanation:** Static and dynamic testing both aim to find defects. They find different types of defects, so a team needs both.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q013 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New or changed wording

**Question:** A team wants to measure two things: maintainability of the code and response time of a page. Which approach fits?

| | Option | Explanation |
|---|---|---|
| A | Dynamic testing for maintainability, and static testing for response time | Wrong. This is the wrong way around. |
| ✅ B | Static testing for maintainability, dynamic testing for response time | Correct. Maintainability does not depend on running the code. Response time does. |
| C | Dynamic testing for both | Wrong. Maintainability is checked without running the code. |
| D | Static testing for both | Wrong. Response time needs running software. |

**Main explanation:** Static testing can measure quality that does not depend on running the code, such as maintainability. Dynamic testing can measure quality that does, such as performance efficiency.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q014 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New or changed wording

**Question:** Some error-handling code runs only in a very rare situation. Why can static testing help here?

| | Option | Explanation |
|---|---|---|
| ✅ A | It can check code paths that are hard to reach in dynamic testing | Correct. Reviewers and tools can look at any path without triggering it. |
| B | It measures how long the rare path takes | Wrong. Timing is measured during execution. |
| C | It proves that the rare path never fails | Wrong. No testing can prove there are no defects. |
| D | It makes the rare situation happen more often during the test run | Wrong. Static testing does not run the code. |

**Main explanation:** Dynamic testing must first create the rare situation. Static testing can examine the same code directly, so it is easier to find defects on paths that run seldom.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q015 · priority A

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** New or changed wording

**Question:** Which defect is usually easier and cheaper to find with static testing?

| | Option | Explanation |
|---|---|---|
| A | A button that does not react on one specific phone model | Wrong. You need to run the app on that phone. |
| ✅ B | Two requirements that contradict each other | Correct. Reading and comparing the requirements shows the contradiction. |
| C | A page that freezes with 1,000 users | Wrong. This needs a dynamic load test. |
| D | A payment that fails when the network drops | Wrong. You need running software to see this failure. |

**Main explanation:** Requirement defects, such as conflicts, gaps and unclear words, are typical for static testing. The other three problems appear only while the software runs.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q016 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New or changed wording

**Question:** What is a main benefit of early and frequent feedback from stakeholders?

| | Option | Explanation |
|---|---|---|
| ✅ A | Possible quality problems are noticed early | Correct. Early feedback gives the team time to react. |
| B | Testers can skip regression testing | Wrong. Changes still need regression testing. |
| C | Stakeholders take over the test design from the testers | Wrong. Stakeholders give feedback. Test design stays with the team. |
| D | The team can stop writing requirements | Wrong. Feedback improves requirements. It does not replace them. |

**Main explanation:** When stakeholders give feedback early and often, the team learns about possible quality problems in time to solve them.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q017 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New or changed wording

**Question:** Stakeholders see the product for the first time just before release. What is a likely risk?

| | Option | Explanation |
|---|---|---|
| A | The test environment is not ready for system testing | Wrong. This does not depend on the stakeholders' feedback. |
| B | The static analysis tool finds fewer code defects | Wrong. The tool does not depend on feedback from stakeholders. |
| C | The team has to write all its regression tests again | Wrong. Late feedback does not automatically change these tests. |
| ✅ D | The product does not match their needs, and rework is costly | Correct. Little contact during the work often leads to late changes. |

**Main explanation:** Without early feedback, the product may not meet the vision of the stakeholders. This can lead to costly rework, missed deadlines or a failed project.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q018 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New or changed wording

**Question:** How does frequent feedback help a team with changing requirements?

| | Option | Explanation |
|---|---|---|
| ✅ A | The team understands changes earlier and can build them sooner | Correct. Regular contact makes changes clear early. |
| B | The stakeholders agree to stop changes after the first sprint | Wrong. Requirements can still change. |
| C | The changed features need less testing than new ones | Wrong. Changed features need tests, and nearby features need regression tests. |
| D | The team can collect the changes and build them at the end | Wrong. This delays the changes instead of helping with them. |

**Main explanation:** With early and frequent feedback, the team learns about changes soon and understands them better.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q019 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New or changed wording

**Question:** Frequent feedback helps a team decide where to focus. On what should the team focus?

| | Option | Explanation |
|---|---|---|
| A | Features with the largest number of test cases | Wrong. The number of tests says nothing about the value. |
| B | Features that are the easiest to automate | Wrong. Easy automation is not the same as value. |
| ✅ C | Features with high value and high risk | Correct. Feedback shows what matters most to the stakeholders. |
| D | Features that the team has built most recently | Wrong. A new feature is not always the most important one. |

**Main explanation:** Feedback helps the team to concentrate on the features that give the most value to stakeholders and have the most effect on the risks.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q020 · priority A

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** New or changed wording

**Question:** A team shows a small working part to stakeholders every two weeks. Which problem does this BEST help to prevent?

| | Option | Explanation |
|---|---|---|
| A | Code that does not follow the naming rules | Wrong. A static analysis tool finds this better. |
| ✅ B | Requirements that the team understood wrongly | Correct. Stakeholders can quickly say when something is not what they meant. |
| C | Test results that change because of an unstable environment | Wrong. Feedback from stakeholders does not fix the environment. |
| D | Memory problems that appear after many hours of use | Wrong. This needs a long dynamic test. |

**Main explanation:** Early and frequent feedback prevents misunderstandings about requirements.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q021 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New or changed wording

**Question:** In which review activity does the team agree on the scope, the purpose, and the exit criteria?

| | Option | Explanation |
|---|---|---|
| A | Review initiation | Wrong. Here everyone gets access and gets ready to start. |
| B | Individual review | Wrong. Here each reviewer looks for anomalies. |
| C | Fixing and reporting | Wrong. Here defects are reported and fixed. |
| ✅ D | Planning | Correct. Planning sets what will be reviewed, why, and when the review is finished. |

**Main explanation:** The review process has five activities: planning, review initiation, individual review, communication and analysis, and fixing and reporting. Scope, purpose and exit criteria belong to planning.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q022 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New or changed wording

**Question:** Two reviewers open the review meeting with: "We never received the document." Which activity of the review process was not done well?

| | Option | Explanation |
|---|---|---|
| A | Individual review | Wrong. The reviewers could not start it, because they had no document. |
| ✅ B | Review initiation | Correct. This activity makes sure that everyone has access and knows the role. |
| C | Fixing and reporting | Wrong. This comes at the end of the process. |
| D | Communication and analysis | Wrong. This is the discussion of the anomalies. |

**Main explanation:** During review initiation, the team makes sure that each participant has access to the work product, understands the role and has everything that is needed.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q023 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New or changed wording

**Question:** In a requirements review, five reviewers logged 12 anomalies. What does the team do next in the review process?

| | Option | Explanation |
|---|---|---|
| A | It reports all 12 as defects and gives them to the author | Wrong. An anomaly is not always a defect. It needs analysis first. |
| B | The author decides alone which of the 12 to fix | Wrong. The team discusses the anomalies together. |
| ✅ C | It discusses each one and decides its status, owner and action | Correct. This is the activity "communication and analysis". |
| D | It checks the exit criteria and accepts the document | Wrong. This comes at the end, after the defects are handled. |

**Main explanation:** After the individual review comes communication and analysis. The team discusses each anomaly and decides its status, its owner and the next action.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q024 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New or changed wording

**Question:** Which sentence is typical for the activity INDIVIDUAL REVIEW?

| | Option | Explanation |
|---|---|---|
| ✅ A | "I read the document alone and write down my questions." | Correct. Each reviewer examines the work product and logs anomalies, recommendations and questions. |
| B | "We agree on the scope and the exit criteria of the review." | Wrong. This is planning. |
| C | "We go through the list and decide who handles each point." | Wrong. This is communication and analysis. |
| D | "I send the document to all participants and explain the roles." | Wrong. This is review initiation. |

**Main explanation:** In the individual review, each reviewer examines the work product alone. Reviewers can use techniques such as a checklist.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q025 · priority A

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** New or changed wording

**Question:** The exit criteria of a review say that no major defect may be open. The meeting is over, the report is written, and two major defects are still open. When can the work product be accepted?

| | Option | Explanation |
|---|---|---|
| A | Now, because the review meeting is over | Wrong. A meeting can end with open problems. |
| ✅ B | After the two major defects are fixed and the criteria are met | Correct. The agreed exit criteria decide. |
| C | After the author says when the two defects will be fixed | Wrong. A plan to fix them does not meet the criteria. |
| D | Now, because the review report is written | Wrong. The report alone does not meet the criteria. |

**Main explanation:** The work product can be accepted when the exit criteria are met. The team defines these criteria during planning.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q026 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New or changed wording

**Question:** Who decides what will be reviewed and gives people and time for the review?

| | Option | Explanation |
|---|---|---|
| A | Moderator | Wrong. The moderator runs the meeting. |
| B | Author | Wrong. The author creates and fixes the work product. |
| ✅ C | Manager | Correct. The manager provides resources, such as staff and time. |
| D | Scribe | Wrong. The scribe records information. |

**Main explanation:** The manager decides what is reviewed and provides resources. The review leader organizes the review, and the moderator runs the meetings.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q027 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New or changed wording

**Question:** Who makes sure that the review meeting runs well and that everyone feels safe to speak?

| | Option | Explanation |
|---|---|---|
| A | Manager | Wrong. The manager decides what to review and gives resources. |
| B | Scribe | Wrong. The scribe writes down findings and decisions. |
| C | Reviewer | Wrong. The reviewer looks for anomalies. |
| ✅ D | Moderator | Correct. The moderator, also called the facilitator, guides the discussion and watches the time. |

**Main explanation:** The moderator makes review meetings effective. This includes time management, mediation and a safe place where everyone can speak freely.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q028 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New or changed wording

**Question:** In a review, Ana writes down the decisions and new anomalies, Ben decided that this document is reviewed, and Cem will correct the document. Which roles do they have?

| | Option | Explanation |
|---|---|---|
| A | Ana: author, Ben: scribe, Cem: manager | Wrong. The author corrects the document, and the scribe writes down the decisions. |
| ✅ B | Ana: scribe, Ben: manager, Cem: author | Correct. Each task fits the role. |
| C | Ana: scribe, Ben: author, Cem: manager | Wrong. The manager decides what is reviewed. The author makes the corrections. |
| D | Ana: manager, Ben: scribe, Cem: author | Wrong. The scribe writes down the decisions. The manager decides what is reviewed. |

**Main explanation:** The scribe collects anomalies and records review information. The manager decides what is reviewed and provides resources. The author creates and fixes the work product.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q029 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New or changed wording

**Question:** A review did not take place, because nobody chose the participants or arranged a date. Which role is responsible for this?

| | Option | Explanation |
|---|---|---|
| A | Author | Wrong. The author creates and fixes the work product. |
| ✅ B | Review leader | Correct. This role has the overall responsibility and organizes when and where the review takes place. |
| C | Scribe | Wrong. The scribe records the information in the review. |
| D | Reviewer | Wrong. A reviewer examines the work product. |

**Main explanation:** The review leader takes overall responsibility for the review, such as deciding who will be involved and organizing when and where it takes place.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q030 · priority A

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** New or changed wording

**Question:** A security expert from another team checks a design document and logs anomalies. Which role does this person have?

| | Option | Explanation |
|---|---|---|
| A | Review leader | Wrong. The expert is not organizing the review. |
| B | Moderator | Wrong. The expert is not running the meeting. |
| C | Author | Wrong. The expert did not create the document. |
| ✅ D | Reviewer | Correct. A reviewer can be a team member, an expert, or another stakeholder. |

**Main explanation:** Reviewers do the review. They can work on the project, be experts on a subject or be other stakeholders. They do not need to be in the same team.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q031 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New or changed wording

**Question:** A developer asks a teammate, “Can you take a quick look at this?” There is no process and no formal report. Which review type is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Informal review | Correct. It has no defined process and no formal documented result. |
| B | Technical review | Wrong. This type has qualified reviewers and a moderator. |
| C | Inspection | Wrong. An inspection is the most formal type. |
| D | Walkthrough | Wrong. A walkthrough is led by the author and has wider goals. |

**Main explanation:** An informal review has no defined process and no formal output. Its main objective is to detect anomalies.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q032 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New or changed wording

**Question:** The author leads the meeting and explains the new flow, so the team can learn and give ideas. Which review type is this?

| | Option | Explanation |
|---|---|---|
| A | Inspection | Wrong. In an inspection, the author cannot be the review leader. |
| B | Informal review | Wrong. This is a planned meeting with goals, not just a quick look. |
| ✅ C | Walkthrough | Correct. The author leads it. Teaching reviewers and getting ideas are typical goals. |
| D | Technical review | Wrong. A technical review is led by a moderator. |

**Main explanation:** The author leads a walkthrough. It can have many objectives, such as teaching reviewers, getting agreement, creating ideas and detecting anomalies. Reviewers can prepare alone before it, but this is optional.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q033 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New or changed wording

**Question:** Which goal fits a technical review better than a walkthrough?

| | Option | Explanation |
|---|---|---|
| A | Teaching new colleagues how a feature works | Wrong. This is a typical goal of a walkthrough. |
| B | Getting a quick opinion without any report | Wrong. This is typical for an informal review. |
| ✅ C | Agreeing on the solution of a technical problem | Correct. Technically qualified reviewers reach a consensus and make a decision. |
| D | Collecting ideas while the author explains the design | Wrong. This is a typical goal of a walkthrough. |

**Main explanation:** In a technical review, qualified reviewers work with a moderator. Typical objectives are to agree and decide on a technical problem, and also to detect anomalies.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q034 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New or changed wording

**Question:** A medical device team wants to find as many anomalies as possible, follow the full process, and collect metrics. Which review type fits BEST?

| | Option | Explanation |
|---|---|---|
| A | Informal review | Wrong. It has no full process and no formal metrics. |
| B | Technical review | Wrong. It focuses more on technical decisions and agreement. |
| C | Walkthrough | Wrong. It is less formal and led by the author. |
| ✅ D | Inspection | Correct. It is the most formal type, and metrics help to improve the process. |

**Main explanation:** An inspection is the most formal review type. It follows the complete process, aims to find the maximum number of anomalies and collects metrics for process improvement.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q035 · priority A

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** New or changed wording

**Question:** In an inspection, which roles can the author NOT take?

| | Option | Explanation |
|---|---|---|
| ✅ A | Review leader and scribe | Correct. This keeps the inspection objective. |
| B | None, because all roles are open to the author | Wrong. An inspection has a clear limit for the author. |
| C | Only the manager role | Wrong. The rule is about the review leader and the scribe. |
| D | Any role, because the author must not attend | Wrong. The author can take part and fixes the work product. |

**Main explanation:** The author knows the work product too well to lead or record the inspection neutrally. The author can still take part and answer questions.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q036 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New or changed wording

**Question:** Which goal should NEVER be part of a review?

| | Option | Explanation |
|---|---|---|
| ✅ A | Judging the performance of the participants | Correct. People must feel safe, or they will hide problems. |
| B | Finding as many anomalies as possible in the document | Wrong. This is a normal goal of a review. |
| C | Building confidence in the work product | Wrong. This is a normal goal of a review. |
| D | Reaching agreement on open points | Wrong. This can be a goal of a review. |

**Main explanation:** The objectives of a review must be clear, and rating the participants must not be one of them. People who fear a bad rating may hide problems.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q037 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New or changed wording

**Question:** A 90-page specification needs a review. What helps the reviewers stay focused?

| | Option | Explanation |
|---|---|---|
| A | Ask the reviewers to read the summary of each chapter | Wrong. Problems in the details would be missed. |
| B | Invite more reviewers to one long meeting | Wrong. More people do not make a long meeting easier to follow. |
| C | Review it in one day, so that nobody forgets the start | Wrong. People lose focus when the review is too long. |
| ✅ D | Split it into small parts and review them one by one | Correct. Small parts help people to keep their concentration. |

**Main explanation:** Reviewing in small parts is a success factor, because reviewers lose concentration in a long review.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q038 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New or changed wording

**Question:** How can management support successful reviews?

| | Option | Explanation |
|---|---|---|
| A | Ask the author to lead the review of each document | Wrong. This is normal in a walkthrough, but not for each review type. |
| ✅ B | Give people enough time and training for reviews | Correct. Support, time and training are success factors. |
| C | Choose the most formal review type for each document | Wrong. The type should fit the objectives and the work product. |
| D | Use the number of defects to rate the authors | Wrong. People hide problems when they are rated. |

**Main explanation:** Support from management, enough time and training are success factors for reviews.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q039 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New or changed wording

**Question:** How should a team choose the review type?

| | Option | Explanation |
|---|---|---|
| A | Take the type that worked well in the last project | Wrong. The next work product may need something different. |
| B | Start with the most formal type, then get less formal | Wrong. Formal reviews are not needed in each case. |
| C | Take the type that needs the least preparation | Wrong. Little effort is not the goal. The type must fit the objectives. |
| ✅ D | Match it to the objectives, work product and participants | Correct. The type must fit what the team wants to achieve. |

**Main explanation:** Choosing a review type that fits the objectives, the work product, the participants and the project is a success factor.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q040 · priority A

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** New or changed wording

**Question:** What should happen with the feedback from a review?

| | Option | Explanation |
|---|---|---|
| ✅ A | Share it with stakeholders and authors, so they can improve | Correct. Feedback helps people to improve the product and their work. |
| B | Keep it with the manager until the project is over | Wrong. Then the author cannot use it in time. |
| C | Use it for the yearly rating of the author | Wrong. Rating people harms reviews. |
| D | Store it for audits, and share it when an auditor asks | Wrong. Audits are one use, but people need the feedback now. |

**Main explanation:** Giving feedback to stakeholders and authors helps them to improve the product and their activities.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
