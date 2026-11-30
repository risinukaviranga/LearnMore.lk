# 04 – Verification and Validation (V&V)
## LearnMore.lk – Software Testing & Quality Assurance Project

**Document ID:** LM-QA-04  
**Project:** LearnMore.lk  
**Document Type:** Verification and Validation Plan  
**Version:** 1.0  
**Status:** Draft

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define the Verification and Validation (V&V) approach for the LearnMore.lk web application.

Verification and Validation activities are essential parts of Software Quality Assurance (SQA). They help ensure that the software meets its specified requirements and satisfies the expectations of its intended users.

This document describes the verification and validation objectives, techniques, activities, responsibilities, test procedures and acceptance criteria that will be followed throughout the project.

### 1.2 Project Background

LearnMore.lk is an online learning management platform designed to provide educational resources and services through a web-based application.

The system includes functionalities such as:

- User registration and authentication.
- User profile management.
- E-book management.
- Past examination paper access.
- Online learning resources.
- Shopping cart functionality.
- Order management.
- Administrative dashboard.

Since the application supports different user activities and manages user-related information, systematic verification and validation are required to evaluate its quality.

### 1.3 Objectives

The main objectives are:

1. Verify that the application is developed according to specified requirements.
2. Validate that the application meets user expectations.
3. Identify errors and defects during development and testing.
4. Verify the correctness of system functionality.
5. Validate the usability and accessibility of the application.
6. Verify that system components interact correctly.
7. Evaluate application performance and reliability.
8. Verify that appropriate security controls are implemented.
9. Maintain evidence of verification and validation activities.
10. Ensure that the application satisfies agreed acceptance criteria.

---

## 2. Understanding Verification and Validation

### 2.1 Verification

Verification is the process of evaluating software work products to determine whether they satisfy specified requirements.

It focuses on checking whether the product is being developed correctly according to its specifications.

**Key question: Are we building the product right?**

Verification activities include:

- Requirement reviews.
- Design reviews.
- Code inspections.
- Code reviews.
- Static code analysis.
- Test case reviews.
- Database schema reviews.
- Technical documentation reviews.

**Example in LearnMore.lk:**

The requirement states that users must be able to register using valid information.

The QA team reviews the requirements, registration design, validation rules and implementation to verify that the development follows the specified requirements.

### 2.2 Validation

Validation is the process of evaluating the developed software to determine whether it satisfies the intended use and user needs.

It focuses on whether the final product provides the expected functionality and user experience.

**Key question: Are we building the right product?**

Validation activities include:

- Functional testing.
- System testing.
- User Acceptance Testing (UAT).
- Usability testing.
- Performance testing.
- Compatibility testing.
- Real-world usage scenario testing.

**Example in LearnMore.lk:**

A student attempts to register, log in and access available learning materials.

The QA team evaluates whether the application allows the student to complete these activities successfully.

### 2.3 Difference Between Verification and Validation

| Verification | Validation |
|---|---|
| Checks whether requirements and specifications are followed | Checks whether user needs are satisfied |
| Focuses on development work products | Focuses on the developed software |
| Can be performed without executing the software | Usually involves executing the software |
| Includes reviews and inspections | Includes testing and user evaluation |
| Detects specification and implementation issues | Detects failures to meet intended use |
| Example: Reviewing registration requirements | Example: Testing actual user registration |

### 2.4 Verification and Validation Relationship

Verification and Validation are complementary activities.

Verification ensures that development work products conform to specifications, while validation provides evidence that the software meets its intended purpose.

Both activities are required to achieve software quality.

---

## 3. Verification Strategy

### 3.1 Verification Objectives

The verification process aims to:

- Ensure that requirements are complete and understandable.
- Ensure that the system design follows requirements.
- Identify coding errors before execution.
- Verify database structure and relationships.
- Ensure that test cases correctly represent requirements.
- Maintain consistency across project documentation.

### 3.2 Verification Techniques

#### 3.2.1 Requirement Review

The QA team reviews the project requirements to identify:

- Missing requirements.
- Ambiguous statements.
- Conflicting requirements.
- Incorrect functional descriptions.
- Missing acceptance criteria.

**Expected Result:** Requirements should be clear, complete, consistent and testable.

#### 3.2.2 Design Review

The system architecture and design will be reviewed to ensure that they support the specified requirements.

Activities include:

- Reviewing frontend structure.
- Reviewing backend architecture.
- Reviewing database design.
- Reviewing application workflows.
- Reviewing user interface designs.

**Expected Result:** The design should be consistent with the requirements and technical architecture.

#### 3.2.3 Code Review

Source code will be reviewed to identify implementation problems.

The review will focus on:

- Coding standards.
- Code readability.
- Logical errors.
- Code duplication.
- Input validation.
- Security-related implementation issues.
- Exception handling.

**Tools:** Visual Studio Code, GitHub and SonarQube.

#### 3.2.4 Static Code Analysis

Static code analysis evaluates source code without executing the application.

The project may use SonarQube to identify:

- Code smells.
- Potential bugs.
- Security hotspots.
- Maintainability issues.
- Code duplication.

#### 3.2.5 Test Case Review

Test cases will be reviewed before execution to ensure:

- Requirements are covered.
- Test steps are understandable.
- Expected results are clearly defined.
- Positive and negative scenarios are included.
- Boundary conditions are considered.

### 3.3 Verification Activities

| No. | Activity | Expected Outcome |
|---|---|---|
| 1 | Requirement Review | Approved requirements |
| 2 | Design Review | Design consistency |
| 3 | Code Review | Improved code quality |
| 4 | Static Code Analysis | Identification of code issues |
| 5 | Database Review | Correct database structure |
| 6 | Test Case Review | Accurate test cases |
| 7 | Documentation Review | Complete project documentation |

---

## 4. Validation Strategy

### 4.1 Validation Objectives

The validation process aims to:

- Confirm that system functionality meets user requirements.
- Evaluate the actual behaviour of the application.
- Verify that users can complete important activities.
- Identify functional and non-functional defects.
- Evaluate the overall user experience.
- Confirm that the application is suitable for its intended purpose.

### 4.2 Validation Techniques

#### 4.2.1 Functional Testing

Functional testing verifies that the application performs its required functions correctly.

Examples:

- Register a new user.
- Log in using valid credentials.
- Reject invalid login attempts.
- Update user profile information.
- View available e-books.
- Access past examination papers.
- Add products to the shopping cart.
- Update or remove cart items.
- Manage orders.
- Access administrative functions.

#### 4.2.2 Integration Testing

Integration testing verifies that different modules work together correctly.

Examples:

- Registration and database integration.
- Login and authentication integration.
- Shopping cart and order integration.
- Admin dashboard and database integration.
- Frontend and backend communication.

#### 4.2.3 System Testing

System testing evaluates the complete application as a unified system.

The following areas will be evaluated:

- Functional correctness.
- User navigation.
- Database operations.
- Application stability.
- Error handling.
- Security controls.
- Compatibility.

#### 4.2.4 User Acceptance Testing (UAT)

User Acceptance Testing evaluates whether the application satisfies the needs of its intended users.

Representative users will be asked to perform common activities.

Example scenarios:

1. A student creates an account.
2. A student logs into the application.
3. A student searches for educational resources.
4. A student accesses available learning materials.
5. A user adds an available item to the shopping cart.
6. An administrator manages relevant system content.

The results will be recorded to determine whether the application meets the agreed acceptance criteria.

#### 4.2.5 Usability Testing

Usability testing evaluates how easily users can interact with the application.

Testing activities include:

- Navigation evaluation.
- Form usability.
- Error message clarity.
- Mobile responsiveness.
- Interface consistency.
- Accessibility checks.

#### 4.2.6 Performance Testing

Performance testing evaluates the application's behaviour under different workloads.

Testing activities include:

- Page response time measurement.
- API response time measurement.
- Concurrent user testing.
- Load testing.
- Stress testing.

**Tool:** Apache JMeter.

#### 4.2.7 Security Testing

Security testing evaluates whether the application protects user information and prevents unauthorized access.

Testing activities include:

- Authentication testing.
- Authorization testing.
- Role-based access control testing.
- Input validation testing.
- SQL injection testing.
- Cross-Site Scripting (XSS) testing.
- Session management testing.

Testing must be conducted only in the authorized project environment.

---

## 5. Verification and Validation by Development Phase

V&V activities will be conducted throughout the Software Development Life Cycle (SDLC).

| SDLC Phase | Verification Activities | Validation Activities |
|---|---|---|
| Requirement Analysis | Requirement reviews | Requirement acceptance |
| System Design | Architecture and design reviews | Prototype and workflow evaluation |
| Implementation | Code reviews and static analysis | Unit testing |
| Integration | Interface and database reviews | Integration testing |
| System Testing | Test procedure reviews | System testing |
| Acceptance | Acceptance criteria review | User Acceptance Testing |
| Maintenance | Change and code reviews | Regression testing |

This approach helps identify defects as early as possible.

---

## 6. Verification and Validation Test Matrix

The following matrix identifies important LearnMore.lk modules and their corresponding V&V activities.

| Module | Verification Activity | Validation Activity |
|---|---|---|
| User Registration | Review registration rules and validation logic | Execute registration test cases |
| User Login | Review authentication implementation | Test valid and invalid login |
| User Profile | Review profile data structure | Test profile updates |
| E-book Management | Review database schema and access logic | Test e-book listing and access |
| Past Papers | Review resource management logic | Test past paper access |
| Online Classes | Review class-related requirements | Test available class functionality |
| Shopping Cart | Review cart calculations and business logic | Test add, remove and update operations |
| Order Management | Review order processing logic | Test order creation and management |
| Admin Dashboard | Review authorization and admin permissions | Test administrative activities |
| Database | Review relationships and constraints | Test data storage and retrieval |

---

## 7. Roles and Responsibilities

Different team members will participate in verification and validation activities.

| Role | Responsibilities |
|---|---|
| QA Team Leader | Coordinate V&V activities and review reports |
| Requirement Analyst | Review and clarify system requirements |
| Developer | Review and correct implementation issues |
| Verification Team | Conduct reviews, inspections and static analysis |
| Functional Testing Team | Perform functional and integration testing |
| Automation Testing Team | Develop and execute automated tests |
| Performance Testing Team | Evaluate performance and scalability |
| Security Testing Team | Evaluate security controls |
| User Representatives | Participate in acceptance testing |

Team members may perform multiple responsibilities depending on project size and resource availability.

---

## 8. Entry and Exit Criteria

### 8.1 Verification Entry Criteria

Verification activities can begin when:

- Project requirements are available.
- Relevant design documents are prepared.
- Source code or technical work products are accessible.
- Review criteria have been established.
- Verification responsibilities are assigned.

### 8.2 Verification Exit Criteria

Verification activities are considered complete when:

- Relevant work products have been reviewed.
- Identified issues have been documented.
- Critical specification inconsistencies have been addressed.
- Required review records are maintained.
- Verification results are documented.

### 8.3 Validation Entry Criteria

Validation activities can begin when:

- The application or relevant module is available.
- The test environment is configured.
- Required test data is prepared.
- Test cases are approved.
- The application is sufficiently stable for the planned testing.

### 8.4 Validation Exit Criteria

Validation activities are considered complete when:

- Planned validation test cases have been executed.
- Results have been documented.
- Critical defects have been resolved or formally assessed.
- Required regression testing has been completed.
- Agreed acceptance criteria have been evaluated.
- Validation reports have been prepared.

---

## 9. Defect Management and Reporting

Defects identified during verification and validation will be documented and tracked.

### 9.1 Defect Categories

Defects may be classified into the following categories:

- Requirement Defect.
- Design Defect.
- Coding Defect.
- Functional Defect.
- Integration Defect.
- Performance Defect.
- Security Defect.
- Usability Defect.
- Compatibility Defect.

### 9.2 Defect Reporting Information

Each reported defect should contain:

1. Defect ID.
2. Defect title.
3. Related module.
4. Defect description.
5. Steps to reproduce.
6. Expected result.
7. Actual result.
8. Severity.
9. Priority.
10. Supporting evidence.
11. Current status.

### 9.3 Defect Life Cycle

New → Assigned → Open → Fixed → Retest → Verified → Closed.

If the defect remains unresolved after retesting, it will be reopened.

---

## 10. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Incomplete requirements | Incorrect verification results | Conduct requirement reviews |
| Inadequate test coverage | Important defects may remain undetected | Maintain requirement traceability |
| Unstable application | Validation delays | Verify environment readiness |
| Incorrect test data | Unreliable results | Prepare controlled test data |
| Limited testing time | Incomplete V&V activities | Prioritise critical modules |
| Undocumented changes | Invalid previous test results | Maintain Git version control |
| Integration failures | Incorrect system behaviour | Perform integration testing |
| Insufficient user feedback | Poor usability evaluation | Include representative users in UAT |

---

## 11. Verification and Validation Deliverables

The following documents and evidence will be maintained:

| No. | Deliverable |
|---|---|
| 1 | Requirement Review Report |
| 2 | System Design Review Report |
| 3 | Code Review Report |
| 4 | Static Code Analysis Report |
| 5 | Test Case Review Report |
| 6 | Functional Testing Report |
| 7 | Integration Testing Report |
| 8 | System Testing Report |
| 9 | User Acceptance Testing Report |
| 10 | Performance Testing Report |
| 11 | Security Testing Report |
| 12 | Defect Report |
| 13 | Regression Testing Report |
| 14 | Final V&V Summary Report |

Evidence may include screenshots, test execution records, code review comments, test reports and defect tracking records.

---

## 12. Quality Metrics

The following metrics will be used to evaluate V&V effectiveness.

### 12.1 Requirement Verification Coverage

Measures the percentage of requirements that have undergone verification.

Formula:

Requirement Verification Coverage = (Verified Requirements / Total Requirements) × 100

### 12.2 Requirement Validation Coverage

Measures the percentage of testable requirements validated through testing.

Formula:

Requirement Validation Coverage = (Validated Requirements / Total Testable Requirements) × 100

### 12.3 Review Defect Detection Rate

Measures the number of defects identified during reviews relative to all identified defects.

Formula:

Review Defect Detection Rate = (Defects Found During Reviews / Total Identified Defects) × 100

### 12.4 Validation Test Pass Rate

Measures the percentage of executed validation test cases that pass.

Formula:

Validation Test Pass Rate = (Passed Test Cases / Executed Test Cases) × 100

### 12.5 Defect Reopen Rate

Measures the percentage of fixed defects that are reopened after retesting.

Formula:

Defect Reopen Rate = (Reopened Defects / Fixed Defects Retested) × 100

These metrics will be recorded during the testing process and included in the final QA report.

---

## 13. Conclusion

Verification and Validation are essential activities for ensuring the quality of the LearnMore.lk application.

Verification ensures that project requirements, designs, code and other work products follow the specified standards and requirements.

Validation ensures that the developed application meets its intended purpose and satisfies user expectations.

By implementing the V&V approach described in this document, the QA team will be able to identify defects, improve software quality, reduce development risks and provide evidence that LearnMore.lk meets its agreed requirements.

---

## 14. References

1. ISO/IEC/IEEE 29148 – Requirements Engineering.
2. ISO/IEC/IEEE 29119 – Software Testing.
3. ISO/IEC 25010:2023 – Software Product Quality Model.
4. IEEE 1012 – System, Software and Hardware Verification and Validation.
5. OWASP Web Security Testing Guide – https://owasp.org/www-project-web-security-testing-guide/
6. LearnMore.lk Software Test Plan – LM-QA-02.
7. LearnMore.lk Software Quality Model – LM-QA-03.

---

**Document End**

**Project:** LearnMore.lk  
**Document:** 04_Verification_Validation.md  
**Version:** 1.0
