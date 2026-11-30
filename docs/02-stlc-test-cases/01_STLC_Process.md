# 01 – Software Testing Life Cycle (STLC) Process
## LearnMore.lk – Software Testing & Quality Assurance Project

**Document ID:** LM-STLC-01  
**Project:** LearnMore.lk  
**Document Type:** STLC Process Document  
**Version:** 1.0  
**Status:** Draft  
**Related Documents:** `01_Project_Introduction.md`, `02_Software_Test_Plan.md`, `03_Quality_Model.md`

---

## 1. Introduction

### 1.1 Purpose

This document describes the Software Testing Life Cycle (STLC) that will be followed by the quality assurance team during the testing of the LearnMore.lk web application.

It defines the testing phases, activities, responsibilities, entry criteria, exit criteria, inputs and outputs required to conduct testing in a structured and repeatable manner.

### 1.2 Project Context

LearnMore.lk is a web-based learning platform. The testing activities will focus on the application modules and requirements confirmed by the project team. Expected areas include user registration and authentication, user management, learning resources, e-books, past papers, shopping cart and order functions, administrative features, and database operations.

The final list of modules must be checked against the current application and approved requirements before test execution.

### 1.3 STLC Definition

The Software Testing Life Cycle (STLC) is a sequence of planned activities performed by a testing team to evaluate software quality and verify that the software meets specified requirements.

STLC activities may overlap or repeat when requirements change, defects are fixed, or regression testing is required.

---

## 2. STLC Overview

The project will follow these six main phases:

1. Requirement Analysis
2. Test Planning
3. Test Case Development
4. Test Environment Setup
5. Test Execution
6. Test Cycle Closure

### 2.1 STLC Workflow

```text
Requirement Analysis
        |
        v
   Test Planning
        |
        v
 Test Case Development
        |
        v
Test Environment Setup
        |
        v
   Test Execution
        |
        v
 Test Cycle Closure
```

Defect reporting, retesting and regression testing may take place during the Test Execution phase. If a defect is fixed, the relevant test cases are executed again to confirm the fix and check for side effects.

---

## 3. Phase 1 – Requirement Analysis

### 3.1 Objective

To understand the project requirements and identify the features, workflows and quality attributes that need to be tested.

### 3.2 Activities

- Review available project requirements, user stories and system documentation.
- Review the current application and identify implemented modules.
- Identify functional and non-functional requirements.
- Identify testable requirements and acceptance conditions.
- Identify dependencies between modules.
- Identify risks, ambiguities and missing information.
- Clarify requirements with the relevant project or development team members.
- Identify areas requiring security, usability, compatibility or performance testing.
- Prepare or update the Requirement Traceability Matrix (RTM).

### 3.3 Entry Criteria

- Project introduction and available requirements are accessible.
- The application scope is sufficiently understood.
- Relevant stakeholders or team members can clarify uncertainties.

### 3.4 Exit Criteria

- Testable requirements have been identified.
- Requirement gaps and ambiguities have been recorded.
- Initial testing priorities and risks have been documented.
- Requirements are ready for test planning.

### 3.5 Inputs

- Project requirements and objectives.
- Project introduction document.
- Available application screens and workflows.
- Existing system documentation.
- Relevant quality requirements.

### 3.6 Outputs

- Requirement Analysis Notes.
- List of testable requirements.
- Initial risk list.
- Requirement Traceability Matrix (RTM), where applicable.

---

## 4. Phase 2 – Test Planning

### 4.1 Objective

To define the overall testing approach, scope, resources, schedule, tools, responsibilities and completion criteria.

### 4.2 Activities

- Define the testing scope and exclusions.
- Select testing levels and testing types.
- Select suitable black-box and white-box techniques.
- Identify required testing tools.
- Allocate testing responsibilities.
- Estimate testing effort and prepare a schedule.
- Define entry and exit criteria.
- Identify testing risks and mitigation actions.
- Define defect severity and reporting procedures.
- Define test deliverables and reporting arrangements.
- Review and approve the test plan.

### 4.3 Entry Criteria

- Requirement analysis has been completed sufficiently.
- Major project features and testing needs are understood.
- Key project constraints are known or recorded as assumptions.

### 4.4 Exit Criteria

- The test plan has been prepared and reviewed.
- Testing responsibilities and deliverables are defined.
- Testing tools and environment needs are identified.
- The testing schedule and acceptance criteria are documented.

### 4.5 Inputs

- Requirement Analysis Notes.
- Project scope.
- Risk information.
- Available resources and project schedule.

### 4.6 Outputs

- Software Test Plan.
- Testing schedule.
- Resource and responsibility allocation.
- Test approach and tool list.
- Updated risk register.

---

## 5. Phase 3 – Test Case Development

### 5.1 Objective

To design and document test scenarios, test cases and test data that provide coverage of the identified requirements.

### 5.2 Activities

- Identify test scenarios for each requirement or module.
- Prepare positive and negative test cases.
- Apply equivalence partitioning where appropriate.
- Apply boundary value analysis where appropriate.
- Prepare decision tables for combinations of conditions.
- Define preconditions and test steps.
- Define expected results and test data.
- Assign unique test case IDs.
- Prioritise test cases based on risk and business importance.
- Review test cases for clarity, completeness and traceability.
- Prepare or update the Requirement Traceability Matrix.

### 5.3 Example Test Case

| Field | Example |
|---|---|
| Test Case ID | LM-LOGIN-001 |
| Module | User Login |
| Scenario | Login with valid credentials |
| Priority | High |
| Preconditions | A registered and active test account is available |
| Test Steps | Open login page; enter valid credentials; submit |
| Expected Result | User is authenticated and redirected to the appropriate page |
| Actual Result | To be recorded during execution |
| Status | Not Run |

This is an illustrative test case. The actual expected behaviour must be confirmed against the application's requirements.

### 5.4 Entry Criteria

- Testable requirements are available.
- The test scope and approach have been defined.
- Required workflows are sufficiently understood.

### 5.5 Exit Criteria

- Test scenarios and test cases have been documented.
- Expected results and required test data are defined.
- Test cases have been reviewed.
- Requirements can be traced to relevant test cases, where applicable.

### 5.6 Inputs

- Approved or reviewed requirements.
- Software Test Plan.
- Application workflows.
- Requirement Traceability Matrix.

### 5.7 Outputs

- Test Scenarios.
- Test Cases.
- Test Data.
- Updated Requirement Traceability Matrix.

---

## 6. Phase 4 – Test Environment Setup

### 6.1 Objective

To prepare and verify the hardware, software, database, application build, browsers and tools required for testing.

### 6.2 Activities

- Identify the required operating system and hardware.
- Install or verify the required runtime and development tools.
- Configure the application using the project's approved setup instructions.
- Configure the test database and test accounts.
- Prepare sample records and test data.
- Configure supported browsers and devices.
- Install and configure testing tools.
- Verify application and database connectivity.
- Confirm that test data is separate from production data.
- Perform a smoke test to confirm basic environment readiness.
- Record environment versions and configuration details.

### 6.3 Entry Criteria

- Environment requirements are identified.
- Application source code or a testable build is available.
- Required access and configuration information are available.

### 6.4 Exit Criteria

- The application can be started in the agreed test environment.
- Database connectivity has been checked.
- Required test accounts and data are available.
- Required browsers and testing tools are ready.
- Environment issues are resolved or documented.

### 6.5 Inputs

- Test Environment requirements.
- Application source code or build.
- Database setup instructions.
- Test data requirements.
- Testing tool requirements.

### 6.6 Outputs

- Configured Test Environment.
- Environment Configuration Record.
- Test Data and Test Accounts.
- Environment Readiness or Smoke Test Results.

---

## 7. Phase 5 – Test Execution

### 7.1 Objective

To execute the prepared test cases, compare actual results with expected results, record evidence and report defects.

### 7.2 Activities

- Confirm that the correct application build and test environment are being used.
- Execute test cases according to their priority.
- Record actual results and execution status.
- Capture screenshots, logs or other relevant evidence.
- Mark each test as Pass, Fail, Blocked or Not Run.
- Report defects with clear reproduction steps.
- Assign severity and priority using the agreed defect process.
- Retest defects after fixes are made available.
- Perform regression testing on affected and related functionality.
- Update the Requirement Traceability Matrix and execution records.
- Report testing progress and risks to the team.

### 7.3 Test Execution Status Definitions

| Status | Meaning |
|---|---|
| Pass | Actual result matches the expected result |
| Fail | Actual result does not match the expected result |
| Blocked | Testing cannot continue because of an issue or dependency |
| Not Run | Test case has not yet been executed |
| Not Applicable | Test case does not apply to the agreed build or scope |

A test case must not be marked Pass without execution evidence or a recorded result that supports the outcome.

### 7.4 Defect Reporting

Each defect should include:

- Unique defect ID.
- Related test case ID.
- Defect title and affected module.
- Application build and test environment.
- Preconditions and test data.
- Steps to reproduce.
- Expected result.
- Actual result.
- Severity and priority.
- Supporting evidence.
- Current status.

### 7.5 Retesting and Regression Testing

**Retesting** checks whether a previously reported defect has been corrected.

**Regression testing** checks whether a change or defect fix has negatively affected existing functionality.

Both activities should be recorded separately where possible.

### 7.6 Entry Criteria

- Test cases and test data are available.
- The test environment has passed readiness checks.
- A testable application build is available.
- Required access and test accounts are available.

### 7.7 Exit Criteria

- Planned test cases have been executed or their remaining status explained.
- Results and supporting evidence have been recorded.
- Defects have been logged and communicated.
- Required retesting and regression testing have been completed.
- Outstanding risks and blocked tests have been documented.

### 7.8 Inputs

- Test Cases.
- Test Data.
- Test Environment.
- Application Build.
- Defect Management Procedure.

### 7.9 Outputs

- Test Execution Records.
- Defect Reports.
- Retesting Results.
- Regression Testing Results.
- Updated Requirement Traceability Matrix.
- Testing Progress Information.

---

## 8. Phase 6 – Test Cycle Closure

### 8.1 Objective

To evaluate the completed testing cycle, assess whether the exit criteria have been met and prepare the final test execution summary.

### 8.2 Activities

- Review planned and executed test cases.
- Calculate test execution and pass percentages.
- Summarise passed, failed, blocked and not-run test cases.
- Review open defects by severity and priority.
- Evaluate requirement and test coverage.
- Review testing risks and limitations.
- Record lessons learned.
- Identify areas requiring further testing.
- Prepare the Test Execution Summary.
- Obtain relevant team review or sign-off.

### 8.3 Entry Criteria

- The planned test cycle has reached its agreed stopping point.
- Execution records and defect reports are available.
- Retesting and regression results are recorded.

### 8.4 Exit Criteria

- Test results have been reviewed.
- Testing metrics have been calculated.
- Outstanding defects and limitations are documented.
- The Test Execution Summary is prepared.
- The testing cycle is formally closed or its continuation is agreed.

### 8.5 Inputs

- Test Execution Records.
- Defect Reports.
- Requirement Traceability Matrix.
- Test Plan and exit criteria.
- Retesting and regression results.

### 8.6 Outputs

- Test Execution Summary.
- Test Metrics.
- Open Defect Summary.
- Lessons Learned.
- Test Closure Record.

---

## 9. STLC Roles and Responsibilities

The following responsibilities may be allocated to individual team members according to the project team's agreed structure.

| Role / Responsibility Area | Main Responsibilities |
|---|---|
| Test Planning | Define scope, strategy, schedule and resources |
| Requirement Analysis | Review requirements and identify testable items |
| Test Design | Prepare test scenarios, test cases and test data |
| Environment Management | Prepare and verify the testing environment |
| Test Execution | Execute test cases and record results |
| Defect Management | Report, track, retest and verify defects |
| Quality Analysis | Review metrics, coverage and quality findings |
| Documentation | Maintain test plans, reports and supporting evidence |

One team member may perform more than one responsibility. The project team should record the actual person assigned to each responsibility.

---

## 10. STLC Documents and Deliverables

| STLC Phase | Main Deliverable |
|---|---|
| Requirement Analysis | Requirement Analysis Notes and RTM |
| Test Planning | `02_Software_Test_Plan.md` |
| Test Case Development | `03_Test_Cases.xlsx` |
| Test Environment Setup | `02_Test_Environment.md` |
| Test Execution | Execution records and defect reports |
| Test Cycle Closure | `04_Test_Execution_Summary.md` |

The deliverables should be maintained in the project repository and updated when approved changes occur.

---

## 11. Testing Metrics

The following metrics may be used to evaluate test progress and results.

### 11.1 Test Execution Percentage

\[
\text{Execution \%} =
\frac{\text{Executed Test Cases}}{\text{Total Planned Test Cases}}
\times 100
\]

For this calculation, the team must define whether blocked or not-applicable cases are excluded.

### 11.2 Test Pass Percentage

\[
\text{Pass \%} =
\frac{\text{Passed Test Cases}}{\text{Executed Test Cases}}
\times 100
\]

### 11.3 Defect Count

The total number of defects recorded during the test cycle, grouped by severity and status.

### 11.4 Requirement Coverage

\[
\text{Requirement Coverage \%} =
\frac{\text{Requirements Covered by Test Cases}}{\text{Total Testable Requirements}}
\times 100
\]

Metrics should be calculated from actual recorded results. Targets and thresholds must be agreed by the project team rather than assumed.

---

## 12. Change and Version Control

- Store this document in the project's GitHub repository.
- Use Git to track changes to the document and related test artefacts.
- Update the version number when a significant revision is made.
- Record important changes in the project commit history.
- Ensure that the test cases and execution summary correspond to the application version being tested.
- Do not store real user passwords, personal information or production secrets in the repository.

---

## 13. Conclusion

This STLC Process document establishes a structured approach for planning, designing, executing and closing software testing activities for LearnMore.lk.

Following these phases will help the QA team maintain traceability between requirements and test cases, record defects consistently, evaluate testing progress and produce reliable testing evidence.

The process should be reviewed and updated when the application scope, requirements or testing approach changes.

---

## 14. References

1. ISO/IEC/IEEE 29119 series – Software Testing.
2. ISO/IEC 25010:2023 – Systems and software quality models.
3. LearnMore.lk – `02_Software_Test_Plan.md`.
4. LearnMore.lk – `03_Quality_Model.md`.

---

**Document End**  
**Project:** LearnMore.lk  
**Document:** `01_STLC_Process.md`  
**Version:** 1.0
