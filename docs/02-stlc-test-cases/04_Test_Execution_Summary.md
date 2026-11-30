# 04 – Test Execution Summary
## LearnMore.lk – Software Testing & Quality Assurance Project

**Document ID:** LM-STLC-04  
**Project:** LearnMore.lk  
**Document Type:** Test Execution Summary  
**Version:** 1.0  
**Status:** Template – To Be Completed After Test Execution  
**Related Documents:** `01_STLC_Process.md`, `02_Test_Environment.md`, `03_Test_Cases.xlsx`

---

## 1. Introduction

### 1.1 Purpose

This document provides a structured record of the test execution activities carried out for the LearnMore.lk web application.

It is intended to summarise the test cases executed, testing outcomes, defects identified, requirement coverage, testing limitations and recommendations.

This document must be updated using actual test execution records. No test result, defect count or quality conclusion should be treated as confirmed until supported by recorded evidence.

### 1.2 Scope

The execution summary covers the testing activities recorded in:

`docs/02-stlc-test-cases/03_Test_Cases.xlsx`

The planned test areas include:

- User registration.
- User login and logout.
- Authentication and authorisation.
- User profile management.
- E-book functionality.
- Past paper functionality.
- Shopping cart.
- Order management.
- Administrative functions.
- Database operations.
- User interface and responsive behaviour.
- Security checks.
- Performance checks.

Only features available in the tested application build and included in the approved scope should be reported as executed.

---

## 2. Test Cycle Information

Complete this section for each test cycle.

| Information | Recorded Value |
|---|---|
| Test Cycle ID | To be recorded |
| Application Name | LearnMore.lk |
| Application Version / Git Commit | To be recorded |
| Test Environment | To be recorded |
| Test Start Date | To be recorded |
| Test End Date | To be recorded |
| Test Lead / Coordinator | To be recorded |
| Testers | To be recorded |
| Test Case Workbook Version | To be recorded |
| Build / Branch | To be recorded |
| Test Execution Type | Manual / Automated / Both |

---

## 3. Test Execution Overview

Enter the actual numbers from the Test Cases worksheet after execution.

| Metric | Result |
|---|---:|
| Total documented test cases | 46 initially; update if the workbook changes |
| Passed test cases | To be recorded |
| Failed test cases | To be recorded |
| Blocked test cases | To be recorded |
| Not Run test cases | To be recorded |
| Not Applicable test cases | To be recorded |
| Total executed test cases | To be calculated |
| Test pass percentage | To be calculated |

### 3.1 Test Status Definitions

| Status | Description |
|---|---|
| Pass | Actual result matches the expected result and supporting evidence is recorded |
| Fail | Actual result differs from the expected result; a defect should be recorded |
| Blocked | Execution could not proceed because of an environment issue, dependency or missing prerequisite |
| Not Run | The test has not yet been executed |
| Not Applicable | The test does not apply to the agreed scope or tested build; the reason must be recorded |

A test case must not be marked Pass simply because the feature appears to exist. It must be executed against the stated expected result.

### 3.2 Calculation of Test Metrics

**Total Executed Test Cases**

\[
\text{Executed} = \text{Passed} + \text{Failed} + \text{Blocked}
\]

If the project team uses a different definition of executed, record that definition and apply it consistently.

**Test Execution Percentage**

\[
\text{Execution \%} =
\frac{\text{Executed Test Cases}}{\text{Total Planned Test Cases} - \text{Not Applicable}}
\times 100
\]

**Test Pass Percentage**

\[
\text{Pass \%} =
\frac{\text{Passed Test Cases}}{\text{Passed Test Cases} + \text{Failed Test Cases}}
\times 100
\]

Blocked cases are excluded from the pass-rate denominator because they have not produced a pass or fail result. Report blocked cases separately.

If no test cases have been executed, report the pass percentage as **N/A**, not 0%.

---

## 4. Test Results by Module

Complete the following table using actual results from the Excel test case register.

| Module | Planned Cases | Passed | Failed | Blocked | Not Run | Remarks |
|---|---:|---:|---:|---:|---:|---|
| Registration | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Login | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Authorisation | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| User Profile | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| E-books | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Past Papers | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Shopping Cart | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Orders | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Admin | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Database | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| User Interface | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Security | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |
| Performance | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | |

If a module is not implemented or is outside the agreed scope, mark it accordingly and explain the reason rather than recording it as a failed test.

---

## 5. Defect Summary

### 5.1 Defects by Severity

Record defects raised during the test cycle.

| Severity | Number of Defects |
|---|---:|
| Critical | To be recorded |
| High | To be recorded |
| Medium | To be recorded |
| Low | To be recorded |
| **Total** | **To be calculated** |

### 5.2 Defects by Status

| Defect Status | Number |
|---|---:|
| New | To be recorded |
| Assigned | To be recorded |
| Open | To be recorded |
| Fixed | To be recorded |
| Retest | To be recorded |
| Verified | To be recorded |
| Closed | To be recorded |
| Reopened | To be recorded |

Use the Defect Log worksheet in `03_Test_Cases.xlsx` or the team's approved issue tracker as the source of defect information.

### 5.3 Major Defect Details

| Defect ID | Related Test Case ID | Module | Description | Severity | Status |
|---|---|---|---|---|---|
| To be recorded | To be recorded | To be recorded | To be recorded | To be recorded | To be recorded |

Add further rows when required. Include reproduction steps and evidence in the defect record.

---

## 6. Requirement Traceability and Test Coverage

The Requirement Traceability Matrix (RTM) should link each testable requirement to one or more test cases.

| Requirement ID | Requirement / Feature | Related Test Case IDs | Execution Status | Coverage Notes |
|---|---|---|---|---|
| REQ-001 | User registration | LM-REG-* | To be recorded | |
| REQ-002 | User login | LM-LOG-* | To be recorded | |
| REQ-003 | Role-based access | LM-AUTH-* | To be recorded | |
| REQ-004 | User profile | LM-PRO-* | To be recorded | |
| REQ-005 | E-book functionality | LM-EBK-* | To be recorded | |
| REQ-006 | Past paper functionality | LM-PAP-* | To be recorded | |
| REQ-007 | Shopping cart | LM-CART-* | To be recorded | |
| REQ-008 | Order management | LM-ORD-* | To be recorded | |
| REQ-009 | Administrative functionality | LM-ADM-* | To be recorded | |
| REQ-010 | Database operations | LM-DB-* | To be recorded | |
| REQ-011 | Responsive user interface | LM-UI-* | To be recorded | |
| REQ-012 | Security requirements | LM-SEC-* | To be recorded | |
| REQ-013 | Performance requirements | LM-PERF-* | To be recorded | |

These requirement IDs are provisional references for organising the test work. Replace or map them to the actual approved requirement IDs if the project already has a formal requirements document.

**Requirement Coverage Percentage**

\[
\text{Coverage \%} =
\frac{\text{Testable Requirements Covered by Test Cases}}
{\text{Total Testable Requirements}}
\times 100
\]

Coverage indicates whether requirements have associated test cases. It does not by itself prove that the requirements passed testing.

---

## 7. Retesting and Regression Testing

### 7.1 Retesting Summary

Retesting is performed to verify that reported defects have been corrected.

| Defect ID | Original Test Case ID | Retest Date | Retest Result | Verified By |
|---|---|---|---|---|
| To be recorded | To be recorded | To be recorded | To be recorded | To be recorded |

### 7.2 Regression Testing Summary

Regression testing checks whether code changes or defect fixes have affected previously working functionality.

| Regression Area | Related Test Case IDs | Result | Notes |
|---|---|---|---|
| Authentication | To be recorded | To be recorded | |
| User management | To be recorded | To be recorded | |
| Learning resources | To be recorded | To be recorded | |
| Shopping cart and orders | To be recorded | To be recorded | |
| Administrative functions | To be recorded | To be recorded | |
| Database operations | To be recorded | To be recorded | |

Record the application build or Git commit used for the regression test cycle.

---

## 8. Non-Functional Testing Summary

Record non-functional test results only when the corresponding activities have actually been performed.

| Quality Area | Testing Activity | Measurement / Evidence | Result |
|---|---|---|---|
| Performance Efficiency | Page and API response measurements | Recorded response times and test conditions | To be recorded |
| Performance Efficiency | Load testing | Virtual users, throughput, errors and response times | To be recorded |
| Security | Authentication and authorisation checks | Related test cases and evidence | To be recorded |
| Security | Input validation checks | Approved security test results | To be recorded |
| Compatibility | Cross-browser checks | Browser names and versions | To be recorded |
| Interaction Capability | Usability and responsive checks | Viewports, task outcomes and observations | To be recorded |
| Reliability | Error handling and recovery checks | Recovery and failure-handling evidence | To be recorded |
| Maintainability | Static analysis or code review | Tool output or review record | To be recorded |

Do not claim that a security audit, penetration test, load test or accessibility audit has been completed unless it was actually performed and documented.

---

## 9. Test Environment and Execution Evidence

Record the environment used for the test cycle.

| Item | Actual Details |
|---|---|
| Operating System | To be recorded |
| Browser and Version | To be recorded |
| Application Build / Git Commit | To be recorded |
| Runtime Version | To be recorded, if applicable |
| Database and Version | To be recorded |
| Test Environment URL | To be recorded |
| Testing Tools and Versions | To be recorded |
| Test Data Source | To be recorded |
| Evidence Storage Location | To be recorded |

### 9.1 Evidence Requirements

Evidence may include:

- Screenshots of actual results.
- Browser console output.
- Application logs.
- Network request information.
- Database verification results.
- Automation test reports.
- JMeter reports.
- SonarQube reports, if used.
- Defect issue references.

Evidence must be labelled with the relevant test case ID and must not expose real passwords, access tokens, personal information or production data.

---

## 10. Testing Limitations and Risks

Record any issues that affected test execution or confidence in the results.

| No. | Limitation / Risk | Impact on Testing | Action Taken / Recommendation |
|---|---|---|---|
| 1 | Feature not available in the tested build | Related test cases cannot be executed | Confirm implementation status and retest in a later build |
| 2 | Test environment unavailable | Execution may be delayed or blocked | Restore and verify the environment |
| 3 | Insufficient test data | Some scenarios may not be covered | Prepare additional controlled test data |
| 4 | External service unavailable | Integration tests may be blocked | Use an approved test service or record the limitation |
| 5 | Limited execution time | Testing coverage may be reduced | Prioritise critical and high-risk scenarios |

Add only limitations that actually affected the test cycle. Remove or revise examples that do not apply.

---

## 11. Overall Test Assessment

Complete this section after reviewing the execution results.

### 11.1 Summary of Findings

**Testing activities completed:**  
To be completed using actual test records.

**Main areas that passed:**  
To be completed using actual test records.

**Main areas that failed:**  
To be completed using actual test records.

**Outstanding defects:**  
To be completed using the current defect log.

**Blocked or untested areas:**  
To be completed using actual execution records.

### 11.2 Release / Acceptance Recommendation

Select and justify one outcome based on the agreed acceptance criteria:

- **Accepted:** All agreed exit and acceptance criteria have been met.
- **Accepted with documented limitations:** The team has reviewed and formally accepted the remaining limitations and risks.
- **Not accepted:** One or more required acceptance criteria have not been met.
- **Further testing required:** Additional testing or evidence is needed before an acceptance decision can be made.

**Current decision:** Pending actual test execution and review.

**Justification:** To be completed by the QA team.

This document does not approve a release automatically. The responsible project stakeholders must make the final decision.

---

## 12. Recommendations

Based on the actual results, the QA team should:

1. Prioritise correction of critical and high-severity defects.
2. Retest every defect fix using the related test case.
3. Perform regression testing on affected modules.
4. Improve test coverage for requirements that lack test cases.
5. Investigate recurring defects through root cause analysis.
6. Repeat blocked tests after environment or dependency issues are resolved.
7. Perform additional non-functional testing where required.
8. Keep test evidence and execution records updated.
9. Review outstanding risks before acceptance.
10. Update this report after each formal test cycle.

Recommendations should be adjusted to reflect the actual findings.

---

## 13. Test Cycle Sign-Off

| Responsibility | Name | Signature / Approval | Date |
|---|---|---|---|
| Test Lead / Coordinator | To be recorded | Pending | To be recorded |
| QA Team Representative | To be recorded | Pending | To be recorded |
| Project Representative | To be recorded | Pending | To be recorded |

---

## 14. Conclusion

This Test Execution Summary provides the reporting structure for evaluating the results of testing the LearnMore.lk application.

It brings together test execution outcomes, defects, requirement coverage, retesting, regression testing, non-functional testing and outstanding risks.

The report must be completed using actual test evidence from the test case workbook and the tested application build. Once completed and reviewed, it will support an informed assessment of the application's quality and readiness against the agreed project acceptance criteria.

---

## 15. References

1. LearnMore.lk – `01_STLC_Process.md`.
2. LearnMore.lk – `02_Test_Environment.md`.
3. LearnMore.lk – `03_Test_Cases.xlsx`.
4. LearnMore.lk – `02_Software_Test_Plan.md`.
5. LearnMore.lk – `03_Quality_Model.md`.

---

**Document End**  
**Project:** LearnMore.lk  
**Document:** `04_Test_Execution_Summary.md`  
**Version:** 1.0
