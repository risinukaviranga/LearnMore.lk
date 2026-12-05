# 04. Decision Table Testing

## 1. Introduction

Decision Table Testing is a Black Box Testing technique used to test
system behaviour when an outcome depends on a combination of conditions.

A decision table presents conditions and the corresponding actions in a
structured table. Each column represents a rule: a particular
combination of condition values and the expected action for that
combination.

This technique is useful for features that involve multiple inputs or
business rules, such as user login, registration, access control, form
submission, and other conditional workflows.

In the LearnMore.lk project, Decision Table Testing can be applied to
implemented features whose outcomes depend on multiple conditions. The
examples in this document are proposed test designs. Confirm the
application's actual requirements and behaviour before executing them.

## 2. Objectives

The objectives of Decision Table Testing are:

-   Identify the conditions that affect a feature's behaviour.
-   Identify valid combinations of those conditions.
-   Define the expected action for each combination.
-   Ensure important combinations are covered by test cases.
-   Detect missing, conflicting, or incorrect business rules.
-   Document test inputs and expected outcomes clearly.
-   Record actual execution results and supporting evidence.

## 3. Structure of a Decision Table

A decision table normally contains four parts:

1.  **Conditions:** Inputs or circumstances that influence the system's
    decision.
2.  **Condition alternatives:** The possible values of each condition,
    often Yes/No or True/False.
3.  **Actions:** The outcomes the system can perform.
4.  **Rules:** Columns showing combinations of conditions and the action
    expected for each combination.

A simple example is shown below.

  Conditions / Rules   Rule 1     Rule 2
  -------------------- ---------- ----------
  Condition A          Yes        No
  Condition B          Yes        Yes
  Expected Action      Action 1   Action 2

Every rule should represent a meaningful combination based on the
feature's requirements. If a condition is irrelevant for a particular
rule, it may be represented as "Don't care" only when the requirements
support that interpretation.

## 4. Example 1: User Login

**Feature:** User login (if implemented).

### 4.1 Conditions

For this example, login depends on the following conditions:

-   The email or username is entered.
-   The password is entered.
-   The credentials match an active account.

The expected login outcome must follow the application's actual
authentication requirements. This example assumes that both fields are
required and that successful authentication requires matching
credentials for an active account.

### 4.2 Decision Table

  Conditions / Rules                     Rule 1   Rule 2   Rule 3   Rule 4   Rule 5
  -------------------------------------- -------- -------- -------- -------- --------
  Email entered?                         No       Yes      Yes      Yes      Yes
  Password entered?                      No       No       Yes      Yes      Yes
  Credentials match an active account?   N/A      N/A      Yes      No       No
  **Expected Actions**                                                       
  Display required-field validation      Yes      Yes      No       No       No
  Allow login                            No       No       Yes      No       No
  Display authentication error           No       No       No       Yes      Yes

**Note:** Rule 5 can be separated from Rule 4 if the application
distinguishes an unknown account from an incorrect password. Do not
expose sensitive account-existence information unless the system's
security requirements explicitly allow it.

### 4.3 Login Test Cases

  ------------------------------------------------------------------------------------
  Test Case ID    Email Input    Password Input Account/Credentials   Expected Result
  --------------- -------------- -------------- --------------------- ----------------
  DT-LOGIN-TC01   Empty          Empty          Not applicable        Required-field
                                                                      validation
                                                                      displayed

  DT-LOGIN-TC02   Entered        Empty          Not applicable        Password
                                                                      required
                                                                      validation
                                                                      displayed

  DT-LOGIN-TC03   Valid account  Correct        Match                 Login succeeds
                  email          password                             

  DT-LOGIN-TC04   Valid account  Incorrect      No match              Login rejected
                  email          password                             with appropriate
                                                                      error

  DT-LOGIN-TC05   Unknown email  Entered        No matching account   Login rejected
                                 password                             with appropriate
                                                                      error
  ------------------------------------------------------------------------------------

## 5. Example 2: User Registration

**Feature:** User registration (if implemented).

### 5.1 Conditions

This example assumes registration requires:

-   A name or other required profile information.
-   A valid email address.
-   A password that meets the configured password rules.
-   Acceptance of terms and conditions, if required by the application.

Confirm the actual registration fields and rules before using these test
cases.

### 5.2 Decision Table

  Conditions / Rules                       Rule 1   Rule 2   Rule 3   Rule 4   Rule 5
  ---------------------------------------- -------- -------- -------- -------- --------
  Required profile information provided?   No       Yes      Yes      Yes      Yes
  Email format valid?                      N/A      No       Yes      Yes      Yes
  Password meets requirements?             N/A      N/A      No       Yes      Yes
  Terms accepted, if required?             N/A      N/A      N/A      No       Yes
  **Expected Actions**                                                         
  Reject registration                      Yes      Yes      Yes      Yes      No
  Display relevant validation feedback     Yes      Yes      Yes      Yes      No
  Create account                           No       No       No       No       Yes

**Note:** "N/A" means that a later condition does not need to be
evaluated for that rule because an earlier condition already prevents
successful registration. Use this only where it reflects the
application's requirements.

### 5.3 Registration Test Cases

  ------------------------------------------------------------------------------
  Test Case ID  Profile       Email       Password    Terms (if   Expected
                Information                           required)   Result
  ------------- ------------- ----------- ----------- ----------- --------------
  DT-REG-TC01   Missing       N/A         N/A         N/A         Registration
                required data                                     rejected

  DT-REG-TC02   Complete      Invalid     N/A         N/A         Email
                              format                              validation
                                                                  displayed

  DT-REG-TC03   Complete      Valid       Does not    N/A         Password
                                          meet rules              validation
                                                                  displayed

  DT-REG-TC04   Complete      Valid       Meets rules Not         Registration
                                                      accepted    rejected if
                                                                  acceptance is
                                                                  required

  DT-REG-TC05   Complete      Valid       Meets rules Accepted or Registration
                                                      not         succeeds if
                                                      required    all other
                                                                  requirements
                                                                  are satisfied
  ------------------------------------------------------------------------------

## 6. Example 3: Form Submission

**Feature:** A form that requires multiple fields (if implemented).

### 6.1 Conditions

For this example, form submission depends on:

-   All required fields being completed.
-   The entered data passing the applicable validation rules.

### 6.2 Decision Table

  Conditions / Rules                     Rule 1   Rule 2   Rule 3   Rule 4
  -------------------------------------- -------- -------- -------- --------
  All required fields completed?         No       Yes      Yes      Yes
  All entered values valid?              N/A      No       Yes      Yes
  Submission permitted by other rules?   N/A      N/A      No       Yes
  **Expected Actions**                                              
  Display validation feedback            Yes      Yes      No       No
  Submit form successfully               No       No       No       Yes

This example can be adapted to a contact form, course form, profile
form, or another implemented form in LearnMore.lk. Replace the
conditions with the real rules for the selected feature.

### 6.3 Form Submission Test Cases

  --------------------------------------------------------------------------
  Test Case ID   Required       Input Validity Other          Expected
                 Fields                        Submission     Result
                                               Rules          
  -------------- -------------- -------------- -------------- --------------
  DT-FORM-TC01   Incomplete     N/A            N/A            Submission
                                                              rejected with
                                                              relevant
                                                              feedback

  DT-FORM-TC02   Complete       Invalid        N/A            Submission
                                                              rejected with
                                                              relevant
                                                              feedback

  DT-FORM-TC03   Complete       Valid          Not satisfied  Submission
                                                              prevented

  DT-FORM-TC04   Complete       Valid          Satisfied      Form submitted
                                                              successfully
  --------------------------------------------------------------------------

## 7. Decision Table Test Design Procedure

Follow these steps when preparing a decision table for a LearnMore.lk
feature:

1.  Select an implemented feature to test.
2.  Review its functional requirements and validation rules.
3.  Identify all conditions that can affect the outcome.
4.  List the possible values for each condition.
5.  Create rules for the meaningful combinations of conditions.
6.  Determine the expected action for every rule.
7.  Remove duplicate or impossible combinations where justified by the
    requirements.
8.  Convert each meaningful rule into one or more test cases.
9.  Prepare the required test data and preconditions.
10. Execute the test cases and record actual results.
11. Capture evidence and report confirmed defects.

## 8. Test Case Execution Template

Use this template to document the execution of each decision-table test
case.

  Field             Details
  ----------------- --------------------------------------
  Test Case ID      Unique identifier
  Feature           Feature being tested
  Related Rule      Decision table rule number
  Preconditions     Conditions required before execution
  Test Data         Input values used
  Test Steps        Actions performed
  Expected Result   Expected system behaviour
  Actual Result     Observed system behaviour
  Status            Pass / Fail / Blocked / Not Run
  Evidence          Screenshot or evidence filename
  Remarks           Additional notes or defect reference

## 9. Test Execution Record

The following table provides a record for the example test cases.
Complete actual results and statuses only after executing the tests
against the application.

  -----------------------------------------------------------------------------------
  Test Case ID    Feature        Expected Result  Actual      Status      Evidence
                                                  Result                  
  --------------- -------------- ---------------- ----------- ----------- -----------
  DT-LOGIN-TC01   Login          Required-field   To be       Not Run     Pending
                                 validation       recorded                

  DT-LOGIN-TC02   Login          Password         To be       Not Run     Pending
                                 required         recorded                
                                 validation                               

  DT-LOGIN-TC03   Login          Login succeeds   To be       Not Run     Pending
                                 for matching     recorded                
                                 credentials                              

  DT-LOGIN-TC04   Login          Login rejected   To be       Not Run     Pending
                                 for non-matching recorded                
                                 credentials                              

  DT-LOGIN-TC05   Login          Login rejected   To be       Not Run     Pending
                                 for unknown      recorded                
                                 account                                  

  DT-REG-TC01     Registration   Missing required To be       Not Run     Pending
                                 data rejected    recorded                

  DT-REG-TC02     Registration   Invalid email    To be       Not Run     Pending
                                 rejected         recorded                

  DT-REG-TC03     Registration   Password         To be       Not Run     Pending
                                 validation       recorded                
                                 displayed                                

  DT-REG-TC04     Registration   Registration     To be       Not Run     Pending
                                 rejected if      recorded                
                                 required terms                           
                                 not accepted                             

  DT-REG-TC05     Registration   Account created  To be       Not Run     Pending
                                 when all         recorded                
                                 requirements are                         
                                 satisfied                                

  DT-FORM-TC01    Form           Incomplete form  To be       Not Run     Pending
                  submission     rejected         recorded                

  DT-FORM-TC02    Form           Invalid values   To be       Not Run     Pending
                  submission     rejected         recorded                

  DT-FORM-TC03    Form           Submission       To be       Not Run     Pending
                  submission     prevented when   recorded                
                                 other rules fail                         

  DT-FORM-TC04    Form           Valid form       To be       Not Run     Pending
                  submission     submitted        recorded                
  -----------------------------------------------------------------------------------

**Status definitions:**

-   **Pass:** Actual behaviour matches the expected result.
-   **Fail:** Actual behaviour differs from the expected result.
-   **Blocked:** The test could not be completed because of an
    environment, access, or dependency issue.
-   **Not Run:** The test has not yet been executed.

Remove or adapt cases for features that are not implemented. Confirm
each expected outcome against the application's actual requirements
before execution.

## 10. Evidence Collection

Store screenshots and supporting evidence in the following project
directory:

``` text
evidence/
└── black-box/
    └── decision-tables/
        ├── login/
        ├── registration/
        ├── form-submission/
        └── test-execution/
```

Suggested screenshot filenames:

``` text
DT_LOGIN_TC01_Empty_Credentials.png
DT_LOGIN_TC03_Valid_Credentials.png
DT_LOGIN_TC04_Invalid_Credentials.png
DT_REG_TC02_Invalid_Email.png
DT_REG_TC05_Valid_Registration.png
DT_FORM_TC01_Incomplete_Form.png
DT_FORM_TC04_Valid_Form_Submission.png
```

Capture evidence that demonstrates the test input and the resulting
application behaviour. Use dedicated test accounts and avoid recording
personal information, passwords, session tokens, or other sensitive
data.

## 11. Defect Reporting

If an executed test case reveals unexpected behaviour, document the
issue using the following format:

  Field                Description
  -------------------- -----------------------------------------
  Defect ID            Unique identifier, e.g. DT-BUG-001
  Related Test Case    Test case that identified the defect
  Related Rule         Decision table rule number
  Defect Title         Short description
  Preconditions        Conditions before testing
  Steps to Reproduce   Steps to reproduce the issue
  Test Data            Input combination used
  Expected Result      Behaviour required by the specification
  Actual Result        Behaviour observed
  Severity             Critical / High / Medium / Low
  Evidence             Screenshot or supporting file
  Status               Open / In Progress / Fixed / Retested

Confirm the requirement, test data, and environment before reporting a
failure as a defect.

## 12. Advantages of Decision Table Testing

-   Provides structured coverage of combinations of conditions.
-   Helps identify missing or inconsistent business rules.
-   Makes complex decision logic easier to understand.
-   Connects test cases directly to expected actions.
-   Helps reduce ambiguity in functional requirements.
-   Is useful for authentication, validation, and workflow testing.

## 13. Limitations of Decision Table Testing

-   The number of combinations can grow quickly as conditions are added.
-   Preparing a complete table requires a clear understanding of
    business rules.
-   Incorrect or missing conditions can lead to incomplete coverage.
-   It may not be suitable for every type of application behaviour.
-   It does not replace boundary, equivalence-partitioning, usability,
    or other testing techniques.

## 14. Conclusion

Decision Table Testing provides a structured approach to validating
features whose outcomes depend on multiple conditions.

For the LearnMore.lk project, the technique can be used to test
implemented features such as login, registration, and form submission.
The example decision tables in this document show how condition
combinations can be mapped to expected system actions and converted into
test cases.

Before execution, adapt the examples to the application's actual
functionality and requirements. Record the observed results, evidence,
and confirmed defects to support the overall Black Box Testing
evaluation.

------------------------------------------------------------------------

## Document Information

  Item               Details
  ------------------ ------------------------
  Project Name       LearnMore.lk
  Document Name      Decision Table Testing
  Document Number    04
  Testing Category   Black Box Testing
  Version            1.0
  Status             Test Design Document
