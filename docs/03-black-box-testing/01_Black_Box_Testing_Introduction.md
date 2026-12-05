# 01. Introduction to Black Box Testing

## 1. Introduction

Black Box Testing is a software testing technique in which the internal
structure, implementation, and source code of an application are not
considered during testing. Instead, the tester focuses on the
functionality of the software by providing inputs and verifying whether
the actual outputs match the expected outputs.

In this project, Black Box Testing is performed on the **LearnMore.lk**
web application to evaluate whether its functionalities work correctly
according to the expected requirements.

The main purpose of this testing is to identify functional errors,
invalid input handling, incorrect outputs, and unexpected system
behaviour from the end user's perspective.

Black Box Testing helps ensure that the application behaves correctly
when users interact with its features.

## 2. Objectives of Black Box Testing

The main objectives of Black Box Testing in the LearnMore.lk project
are:

-   To verify that all major application functionalities work correctly.
-   To ensure that the system produces the expected output for valid
    inputs.
-   To identify errors when invalid inputs are provided.
-   To verify input validation mechanisms.
-   To test boundary conditions and input limits.
-   To ensure that the application handles different user inputs
    correctly.
-   To identify functional defects without examining the internal source
    code.
-   To improve the overall quality, reliability, and usability of the
    application.

## 3. Scope of Black Box Testing

Black Box Testing focuses on the externally observable behaviour of the
LearnMore.lk web application.

The following areas are considered for testing, depending on the
functionalities implemented in the application:

  -----------------------------------------------------------------------
  Testing Area                        Description
  ----------------------------------- -----------------------------------
  User Registration                   Verify that users can register
                                      using valid information and that
                                      invalid information is rejected.

  User Login                          Verify authentication using valid
                                      and invalid credentials.

  Input Validation                    Check whether required fields,
                                      formats, and input restrictions
                                      work correctly.

  Form Submission                     Verify that forms accept valid data
                                      and handle invalid data
                                      appropriately.

  Search Functionality                Verify that users can search for
                                      relevant information and receive
                                      appropriate results.

  Navigation                          Check whether navigation links and
                                      buttons direct users to the correct
                                      pages.

  Data Handling                       Verify that submitted information
                                      is processed and displayed
                                      correctly.

  Error Handling                      Check whether the system displays
                                      appropriate messages when errors
                                      occur.
  -----------------------------------------------------------------------

*Note: Only functionalities that are actually implemented in the
LearnMore.lk application should be included in the final test
execution.*

## 4. Characteristics of Black Box Testing

The main characteristics of Black Box Testing are:

1.  **No Knowledge of Internal Code:** Testers do not need to understand
    the internal implementation of the application.
2.  **Input and Output Focus:** Testing is based on providing inputs and
    checking the resulting outputs.
3.  **Requirement-Based Testing:** Test cases are developed using
    functional requirements and expected system behaviour.
4.  **User Perspective:** Testing evaluates the application from the end
    user's point of view.
5.  **Functional Validation:** The main focus is to verify whether the
    application performs its intended functions correctly.
6.  **Defect Identification:** It helps identify missing functionality,
    incorrect outputs, and input validation problems.

## 5. Black Box Testing Techniques

The following Black Box Testing techniques are selected for the
LearnMore.lk project.

### 5.1 Equivalence Partitioning

Equivalence Partitioning is a test design technique that divides input
data into different groups called equivalence classes.

Each group contains inputs that are expected to produce similar system
behaviour.

Instead of testing every possible input, representative values from each
group are selected.

**Example:**

Consider a registration form that requires a valid email address.

  Equivalence Class   Sample Input     Expected Result
  ------------------- ---------------- -----------------
  Valid email         user@gmail.com   Accepted
  Invalid email       usergmail.com    Rejected
  Empty email         Blank value      Rejected
  Invalid format      user@            Rejected

This technique reduces the number of test cases while maintaining useful
test coverage.

### 5.2 Boundary Value Analysis

Boundary Value Analysis is a testing technique that focuses on values at
the boundaries of input ranges.

Errors frequently occur at the minimum and maximum limits of input
fields.

**Example:**

Assume a password field requires a minimum of 8 characters and a maximum
of 20 characters.

  Test Case             Input Length Expected Result
  ------------------ --------------- -----------------
  Below minimum         7 characters Rejected
  Minimum boundary      8 characters Accepted
  Normal value         12 characters Accepted
  Maximum boundary     20 characters Accepted
  Above maximum        21 characters Rejected

This technique helps identify errors related to input limits.

*The example limits above are illustrative. Actual limits must be
confirmed against the application's implemented validation rules.*

### 5.3 Decision Table Testing

Decision Table Testing is used to test system behaviour when multiple
conditions influence an outcome.

It represents different combinations of conditions and their expected
actions in a tabular format.

**Example: Login Functionality**

  Test Case   Valid Email   Valid Password   Expected Result
  ----------- ------------- ---------------- ------------------
  TC01        Yes           Yes              Login successful
  TC02        Yes           No               Login rejected
  TC03        No            Yes              Login rejected
  TC04        No            No               Login rejected

This technique helps verify that the system responds correctly to
different combinations of input conditions.

## 6. Black Box Testing Process

The following process is followed during Black Box Testing of
LearnMore.lk.

**Step 1: Requirement Analysis**

Identify the functional requirements and features that need to be
tested.

**Step 2: Identify Test Scenarios**

Determine the important scenarios for each application functionality.

**Step 3: Design Test Cases**

Prepare test cases using Equivalence Partitioning, Boundary Value
Analysis, and Decision Table Testing.

**Step 4: Define Test Data**

Prepare valid, invalid, empty, and boundary input values.

**Step 5: Execute Test Cases**

Execute the prepared test cases against the LearnMore.lk application.

**Step 6: Compare Actual and Expected Results**

Verify whether the application's actual behaviour matches the expected
results.

**Step 7: Record Defects**

Document failed test cases, unexpected behaviour, and screenshots as
testing evidence.

**Step 8: Prepare Test Results**

Summarize the test execution results and identify areas that require
improvement.

## 7. Test Environment

Black Box Testing is performed using the LearnMore.lk application in a
suitable testing environment.

  Component            Description
  -------------------- -----------------------------------------------
  Application          LearnMore.lk
  Testing Type         Black Box Testing
  Testing Approach     Functional Testing
  Browser              Google Chrome
  Operating System     Windows
  Test Data            Valid, invalid, empty, and boundary values
  Testing Method       Manual Testing
  Test Documentation   Markdown test documents and test case records
  Evidence             Screenshots of test execution and results

*Update the environment details if a different browser, operating
system, or testing tool is used during actual execution.*

## 8. Entry Criteria

The following conditions should be satisfied before starting Black Box
Testing:

-   The application is available for testing.
-   The main application functionalities are implemented.
-   The testing environment is configured.
-   Functional requirements are identified.
-   Test scenarios are prepared.
-   Test cases are documented.
-   Required test data is available.

## 9. Exit Criteria

Black Box Testing can be considered complete when:

-   All planned test cases have been executed.
-   Expected and actual results have been compared.
-   Failed test cases have been documented.
-   Identified defects have been recorded.
-   Relevant execution screenshots have been collected.
-   Test execution results have been summarized.
-   Outstanding defects and limitations have been documented.

## 10. Expected Outcomes

After completing Black Box Testing, the following outcomes are expected:

-   Verification of the major functional requirements of LearnMore.lk.
-   Identification of incorrect system behaviour.
-   Identification of input validation issues.
-   Verification of boundary conditions.
-   Verification of different combinations of user inputs.
-   Documentation of passed and failed test cases.
-   Collection of testing evidence.
-   Improved confidence in the functional correctness of the
    application.

## 11. Limitations of Black Box Testing

Although Black Box Testing is useful for validating application
functionality, it has some limitations:

1.  It does not directly examine the internal source code.
2.  It cannot guarantee complete code coverage.
3.  It may not identify hidden internal logic errors that do not produce
    observable failures.
4.  Its effectiveness depends on the quality of the requirements and
    test cases.
5.  Testing every possible input combination may not be practical.
6.  It may not identify all performance and security vulnerabilities
    without dedicated testing techniques.

## 12. Conclusion

Black Box Testing is an important part of the Software Testing and
Quality Assurance process for the LearnMore.lk web application.

It helps verify the functional behaviour of the application without
examining its internal implementation.

In this project, Equivalence Partitioning, Boundary Value Analysis, and
Decision Table Testing are used to design effective test cases.

By executing these techniques, the project aims to identify functional
defects, validate user inputs, and ensure that the application behaves
according to its expected requirements.

The results obtained from Black Box Testing will be documented and used
to evaluate the functional quality and reliability of LearnMore.lk.

------------------------------------------------------------------------

**Document Information**

  Item               Details
  ------------------ --------------------------------
  Project Name       LearnMore.lk
  Document Name      Black Box Testing Introduction
  Document Number    01
  Testing Category   Black Box Testing
  Version            1.0
  Status             Initial Documentation
