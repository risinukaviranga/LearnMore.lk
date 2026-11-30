# 03 – Software Quality Model
## LearnMore.lk – Software Testing & Quality Assurance Project

**Document ID:** LM-QA-03  
**Project:** LearnMore.lk  
**Document Type:** Software Quality Model  
**Version:** 1.0  
**Status:** Draft  
**Quality Standard:** ISO/IEC 25010:2023

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define the software quality model that will be used to evaluate the quality of the LearnMore.lk web application.

The document identifies important software quality characteristics, defines quality objectives, and establishes measurable criteria for evaluating the system.

It provides a structured approach to ensure that LearnMore.lk meets the expected requirements of functionality, performance, security, reliability, usability and maintainability.

### 1.2 Background

Software quality is an important factor in developing reliable and effective applications.

LearnMore.lk is an online learning platform that provides educational resources and services to users.

Since the system handles user accounts, educational materials, shopping cart operations and administrative activities, it is important to evaluate the application from different quality perspectives.

For this purpose, the project adopts the ISO/IEC 25010:2023 Software Product Quality Model.

### 1.3 Quality Model Selection

The project uses ISO/IEC 25010:2023, which defines nine software product quality characteristics.

These characteristics provide a framework for specifying, measuring and evaluating software quality throughout the product lifecycle.

The nine characteristics are:

1. Functional Suitability
2. Performance Efficiency
3. Compatibility
4. Interaction Capability
5. Reliability
6. Security
7. Maintainability
8. Flexibility
9. Safety

**Reference:** https://www.iso.org/standard/78176.html

---

## 2. ISO/IEC 25010:2023 Quality Characteristics

### 2.1 Functional Suitability

**Definition:** The degree to which the software provides functions that meet stated and implied needs when used under specified conditions.

Functional suitability ensures that all required functionalities of LearnMore.lk operate correctly.

**Sub-characteristics:**

- Functional Completeness
- Functional Correctness
- Functional Appropriateness

**Application to LearnMore.lk:**

- Verify user registration and login.
- Verify user profile management.
- Verify e-book listing and access.
- Verify past paper management.
- Verify shopping cart operations.
- Verify order management.
- Verify administrative functions.

**Testing Methods:**

- Functional Testing
- Unit Testing
- Integration Testing
- System Testing
- Black-Box Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Functional test pass rate | At least 95% |
| Critical functionality correctness | 100% |
| Critical functional defects | 0 unresolved |

### 2.2 Performance Efficiency

**Definition:** The performance of the software in relation to the amount of resources used under specified conditions.

Performance efficiency evaluates how quickly and efficiently LearnMore.lk responds to user requests.

**Sub-characteristics:**

- Time Behaviour
- Resource Utilization
- Capacity

**Application to LearnMore.lk:**

- Measure login response time.
- Measure page loading time.
- Evaluate database query performance.
- Evaluate resource consumption.
- Test multiple concurrent users.
- Evaluate application performance under increased workloads.

**Testing Methods:**

- Performance Testing
- Load Testing
- Stress Testing
- Apache JMeter Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Typical page response time | 3 seconds or less |
| API response time | 2 seconds or less |
| Concurrent user testing | 50 users |
| Unexpected performance failures | 0 under agreed test load |

*These are proposed project targets, not mandatory ISO requirements.*

### 2.3 Compatibility

**Definition:** The degree to which a product, system or component can exchange information with other products, systems or components, and/or perform its required functions while sharing the same hardware or software environment.

**Sub-characteristics:**

- Co-existence
- Interoperability

**Application to LearnMore.lk:**

- Verify operation across supported browsers.
- Test application compatibility with different screen sizes.
- Verify communication between frontend and backend.
- Verify communication between the application and PostgreSQL database.
- Verify integration with supported external services.

**Testing Methods:**

- Compatibility Testing
- Cross-Browser Testing
- Integration Testing
- API Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Supported browser compatibility | 100% of selected browser tests pass |
| Critical integration test pass rate | 100% |
| Major compatibility defects | 0 unresolved |

### 2.4 Interaction Capability

**Definition:** The degree to which a product or system enables interaction with users to exchange information through its user interface to complete specified tasks.

Interaction capability focuses on the quality of user interaction with LearnMore.lk.

**Sub-characteristics:**

- Appropriateness Recognizability
- Learnability
- Operability
- User Error Protection
- User Engagement
- Inclusivity
- User Assistance
- Self-Descriptiveness

**Application to LearnMore.lk:**

- Evaluate navigation and menu structures.
- Evaluate registration form usability.
- Verify error messages and validation feedback.
- Evaluate mobile responsiveness.
- Check accessibility of important interface elements.
- Verify that users can understand and complete common tasks.
- Evaluate the clarity of instructions and system feedback.

**Testing Methods:**

- Usability Testing
- User Acceptance Testing
- Responsive UI Testing
- Accessibility Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Successful completion of selected user tasks | At least 90% |
| Critical navigation errors | 0 |
| Major UI defects | 0 unresolved |
| Required accessibility checks | All agreed checks passed |

### 2.5 Reliability

**Definition:** The degree to which a system, product or component performs specified functions under specified conditions for a specified period of time.

Reliability evaluates whether LearnMore.lk operates consistently without unexpected failures.

**Sub-characteristics:**

- Faultlessness
- Availability
- Fault Tolerance
- Recoverability

**Application to LearnMore.lk:**

- Verify that the application operates without unexpected crashes.
- Test database connection failures.
- Verify handling of invalid requests.
- Test recovery from application interruptions.
- Verify that important user data is not lost during failures.
- Evaluate the availability of important system functions.

**Testing Methods:**

- Reliability Testing
- Recovery Testing
- Regression Testing
- Error Handling Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Successful execution of critical test scenarios | 100% |
| Data loss during tested recovery scenarios | 0 |
| Unexpected application crashes | 0 during agreed test runs |
| Critical recovery defects | 0 unresolved |

### 2.6 Security

**Definition:** The degree to which a product or system protects information and data so that people or other products or systems have the degree of data access appropriate to their types and levels of authorization.

Security is particularly important because LearnMore.lk handles user information and administrative access.

**Sub-characteristics:**

- Confidentiality
- Integrity
- Non-repudiation
- Accountability
- Authenticity
- Resistance

**Application to LearnMore.lk:**

- Verify secure user authentication.
- Verify password protection.
- Test role-based access control.
- Verify that unauthorized users cannot access administrative functions.
- Test input validation.
- Evaluate protection against SQL injection.
- Evaluate protection against Cross-Site Scripting (XSS).
- Verify session management.
- Check that sensitive information is not exposed.

**Testing Methods:**

- Security Testing
- Authentication Testing
- Authorization Testing
- Vulnerability Testing
- OWASP-Based Security Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Unauthorized access to restricted functions | 0 successful attempts |
| Critical security vulnerabilities | 0 unresolved |
| Password protection checks | 100% pass |
| Role-based access test cases | 100% pass |

### 2.7 Maintainability

**Definition:** The degree of effectiveness and efficiency with which a product or system can be modified by the intended maintainers.

Maintainability evaluates how easily developers can understand, modify, test and improve the LearnMore.lk application.

**Sub-characteristics:**

- Modularity
- Reusability
- Analysability
- Modifiability
- Testability

**Application to LearnMore.lk:**

- Evaluate source code organization.
- Check code duplication.
- Evaluate component reusability.
- Analyse code complexity.
- Verify that defects can be identified and corrected.
- Evaluate automated test coverage.
- Review coding standards.

**Testing and Evaluation Methods:**

- White-Box Testing
- Static Code Analysis
- Code Review
- SonarQube Analysis
- Unit Test Coverage Analysis

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Critical code quality issues | 0 unresolved |
| Unit test coverage | At least 70% for selected testable modules |
| Maintainability issues | Documented and reviewed |
| Critical code duplication | 0 unresolved high-impact cases |

### 2.8 Flexibility

**Definition:** The degree to which a product or system can be adapted to changes in its environment, requirements or usage.

Flexibility evaluates the ability of LearnMore.lk to operate and adapt to different environments and future requirements.

**Sub-characteristics:**

- Adaptability
- Scalability
- Installability
- Replaceability

**Application to LearnMore.lk:**

- Verify application operation in different supported environments.
- Evaluate responsiveness across screen sizes.
- Test system behaviour with increased numbers of users.
- Evaluate database growth.
- Verify that application components can be updated.
- Evaluate deployment and installation procedures.

**Testing Methods:**

- Scalability Testing
- Compatibility Testing
- Installation Testing
- Configuration Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Supported device and screen configurations | All selected configurations pass |
| Scalability test | 50 concurrent users under agreed workload |
| Deployment test | Successful deployment in the agreed environment |
| Critical configuration failures | 0 unresolved |

### 2.9 Safety

**Definition:** The degree to which a product or system, under defined conditions, avoids a state in which human life, health, property or the environment is endangered.

For LearnMore.lk, safety considerations will focus on preventing harmful or unintended system behaviour and protecting users and their data.

**Sub-characteristics:**

- Operational Constraint
- Risk Identification
- Fail Safe
- Hazard Warning
- Safe Integration

**Application to LearnMore.lk:**

- Prevent accidental loss of important user information.
- Verify safe handling of unexpected application errors.
- Ensure that destructive administrative actions require appropriate confirmation.
- Identify risks associated with incorrect order processing.
- Verify that failures do not expose sensitive information.
- Ensure that external integrations do not introduce unsafe behaviour.

**Testing Methods:**

- Risk-Based Testing
- Error Handling Testing
- Recovery Testing
- Integration Testing

**Quality Measurement:**

| Metric | Proposed Target |
|---|---|
| Unintended destructive actions | 0 in agreed test scenarios |
| Critical safety-related defects | 0 unresolved |
| Critical error-handling scenarios | 100% pass |
| Identified high-risk scenarios | All documented and reviewed |

---

## 3. Quality Model Summary

The following table summarises the nine quality characteristics and their relevance to LearnMore.lk.

| No. | Quality Characteristic | Main Evaluation Area | Priority |
|---|---|---|---|
| 1 | Functional Suitability | System functionality | High |
| 2 | Performance Efficiency | Response time and resources | High |
| 3 | Compatibility | Browser and system integration | Medium |
| 4 | Interaction Capability | User experience and accessibility | High |
| 5 | Reliability | Stability and recovery | High |
| 6 | Security | Data protection and access control | Very High |
| 7 | Maintainability | Code quality and modification | High |
| 8 | Flexibility | Adaptability and scalability | Medium |
| 9 | Safety | Prevention of harmful failures | Medium |

---

## 4. Quality Assurance and Quality Control

### 4.1 Quality Assurance (QA)

Quality Assurance focuses on preventing defects by improving the processes used to develop and test the application.

Activities include:

- Reviewing software requirements.
- Reviewing test plans and test cases.
- Following coding standards.
- Conducting code reviews.
- Following the Software Testing Life Cycle.
- Reviewing development and testing documentation.
- Maintaining version control through GitHub.

### 4.2 Quality Control (QC)

Quality Control focuses on identifying defects in the developed application through testing and inspection.

Activities include:

- Functional testing.
- Integration testing.
- System testing.
- Regression testing.
- Performance testing.
- Security testing.
- Usability testing.
- Defect reporting and verification.

### 4.3 QA and QC Relationship

Quality Assurance → Prevent Defects → Improve Development Processes.

Quality Control → Detect Defects → Verify Software Quality.

Both activities contribute to achieving the expected quality of LearnMore.lk.

---

## 5. Quality Metrics and Evaluation

Quality metrics will be used to measure the effectiveness of testing activities and the quality of the application.

### 5.1 Test Pass Percentage

Measures the percentage of executed test cases that pass successfully.

Formula:

Test Pass Percentage = (Passed Test Cases / Executed Test Cases) × 100

### 5.2 Defect Density

Measures the number of identified defects relative to the size of the software.

Formula:

Defect Density = Total Defects / Software Size

The software size may be measured using KLOC (thousand lines of code) or another consistently applied size measure.

### 5.3 Test Coverage

Measures the percentage of identified requirements covered by test cases.

Formula:

Requirement Coverage = (Requirements Covered by Test Cases / Total Testable Requirements) × 100

### 5.4 Defect Removal Efficiency (DRE)

Measures the effectiveness of defect identification and removal before release.

Formula:

DRE = (Defects Removed Before Release / Total Defects Found Before and After Release) × 100

### 5.5 Code Coverage

Measures the percentage of executable code covered by automated tests.

Formula:

Code Coverage = (Executed Code Elements / Total Measurable Code Elements) × 100

### 5.6 Response Time

Measures the time taken by the application to respond to a user request.

Response Time = Request Completion Time − Request Start Time

These metrics will be recorded and analysed during the testing process.

---

## 6. Quality Evaluation Process

The following process will be followed to evaluate software quality.

**Step 1 – Identify Quality Requirements**

Identify the quality expectations of LearnMore.lk.

**Step 2 – Select Quality Characteristics**

Select the relevant ISO/IEC 25010:2023 characteristics.

**Step 3 – Define Quality Metrics**

Establish measurable indicators and proposed targets.

**Step 4 – Design Test Cases**

Prepare test cases to evaluate the selected quality characteristics.

**Step 5 – Execute Testing**

Conduct the planned testing activities.

**Step 6 – Collect Results**

Record test results, defects, performance measurements and other evidence.

**Step 7 – Evaluate Quality**

Compare actual results against the agreed quality targets.

**Step 8 – Report Findings**

Prepare quality evaluation reports and recommend improvements.

### Quality Evaluation Workflow

Quality Requirements → Quality Characteristics → Quality Metrics → Test Case Design → Test Execution → Result Analysis → Quality Report.

---

## 7. Quality Acceptance Criteria

The application will be evaluated against the following proposed acceptance criteria.

1. All critical functional requirements must operate correctly.
2. No unresolved critical defects should remain at the agreed release stage.
3. Critical security test scenarios must pass.
4. Core user activities must be completed successfully.
5. The application must operate within the agreed performance targets.
6. Important database operations must maintain data integrity.
7. The application must pass the agreed compatibility tests.
8. Required test documentation must be completed.
9. Identified high-priority risks must be reviewed and documented.

Final acceptance will be based on the project team's agreed requirements and testing evidence.

---

## 8. Conclusion

The ISO/IEC 25010:2023 Software Product Quality Model provides a structured framework for evaluating the quality of the LearnMore.lk application.

By evaluating all nine quality characteristics, the QA team can assess the system beyond its basic functionality.

The model supports a comprehensive evaluation of performance, compatibility, interaction capability, reliability, security, maintainability, flexibility and safety.

The defined quality metrics, testing methods and acceptance criteria will help the project team identify weaknesses, improve software quality and produce a reliable learning management platform.

---

## 9. References

1. International Organization for Standardization (ISO). (2023). *ISO/IEC 25010:2023 – Systems and software engineering – Systems and software Quality Requirements and Evaluation (SQuaRE) – Product quality model.*  
   https://www.iso.org/standard/78176.html

2. LearnMore.lk Software Test Plan – Document LM-QA-02.

3. OWASP Foundation. *OWASP Web Security Testing Guide.*  
   https://owasp.org/www-project-web-security-testing-guide/

4. Apache JMeter Documentation.  
   https://jmeter.apache.org/usermanual/

---

**Document End**

**Project:** LearnMore.lk  
**Document:** 03_Quality_Model.md  
**Version:** 1.0
