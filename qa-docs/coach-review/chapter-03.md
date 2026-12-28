# Coach review: Chapter 03

Made by `node tools/build-review-pack.js`. Not independently validated yet.

### CH03-Q004 · priority A

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** New or changed wording

**Question:** A tester wants to include testware in a review. Which of these can be reviewed?

| | Option | Explanation |
|---|---|---|
| ✅ A | Test cases and test charters | Correct. People can read and understand them, so they can be reviewed. |
| B | Requirements, but not test cases | Wrong. Both can be reviewed. |
| C | Source code, but not test scripts | Wrong. Test scripts are code too, so they can be reviewed. |
| D | User stories, but not test plans | Wrong. Test plans are documents that people can review. |

**Main explanation:** Testware is a readable work product, so a review works for it. See syllabus section 3.1.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q011 · priority B

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** Very similar to CH03-Q012

**Question:** What is a key difference between static and dynamic testing?

| | Option | Explanation |
|---|---|---|
| A | Static testing is done by tools only; dynamic testing is done by people only | Wrong. Both can be done by people and with tools. |
| ✅ B | Static testing finds defects directly; dynamic testing shows failures that are then analyzed | Correct. In dynamic testing, you see a failure first and then look for the defect behind it. |
| C | Static testing shows failures directly; dynamic testing finds defects in documents | Wrong. This mixes up the two approaches. |
| D | Static testing is done after release; dynamic testing is done before coding | Wrong. Static testing can start very early, and dynamic testing needs software. |

**Main explanation:** In dynamic testing, you see a failure first and then look for the defect behind it. See syllabus section 3.1.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q012 · priority B

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** Short K2 question: check that it asks for understanding, not only memory

**Question:** What do static and dynamic testing have in common?

| | Option | Explanation |
|---|---|---|
| A | Both find exactly the same types of defects | Wrong. Some types are found by only one of them. |
| B | Both need the software to be running | Wrong. Static testing does not run the software. |
| C | Both can be used on a printed requirement document | Wrong. A requirement cannot be executed. |
| ✅ D | Both aim to find defects in work products | Correct. They share this goal and support each other. |

**Main explanation:** They share this goal and support each other. See syllabus section 3.1.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q023 · priority B

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** Short K2 question: check that it asks for understanding, not only memory

**Question:** Reviewers logged 12 anomalies. What should happen next?

| | Option | Explanation |
|---|---|---|
| A | All 12 are reported as defects at once | Wrong. Some anomalies may not be defects. |
| B | The author deletes the ones they do not agree with and fixes all of the others alone | Wrong. Decisions are made together, not by the author alone. |
| ✅ C | The team discusses each one and decides its status, owner, and next action | Correct. An anomaly is not always a defect, so it needs analysis first. |
| D | The document is rejected automatically | Wrong. The team decides after the analysis. |

**Main explanation:** An anomaly is not always a defect, so it needs analysis first. See syllabus section 3.2.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q025 · priority B

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** Short K2 question: check that it asks for understanding, not only memory

**Question:** When can a reviewed work product be accepted?

| | Option | Explanation |
|---|---|---|
| A | When every reviewer has found at least one defect | Wrong. The number of findings per person does not matter. |
| ✅ B | When the exit criteria of the review are met | Correct. The team agreed on these criteria during planning. |
| C | When the author says it is ready | Wrong. The criteria decide, not only the author. |
| D | When the review meeting is over | Wrong. A meeting can end with open problems. |

**Main explanation:** The team agreed on these criteria during planning. See syllabus section 3.2.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q001 · priority C

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** Normal check

**Question:** Which item can a team check with a review, without running any software?

| | Option | Explanation |
|---|---|---|
| A | The memory use of the app during a call | Wrong. Memory use can only be measured during execution. |
| B | The response time of the login page | Wrong. Response time is measured while the software runs. |
| ✅ C | A test plan for the next release | Correct. People can read and understand a test plan, so they can review it. |
| D | The number of users the server can handle | Wrong. This needs a load test, which is dynamic. |

**Main explanation:** People can read and understand a test plan, so they can review it. See syllabus section 3.1.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q002 · priority C

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** Normal check

**Question:** What does a work product need so that a tool can check it with static analysis?

| | Option | Explanation |
|---|---|---|
| A | A finished user interface that real users can open and click | Wrong. Static analysis does not use the running interface. |
| B | A signed approval from the product owner and the test manager | Wrong. Approval is not a technical condition for static analysis. |
| C | A full set of executed test cases | Wrong. Static analysis does not need test cases. |
| ✅ D | A structure, such as code, a model, or text with formal syntax | Correct. The tool needs a structure to compare the work product against. |

**Main explanation:** The tool needs a structure to compare the work product against. See syllabus section 3.1.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q003 · priority C

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** Normal check

**Question:** Which work product is usually NOT suitable for static testing?

| | Option | Explanation |
|---|---|---|
| A | A test charter for an exploratory session | Wrong. A charter is short readable text, so it can be reviewed. |
| B | A user story in the backlog | Wrong. People can read and discuss a user story. |
| C | A contract with a supplier | Wrong. A contract is a readable document and can be reviewed. |
| ✅ D | Third-party executable code | Correct. It is hard for people to read, and there can be legal reasons not to analyze it with tools. |

**Main explanation:** It is hard for people to read, and there can be legal reasons not to analyze it with tools. See syllabus section 3.1.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q005 · priority C

**FL-3.1.1 (K1)** Recognize types of work products that can be examined by static testing  
**Syllabus v4.0.1:** section 3.1.1, page 33  
**Why review:** Normal check

**Question:** Which simple rule helps you decide if a document can be reviewed by people?

| | Option | Explanation |
|---|---|---|
| A | It was written by a developer on the same team | Wrong. The author’s job does not decide this. |
| B | It is longer than one page | Wrong. Length does not decide if a review is possible. |
| ✅ C | People can read it and understand it | Correct. Almost any work product that people can read and understand can be reviewed. |
| D | It can be started as a program | Wrong. Reviews do not need executable items. |

**Main explanation:** Almost any work product that people can read and understand can be reviewed. See syllabus section 3.1.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q006 · priority C

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** Normal check

**Question:** During a story review, a tester finds that the refund rule is missing. No code exists yet. What value of static testing does this show?

| | Option | Explanation |
|---|---|---|
| A | The refund feature is now proven correct | Wrong. A review does not prove that something is correct. |
| ✅ B | Defects can be found early, before they reach the code | Correct. Fixing the story now is easier than changing finished code later. |
| C | Failures can be seen earlier in production | Wrong. No software was run, so no failure was seen. |
| D | Dynamic testing of the refund feature is no longer needed | Wrong. Both kinds of testing are still needed. |

**Main explanation:** Fixing the story now is easier than changing finished code later. See syllabus section 3.1.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q007 · priority C

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** Normal check

**Question:** A manager says, “Reviews take time, so they make the project more expensive.” What is the BEST answer?

| | Option | Explanation |
|---|---|---|
| A | Reviews are free because no test environment is needed | Wrong. Reviews need people’s time, so they are not free. |
| B | Reviews always make a project cost more, but quality standards usually require them anyway | Wrong. The total project cost is usually lower with reviews. |
| ✅ C | Reviews cost time, but the total cost is usually lower because less rework is needed later | Correct. Time spent on reviews is often saved later on fixing defects. |
| D | Reviews only save money when a tool does them | Wrong. Reviews by people also bring value. |

**Main explanation:** Time spent on reviews is often saved later on fixing defects. See syllabus section 3.1.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q008 · priority C

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** Normal check

**Question:** Which defect can static testing find, but dynamic testing cannot?

| | Option | Explanation |
|---|---|---|
| A | A wrong total shown in the cart | Wrong. Running the cart can show a wrong total. |
| B | A slow search page under heavy load | Wrong. You see this only when the software runs. |
| ✅ C | Code that can never be reached | Correct. Unreachable code never runs, so a dynamic test cannot show it. |
| D | A crash after pressing the Pay button twice | Wrong. Dynamic testing can show this failure. |

**Main explanation:** Unreachable code never runs, so a dynamic test cannot show it. See syllabus section 3.1.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q009 · priority C

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** Normal check

**Question:** A product owner, a developer, and a tester review the same requirement together. Besides finding defects, what is another benefit?

| | Option | Explanation |
|---|---|---|
| ✅ A | They build a shared understanding of what is needed | Correct. Talking about the same document early improves communication. |
| B | They no longer need acceptance criteria | Wrong. Clear acceptance criteria are still needed. |
| C | They can skip talking to stakeholders | Wrong. Reviews work better with more stakeholders, not fewer. |
| D | They confirm that the feature will be fast enough | Wrong. Performance is checked by running the software. |

**Main explanation:** Talking about the same document early improves communication. See syllabus section 3.1.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q010 · priority C

**FL-3.1.2 (K2)** Explain the value of static testing  
**Syllabus v4.0.1:** section 3.1.2, page 33–34  
**Why review:** Normal check

**Question:** A team adds a static analysis tool to its pipeline. What is a realistic result?

| | Option | Explanation |
|---|---|---|
| A | Most usability problems for real users are found by the tool automatically | Wrong. Real use needs people and running software. |
| B | Developers no longer need to review the code | Wrong. Tools and reviews find different problems. |
| ✅ C | Some code defects are found with less effort than in dynamic testing | Correct. Tools find certain code defects quickly, and no test cases are needed. |
| D | All code defects are found before dynamic testing starts | Wrong. Static analysis finds only some kinds of defects. |

**Main explanation:** Tools find certain code defects quickly, and no test cases are needed. See syllabus section 3.1.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q013 · priority C

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** Normal check

**Question:** A team wants to measure two things: maintainability of the code and response time of a page. Which approach fits?

| | Option | Explanation |
|---|---|---|
| A | Dynamic testing for maintainability, and static testing for response time | Wrong. This is the wrong way around. |
| ✅ B | Static testing for maintainability, dynamic testing for response time | Correct. Maintainability does not depend on running the code. Response time does. |
| C | Dynamic testing for both | Wrong. Maintainability is checked without running the code. |
| D | Static testing for both | Wrong. Response time needs running software. |

**Main explanation:** Maintainability does not depend on running the code. Response time does. See syllabus section 3.1.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q014 · priority C

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** Normal check

**Question:** Some error-handling code runs only in a very rare situation. Why can static testing help here?

| | Option | Explanation |
|---|---|---|
| ✅ A | It can check code paths that are hard to reach in dynamic testing | Correct. Reviewers and tools can look at any path without triggering it. |
| B | It measures how long the rare path takes | Wrong. Timing is measured during execution. |
| C | It proves that the rare path never fails | Wrong. No testing can prove there are no defects. |
| D | It makes the rare situation happen more often during the test run | Wrong. Static testing does not run the code. |

**Main explanation:** Reviewers and tools can look at any path without triggering it. See syllabus section 3.1.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q015 · priority C

**FL-3.1.3 (K2)** Compare and contrast static testing and dynamic testing  
**Syllabus v4.0.1:** section 3.1.3, page 34  
**Why review:** Normal check

**Question:** Which defect is usually easier and cheaper to find with static testing?

| | Option | Explanation |
|---|---|---|
| A | A button that does not react on one specific phone model | Wrong. You need to run the app on that phone. |
| ✅ B | Two requirements that contradict each other | Correct. Reading and comparing the requirements shows the contradiction. |
| C | A page that freezes with 1,000 users | Wrong. This needs a dynamic load test. |
| D | A payment that fails when the network drops | Wrong. You need running software to see this failure. |

**Main explanation:** Reading and comparing the requirements shows the contradiction. See syllabus section 3.1.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q016 · priority C

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** Normal check

**Question:** What is a main benefit of early and frequent feedback from stakeholders?

| | Option | Explanation |
|---|---|---|
| ✅ A | Possible quality problems are noticed early | Correct. Early feedback gives the team time to react. |
| B | Testers can skip regression testing | Wrong. Changes still need regression testing. |
| C | Stakeholders take over the test design from the testers | Wrong. Stakeholders give feedback. Test design stays with the team. |
| D | The team can stop writing requirements | Wrong. Feedback improves requirements. It does not replace them. |

**Main explanation:** Early feedback gives the team time to react. See syllabus section 3.2.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q017 · priority C

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** Normal check

**Question:** Stakeholders see the product for the first time just before release. What is a likely risk?

| | Option | Explanation |
|---|---|---|
| A | The team will find defects too early, so the release has to move forward | Wrong. Late feedback means problems are found late. |
| B | The product cannot be tested dynamically | Wrong. The software exists, so it can be run. |
| C | The product will have too few automated tests | Wrong. Test automation is a different topic. |
| ✅ D | The product may not match what they wanted, so costly rework is needed | Correct. Little involvement during the work often leads to late surprises. |

**Main explanation:** Little involvement during the work often leads to late surprises. See syllabus section 3.2.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q018 · priority C

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** Normal check

**Question:** How does frequent feedback help with changing requirements?

| | Option | Explanation |
|---|---|---|
| ✅ A | The team understands changes sooner and can build them sooner | Correct. Regular contact makes changes clear early. |
| B | It stops all requirement changes | Wrong. Changes can still happen. |
| C | It means changes do not need testing | Wrong. Changed features still need tests. |
| D | It moves all requirement changes to the next planned release | Wrong. Feedback does not decide the release. |

**Main explanation:** Regular contact makes changes clear early. See syllabus section 3.2.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q019 · priority C

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** Normal check

**Question:** Frequent feedback helps a team decide where to focus. On what should the team focus?

| | Option | Explanation |
|---|---|---|
| A | Features with the longest descriptions | Wrong. The length of the text says nothing about value. |
| B | Features that are the easiest to automate and the fastest to run in the pipeline | Wrong. Easy automation is not the same as value. |
| ✅ C | Features with the most value for stakeholders and the most important risks | Correct. Feedback shows what matters most. |
| D | Features that developers like the most | Wrong. Personal interest is not the goal. |

**Main explanation:** Feedback shows what matters most. See syllabus section 3.2.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q020 · priority C

**FL-3.2.1 (K1)** Identify the benefits of early and frequent stakeholder feedback  
**Syllabus v4.0.1:** section 3.2.1, page 35  
**Why review:** Normal check

**Question:** A team shows a small working part to stakeholders every two weeks. What does this mainly help to prevent?

| | Option | Explanation |
|---|---|---|
| A | All coding defects | Wrong. Feedback does not remove all defects. |
| ✅ B | Misunderstandings about the requirements | Correct. Stakeholders can quickly say when something is not what they meant. |
| C | The need for a test environment | Wrong. The team still needs an environment. |
| D | The need for a clear Definition of Done | Wrong. Clear completion criteria are still useful. |

**Main explanation:** Stakeholders can quickly say when something is not what they meant. See syllabus section 3.2.1.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q021 · priority C

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** Normal check

**Question:** In which review activity does the team agree on the scope, the purpose, and the exit criteria?

| | Option | Explanation |
|---|---|---|
| A | Review initiation | Wrong. Here everyone gets access and gets ready to start. |
| B | Individual review | Wrong. Here each reviewer looks for anomalies. |
| C | Fixing and reporting | Wrong. Here defects are reported and fixed. |
| ✅ D | Planning | Correct. Planning sets what will be reviewed, why, and when the review is finished. |

**Main explanation:** Planning sets what will be reviewed, why, and when the review is finished. See syllabus section 3.2.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q022 · priority C

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** Normal check

**Question:** Before a review, the leader checks that everyone can open the document and knows their role. Which activity is this?

| | Option | Explanation |
|---|---|---|
| A | Individual review | Wrong. Here reviewers check the work product. |
| ✅ B | Review initiation | Correct. Its goal is to make sure that everyone is ready to start. |
| C | Planning | Wrong. Planning defines scope, criteria, and time. |
| D | Communication and analysis | Wrong. Here the team discusses the anomalies found. |

**Main explanation:** Its goal is to make sure that everyone is ready to start. See syllabus section 3.2.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q024 · priority C

**FL-3.2.2 (K2)** Summarize the activities of the review process  
**Syllabus v4.0.1:** section 3.2.2, page 35–36  
**Why review:** Normal check

**Question:** A reviewer uses a checklist alone at their desk and writes down questions and possible problems. Which activity is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Individual review | Correct. Each reviewer checks the work product and logs findings. |
| B | Planning | Wrong. This happens before anyone checks the document. |
| C | Communication and analysis | Wrong. This is where findings are discussed together. |
| D | Review initiation | Wrong. This is about getting everyone ready. |

**Main explanation:** Each reviewer checks the work product and logs findings. See syllabus section 3.2.2.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q026 · priority C

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** Normal check

**Question:** Who decides what will be reviewed and gives people and time for the review?

| | Option | Explanation |
|---|---|---|
| A | Moderator | Wrong. The moderator runs the meeting. |
| B | Author | Wrong. The author creates and fixes the work product. |
| ✅ C | Manager | Correct. The manager provides resources, such as staff and time. |
| D | Scribe | Wrong. The scribe records information. |

**Main explanation:** The manager provides resources, such as staff and time. See syllabus section 3.2.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q027 · priority C

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** Normal check

**Question:** Who makes sure that the review meeting runs well and that everyone feels safe to speak?

| | Option | Explanation |
|---|---|---|
| A | Manager | Wrong. The manager decides what to review and gives resources. |
| B | Scribe | Wrong. The scribe writes down findings and decisions. |
| C | Reviewer | Wrong. The reviewer looks for anomalies. |
| ✅ D | Moderator | Correct. The moderator, also called the facilitator, guides the discussion and watches the time. |

**Main explanation:** The moderator, also called the facilitator, guides the discussion and watches the time. See syllabus section 3.2.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q028 · priority C

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** Normal check

**Question:** Who collects the anomalies from reviewers and writes down the decisions?

| | Option | Explanation |
|---|---|---|
| A | Author | Wrong. The author fixes the work product. |
| ✅ B | Scribe | Correct. The scribe is also called the recorder. |
| C | Manager | Wrong. The manager does not record the findings. |
| D | Review leader | Wrong. The leader has overall responsibility for the review. |

**Main explanation:** The scribe is also called the recorder. See syllabus section 3.2.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q029 · priority C

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** Normal check

**Question:** Who has overall responsibility for the review, such as choosing people and organizing time and place?

| | Option | Explanation |
|---|---|---|
| A | Author | Wrong. The author creates and fixes the work product. |
| ✅ B | Review leader | Correct. The review leader organizes the whole review. |
| C | Scribe | Wrong. The scribe records findings and decisions. |
| D | Reviewer | Wrong. The reviewer checks the work product. |

**Main explanation:** The review leader organizes the whole review. See syllabus section 3.2.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q030 · priority C

**FL-3.2.3 (K1)** Recall which responsibilities are assigned to the principal roles when performing reviews  
**Syllabus v4.0.1:** section 3.2.3, page 36  
**Why review:** Normal check

**Question:** A security expert from another team checks a design document and logs anomalies. Which role does this person have?

| | Option | Explanation |
|---|---|---|
| A | Review leader | Wrong. The expert is not organizing the review. |
| B | Moderator | Wrong. The expert is not running the meeting. |
| C | Author | Wrong. The expert did not create the document. |
| ✅ D | Reviewer | Correct. A reviewer can be a team member, an expert, or another stakeholder. |

**Main explanation:** A reviewer can be a team member, an expert, or another stakeholder. See syllabus section 3.2.3.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q031 · priority C

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** Normal check

**Question:** A developer asks a teammate, “Can you take a quick look at this?” There is no process and no formal report. Which review type is this?

| | Option | Explanation |
|---|---|---|
| ✅ A | Informal review | Correct. It has no defined process and no formal documented result. |
| B | Technical review | Wrong. This type has qualified reviewers and a moderator. |
| C | Inspection | Wrong. An inspection is the most formal type. |
| D | Walkthrough | Wrong. A walkthrough is led by the author and has wider goals. |

**Main explanation:** It has no defined process and no formal documented result. See syllabus section 3.2.4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q032 · priority C

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** Normal check

**Question:** The author leads the meeting and explains the new flow, so the team can learn and give ideas. Which review type is this?

| | Option | Explanation |
|---|---|---|
| A | Inspection | Wrong. In an inspection, the author cannot be the review leader. |
| B | Informal review | Wrong. This is a planned meeting with goals, not just a quick look. |
| ✅ C | Walkthrough | Correct. The author leads it. Teaching reviewers and getting ideas are typical goals. |
| D | Technical review | Wrong. A technical review is led by a moderator. |

**Main explanation:** The author leads it. Teaching reviewers and getting ideas are typical goals. See syllabus section 3.2.4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q033 · priority C

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** Normal check

**Question:** Qualified engineers meet with a moderator to agree on a solution for a technical problem. Which review type fits BEST?

| | Option | Explanation |
|---|---|---|
| A | Inspection | Wrong. Its main goal is to find as many anomalies as possible. |
| B | Informal review | Wrong. An informal review has no defined process. |
| ✅ C | Technical review | Correct. Agreement and decisions on a technical problem are typical goals here. |
| D | Walkthrough | Wrong. A walkthrough is led by the author. |

**Main explanation:** Agreement and decisions on a technical problem are typical goals here. See syllabus section 3.2.4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q034 · priority C

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** Normal check

**Question:** A medical device team wants to find as many anomalies as possible, follow the full process, and collect metrics. Which review type fits BEST?

| | Option | Explanation |
|---|---|---|
| A | Informal review | Wrong. It has no full process and no formal metrics. |
| B | Technical review | Wrong. It focuses more on technical decisions and agreement. |
| C | Walkthrough | Wrong. It is less formal and led by the author. |
| ✅ D | Inspection | Correct. It is the most formal type, and metrics help to improve the process. |

**Main explanation:** It is the most formal type, and metrics help to improve the process. See syllabus section 3.2.4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q035 · priority C

**FL-3.2.4 (K2)** Compare and contrast the different review types  
**Syllabus v4.0.1:** section 3.2.4, page 36–37  
**Why review:** Normal check

**Question:** In an inspection, which roles can the author NOT take?

| | Option | Explanation |
|---|---|---|
| ✅ A | Review leader and scribe | Correct. This keeps the inspection objective. |
| B | None, because all roles are open to the author | Wrong. An inspection has a clear limit for the author. |
| C | Only the manager role | Wrong. The rule is about the review leader and the scribe. |
| D | Any role, because the author must not attend | Wrong. The author can take part and fixes the work product. |

**Main explanation:** This keeps the inspection objective. See syllabus section 3.2.4.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q036 · priority C

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** Normal check

**Question:** Which goal should NEVER be part of a review?

| | Option | Explanation |
|---|---|---|
| ✅ A | Judging the performance of the participants | Correct. People must feel safe, or they will hide problems. |
| B | Finding as many anomalies as possible in the document | Wrong. This is a normal goal of a review. |
| C | Building confidence in the work product | Wrong. This is a normal goal of a review. |
| D | Reaching agreement on open points | Wrong. This can be a goal of a review. |

**Main explanation:** People must feel safe, or they will hide problems. See syllabus section 3.2.5.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q037 · priority C

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** Normal check

**Question:** A 90-page specification needs a review. What helps the reviewers stay focused?

| | Option | Explanation |
|---|---|---|
| A | Give the reviewers less time to prepare | Wrong. Reviewers need enough time to prepare. |
| B | Skip the exit criteria to save time | Wrong. Clear exit criteria help the review. |
| C | Review everything in one long meeting with the whole team | Wrong. Focus drops in a very long meeting. |
| ✅ D | Split it into small parts and review them one by one | Correct. People lose focus when they review too much at once. |

**Main explanation:** People lose focus when they review too much at once. See syllabus section 3.2.5.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q038 · priority C

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** Normal check

**Question:** How can management support successful reviews?

| | Option | Explanation |
|---|---|---|
| A | Keep the review results secret from the author | Wrong. Authors need feedback to improve. |
| ✅ B | Give people enough time and training for reviews | Correct. Support from management, time, and training are success factors. |
| C | Choose the most formal review type for every document | Wrong. The type should fit the goal and the situation. |
| D | Use the number of defects to rate the author | Wrong. Rating people harms reviews. |

**Main explanation:** Support from management, time, and training are success factors. See syllabus section 3.2.5.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q039 · priority C

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** Normal check

**Question:** How should a team choose the review type?

| | Option | Explanation |
|---|---|---|
| A | Always use the same type as in the last project, so people do not get confused | Wrong. The last project may have been very different. |
| B | Always start with an inspection | Wrong. An inspection is not right for every case. |
| C | Use the type that finds no anomalies | Wrong. Finding anomalies is a goal of reviews. |
| ✅ D | Based on the goals, the work product, the people, and the project needs | Correct. There is no single best type for every case. |

**Main explanation:** There is no single best type for every case. See syllabus section 3.2.5.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

### CH03-Q040 · priority C

**FL-3.2.5 (K1)** Recall the factors that contribute to a successful review  
**Syllabus v4.0.1:** section 3.2.5, page 37  
**Why review:** Normal check

**Question:** What should happen with the feedback from a review?

| | Option | Explanation |
|---|---|---|
| ✅ A | Share it with stakeholders and authors, so they can improve | Correct. Feedback helps people improve the product and their work. |
| B | Delete it after the meeting | Wrong. Then nobody can learn from it. |
| C | Use it to compare team members | Wrong. Reviews should not judge people. |
| D | Send it only to the scribe, who keeps it in a private folder | Wrong. The scribe records it, but others need it to improve. |

**Main explanation:** Feedback helps people improve the product and their work. See syllabus section 3.2.5.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
