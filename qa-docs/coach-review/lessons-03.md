# Coach review: Chapter 03 lessons

Made by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.

## LESSON-3.1: Static Testing Basics · priority C

**Syllabus v4.0.1:** section 3.1, page 33–34  
**Why review:** Normal check

### What is static testing?

Static testing means checking a work product without running the software. People can read it (a review), or a tool can check it (static analysis).

Testers, developers, and business people often do this together, for example when they refine a user story. Good questions at this moment can prevent defects.

### 3.1.1 What can we check?

Almost anything people can read and understand can be reviewed: requirements, user stories, code, test plans, test cases, test charters, contracts, and models.

A tool needs more. It needs a structure to check against, such as code, a model, or text with formal syntax. Third-party executable code is usually not suitable, because people cannot easily read it and there can be legal limits.

### 3.1.2 Why is it useful?

Static testing finds problems early, even before code exists. It can also find things a running test cannot show, such as code that is never reached.

It helps people agree on what is needed. Reviews take time, but the total cost is usually lower because there is less rework later.

### 3.1.3 Static vs. dynamic

Both try to find defects, and they support each other. Static testing finds the defect directly. Dynamic testing shows a failure, and then someone looks for the defect behind it.

Static testing works on items that cannot run, and it can check things like maintainability. Dynamic testing needs running software and can check things like performance.

These are often easier to find with static testing: unclear or conflicting requirements, poor design, undeclared variables, broken naming rules, wrong interface parameters, some security problems, and acceptance criteria with no tests.

### Practical QA example: Reviewing a refund story before coding

1. The story says: “User can cancel a booking and get a refund.”
2. I ask: is it a full or a partial refund? What happens less than 24 hours before the booking?
3. The product owner adds two missing rules to the acceptance criteria.
4. The developer builds the right rules the first time. Later, I test the refund in the running app.

### Important terms

- **Static testing:** Checking a work product without running it.
- **Dynamic testing:** Testing by running the software.
- **Static analysis:** A tool checks code, a model, or structured text without running it.
- **Review:** People check a work product to find problems and improve it.
- **Work product:** Anything the team creates, such as a story, code, or a test plan.

### Common mistakes

- Thinking static testing is only for code.
- Thinking static analysis can replace dynamic testing.
- Saying that static testing finds failures. It finds defects directly.

### Exam tips

- Ask yourself: does the software run? If not, it is static testing.
- Performance means dynamic. Maintainability means static.
- Unreachable code is a classic example for static testing.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:

---

## LESSON-3.2: Feedback and Review Process · priority C

**Syllabus v4.0.1:** section 3.2, page 35–37  
**Why review:** Normal check

### 3.2.1 Get feedback early and often

When stakeholders see the work often, problems and wrong ideas come up early. The team also understands changes sooner and can focus on what brings the most value and on the biggest risks.

When stakeholders are not involved, the result may not be what they wanted. This can mean rework and missed deadlines.

### 3.2.2 Five activities of a review

1. Planning: agree on the purpose, scope, exit criteria, effort, and time.

2. Review initiation: make sure everyone has access, knows their role, and is ready.

3. Individual review: each reviewer checks the work product and logs anomalies, questions, and ideas.

4. Communication and analysis: discuss each anomaly and decide its status, owner, and next action. An anomaly is not always a defect.

5. Fixing and reporting: report the defects, follow the fixes, and share the results. Accept the work product when the exit criteria are met.

### 3.2.3 Who does what?

Manager: decides what to review and gives people and time. Author: creates and fixes the work product. Moderator (facilitator): runs the meeting and keeps it safe and on time.

Scribe (recorder): writes down anomalies and decisions. Reviewer: checks the work product. Review leader: is responsible for the whole review, such as who takes part, when, and where.

### 3.2.4 Four review types

Informal review: a quick check to find anomalies, with no defined process and no formal report. Walkthrough: led by the author, often to teach, share ideas, and reach agreement. Reviewers may check the work product alone before the walkthrough, but this is optional.

Technical review: done by qualified reviewers and led by a moderator, often to make a technical decision. Inspection: the most formal type. It follows the full process, tries to find as many anomalies as possible, and collects metrics. Here, the author cannot be the review leader or the scribe.

The right type depends on the goal, the risk, the work product, and the project.

### 3.2.5 What makes a review successful?

Set clear goals and exit criteria, and choose a fitting review type. Review small parts, and give people enough time to prepare. Give feedback to authors and stakeholders.

Management support, training, and well-run meetings also help. The best teams make reviews a normal part of their culture. Never use a review to judge people.

### Practical QA example: A review of a checkout requirement

1. The review leader invites a developer, the product owner, and me. The goal is to find unclear rules.
2. I read the document alone first and log four anomalies.
3. In the meeting, we agree that three are defects. One was only my question.
4. The author fixes the three points. We check the exit criteria and accept the document.

### Important terms

- **Anomaly:** Something that looks wrong and needs a closer look. It may or may not be a defect.
- **Moderator:** The person who runs the review meeting. Also called a facilitator.
- **Scribe:** The person who records anomalies and decisions. Also called a recorder.
- **Walkthrough:** A review led by the author.
- **Technical review:** A review by technically qualified people, led by a moderator.
- **Inspection:** The most formal review type, with the full process and metrics.

### Common mistakes

- Mixing up the review leader (organizes the whole review) and the moderator (runs the meeting).
- Thinking every anomaly is a defect.
- Thinking the author can lead an inspection.
- Thinking that everyone must prepare alone before a walkthrough. This is optional.

### Exam tips

- Led by the author? Think walkthrough.
- Metrics and the full process? Think inspection.
- Learn the five activities in order.
- For role questions, look for the main verb: decides, fixes, runs, records, checks, organizes.

**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:
