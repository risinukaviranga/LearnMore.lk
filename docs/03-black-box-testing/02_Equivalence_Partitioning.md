# 02. Equivalence Partitioning

## 1. Introduction

Equivalence Partitioning (EP), also known as Equivalence Class
Partitioning, is a Black Box Testing technique used to reduce the number
of test cases while maintaining effective test coverage.

In this technique, the input data of a feature is divided into groups
called **equivalence classes**. Values within the same class are
expected to be handled by the application in a similar way. Therefore,
instead of testing every possible input, one or more representative
values are selected from each class.

For the LearnMore.lk application, Equivalence Partitioning can be used
to test input fields and user-facing functions such as registration,
login, search, and form submission, provided those features are
implemented.

The expected validation rules must be confirmed from the application's
requirements and actual behaviour before executing the test cases. The
examples in this document are proposed test scenarios, not claims about
existing application rules.

## 2. Objectives

The objectives of applying Equivalence Partitioning to LearnMore.lk are:

-   Divide input data into valid and invalid equivalence classes.
-   Select representative test data from each class.
-   Reduce unnecessary duplicate test cases.
-   Verify that valid inputs are accepted.
-   Verify that invalid inputs are rejected or handled appropriately.
-   Identify missing or incorrect input validation.
-   Record actual results and supporting evidence.

## 3. General Procedure

The following steps are used to design equivalence-partitioning test
cases:

1.  Select a feature or input field to test.
2.  Identify the input conditions and validation requirements.
3.  Divide possible inputs into valid and invalid equivalence classes.
4.  Select at least one representative value from each class.
5.  Write test cases with preconditions, input data, and expected
    results.
6.  Execute each test case against the application.
7.  Record the actual result and mark the test as Pass or Fail.
8.  Capture screenshots or other evidence for relevant results.

## 4. Example 1: Email Address Validation

**Feature:** Registration form email field (if implemented).

**Assumed requirement for this example:** The field must contain an
email address in an accepted email format and must not be empty. Confirm
the actual rules before execution.

### 4.1 Equivalence Classes

  -----------------------------------------------------------------------
  Class ID          Equivalence Class Description       Expected
                                                        Behaviour
  ----------------- ----------------- ----------------- -----------------
  EP-EMAIL-01       Valid             Email address     Accept the value
                                      with an accepted  
                                      format            

  EP-EMAIL-02       Invalid           Text without an   Reject or display
                                      `@` symbol        validation
                                                        feedback

  EP-EMAIL-03       Invalid           Address without a Reject or display
                                      domain portion    validation
                                                        feedback

  EP-EMAIL-04       Invalid           Empty value when  Reject or display
                                      the field is      required-field
                                      required          feedback

  EP-EMAIL-05       Invalid           Address           Reject or display
                                      containing an     validation
                                      invalid format    feedback
  -----------------------------------------------------------------------

### 4.2 Representative Test Data

  ---------------------------------------------------------------------------
  Test Case ID      Input                 Class             Expected Result
  ----------------- --------------------- ----------------- -----------------
  EP-EMAIL-TC01     learner@example.com   EP-EMAIL-01       Accepted if the
                                                            address meets the
                                                            application's
                                                            rules

  EP-EMAIL-TC02     learnerexample.com    EP-EMAIL-02       Rejected or
                                                            validation
                                                            message displayed

  EP-EMAIL-TC03     learner@              EP-EMAIL-03       Rejected or
                                                            validation
                                                            message displayed

  EP-EMAIL-TC04     Empty value           EP-EMAIL-04       Required-field
                                                            validation
                                                            displayed

  EP-EMAIL-TC05     learner@invalid       EP-EMAIL-05       Handled according
                                                            to the
                                                            application's
                                                            email validation
                                                            rules
  ---------------------------------------------------------------------------

**Note:** Email-format validation rules differ between applications. For
example, some systems may accept addresses with internal or non-public
domains. Confirm the actual specification before deciding whether a
particular value is invalid.

## 5. Example 2: Password Field Validation

**Feature:** Registration or login password field (if implemented).

**Assumed requirement for this example:** A registration password must
contain at least 8 characters. This minimum is illustrative and must be
replaced with the actual application requirement. A login field may have
different validation behaviour because existing passwords must remain
usable.

### 5.1 Equivalence Classes

  -----------------------------------------------------------------------
  Class ID          Equivalence Class Description       Expected
                                                        Behaviour
  ----------------- ----------------- ----------------- -----------------
  EP-PWD-01         Valid             Password meets    Accept the value
                                      the configured    
                                      requirements      

  EP-PWD-02         Invalid           Password shorter  Reject during
                                      than the minimum  registration
                                      length            

  EP-PWD-03         Invalid           Empty password    Display
                                      when required     required-field
                                                        feedback

  EP-PWD-04         Invalid           Password does not Display
                                      meet any          appropriate
                                      additional        validation
                                      configured rules  feedback
  -----------------------------------------------------------------------

### 5.2 Representative Test Data

  -----------------------------------------------------------------------
  Test Case ID      Input             Class             Expected Result
  ----------------- ----------------- ----------------- -----------------
  EP-PWD-TC01       `LearnMore123`    EP-PWD-01         Accepted if it
                                                        meets all
                                                        configured rules

  EP-PWD-TC02       `Abc123`          EP-PWD-02         Rejected if the
                                                        minimum is 8
                                                        characters

  EP-PWD-TC03       Empty value       EP-PWD-03         Required-field
                                                        validation
                                                        displayed

  EP-PWD-TC04       `abcdefgh`        EP-PWD-04         Result depends on
                                                        any additional
                                                        password rules
  -----------------------------------------------------------------------

Do not record real user passwords in test evidence. Use dedicated test
accounts and non-sensitive test credentials.

## 6. Example 3: Search Input Validation

**Feature:** Search field (if implemented).

**Assumed requirement for this example:** The search field accepts a
non-empty search term. The application should handle empty input and
terms that do not match any available result.

### 6.1 Equivalence Classes

  -----------------------------------------------------------------------
  Class ID          Equivalence Class Description       Expected
                                                        Behaviour
  ----------------- ----------------- ----------------- -----------------
  EP-SEARCH-01      Valid             Search term that  Display matching
                                      matches available results
                                      content           

  EP-SEARCH-02      Valid             Search term that  Display an
                                      does not match    appropriate
                                      available content no-results
                                                        message

  EP-SEARCH-03      Invalid or empty  Empty search      Request a search
                                      input             term or handle
                                                        according to
                                                        requirements

  EP-SEARCH-04      Invalid or empty  Input containing  Trim, reject, or
                                      only spaces       handle according
                                                        to requirements

  EP-SEARCH-05      Valid or invalid  Special           Handle safely and
                                      characters or     consistently
                                      punctuation       
  -----------------------------------------------------------------------

### 6.2 Representative Test Data

  -----------------------------------------------------------------------------
  Test Case ID      Input                   Class             Expected Result
  ----------------- ----------------------- ----------------- -----------------
  EP-SEARCH-TC01    `Mathematics`           EP-SEARCH-01      Relevant matching
                                                              results displayed

  EP-SEARCH-TC02    `NoMatchingCourseXYZ`   EP-SEARCH-02      No-results
                                                              message displayed

  EP-SEARCH-TC03    Empty value             EP-SEARCH-03      Empty-search
                                                              validation or
                                                              defined behaviour

  EP-SEARCH-TC04    Three spaces            EP-SEARCH-04      Handled as empty
                                                              input if
                                                              whitespace is
                                                              trimmed

  EP-SEARCH-TC05    `Maths & Science`       EP-SEARCH-05      Input handled
                                                              without an
                                                              application error
  -----------------------------------------------------------------------------

## 7. Test Case Execution Template

Use the following template when executing the test cases in the actual
LearnMore.lk application.

  Field             Details
  ----------------- --------------------------------------------
  Test Case ID      Unique test case identifier
  Feature           Feature being tested
  Preconditions     Conditions required before testing
  Test Input        Value entered into the application
  Steps             Actions performed by the tester
  Expected Result   Required or expected application behaviour
  Actual Result     Behaviour observed during execution
  Status            Pass / Fail / Blocked / Not Run
  Evidence          Screenshot or evidence filename
  Remarks           Defect reference or additional notes

## 8. Test Execution Record

Complete this table after running the tests. Do not mark a test as Pass
or Fail before it has actually been executed.

  -----------------------------------------------------------------------------------
  Test Case ID     Feature      Expected Result   Actual      Status      Evidence
                                                  Result                  
  ---------------- ------------ ----------------- ----------- ----------- -----------
  EP-EMAIL-TC01    Email        Valid email       To be       Not Run     Pending
                   validation   accepted          recorded                

  EP-EMAIL-TC02    Email        Invalid email     To be       Not Run     Pending
                   validation   rejected          recorded                

  EP-EMAIL-TC03    Email        Incomplete email  To be       Not Run     Pending
                   validation   rejected          recorded                

  EP-EMAIL-TC04    Email        Required-field    To be       Not Run     Pending
                   validation   feedback          recorded                
                                displayed                                 

  EP-EMAIL-TC05    Email        Format handled    To be       Not Run     Pending
                   validation   according to      recorded                
                                requirements                              

  EP-PWD-TC01      Password     Valid password    To be       Not Run     Pending
                   validation   accepted          recorded                

  EP-PWD-TC02      Password     Too-short         To be       Not Run     Pending
                   validation   password rejected recorded                

  EP-PWD-TC03      Password     Required-field    To be       Not Run     Pending
                   validation   feedback          recorded                
                                displayed                                 

  EP-PWD-TC04      Password     Additional        To be       Not Run     Pending
                   validation   password rules    recorded                
                                enforced                                  

  EP-SEARCH-TC01   Search       Matching results  To be       Not Run     Pending
                                displayed         recorded                

  EP-SEARCH-TC02   Search       No-results        To be       Not Run     Pending
                                message displayed recorded                

  EP-SEARCH-TC03   Search       Empty input       To be       Not Run     Pending
                                handled correctly recorded                

  EP-SEARCH-TC04   Search       Whitespace-only   To be       Not Run     Pending
                                input handled     recorded                
                                correctly                                 

  EP-SEARCH-TC05   Search       Special           To be       Not Run     Pending
                                characters        recorded                
                                handled safely                            
  -----------------------------------------------------------------------------------

**Status definitions:**

-   **Pass:** Actual behaviour matches the expected result.
-   **Fail:** Actual behaviour does not match the expected result.
-   **Blocked:** Execution could not be completed because of an
    environment, dependency, or access issue.
-   **Not Run:** The test has not yet been executed.

Remove or adapt test cases for features that are not implemented in
LearnMore.lk. Add cases for other implemented input fields and functions
where appropriate.

## 9. Evidence Collection

Save screenshots and supporting evidence in the following project
directory:

``` text
evidence/
└── black-box/
    └── equivalence-partitioning/
        ├── email-validation/
        ├── password-validation/
        ├── search-validation/
        └── test-execution/
```

Suggested screenshot filenames:

``` text
EP_EMAIL_TC01_Valid_Email.png
EP_EMAIL_TC02_Invalid_Email.png
EP_EMAIL_TC04_Empty_Email.png
EP_PWD_TC01_Valid_Password.png
EP_PWD_TC02_Short_Password.png
EP_SEARCH_TC01_Matching_Results.png
EP_SEARCH_TC02_No_Results.png
```

For each executed test, capture evidence that clearly shows the input
and the resulting application behaviour. Avoid including real personal
information, session tokens, or passwords in screenshots.

## 10. Defect Reporting

If a test case fails, create a defect record containing:

  Field                Description
  -------------------- -------------------------------------------
  Defect ID            Unique defect identifier, e.g. EP-BUG-001
  Related Test Case    Test case that identified the defect
  Defect Title         Short description of the problem
  Preconditions        Conditions before reproducing the defect
  Steps to Reproduce   Actions required to reproduce the issue
  Expected Result      Correct behaviour
  Actual Result        Observed incorrect behaviour
  Severity             Critical / High / Medium / Low
  Evidence             Screenshot or other supporting evidence
  Status               Open / In Progress / Fixed / Retested

A failed test does not automatically mean the application has a defect.
First confirm that the expected result is supported by the requirements
and that the test environment is working correctly.

## 11. Advantages of Equivalence Partitioning

-   Reduces the number of test cases required.
-   Avoids repeatedly testing inputs expected to behave similarly.
-   Helps identify valid and invalid input groups.
-   Makes test data selection more systematic.
-   Supports efficient functional testing.
-   Can be applied to many different input fields and features.

## 12. Limitations of Equivalence Partitioning

-   Incorrectly defined classes may leave important cases untested.
-   It may not identify defects that occur only at input boundaries.
-   It depends on clear requirements and validation rules.
-   One representative value may not expose every problem within a
    class.
-   It should be combined with other techniques, such as Boundary Value
    Analysis, for stronger coverage.

## 13. Conclusion

Equivalence Partitioning provides a systematic way to design Black Box
test cases for the LearnMore.lk application. By dividing input data into
valid and invalid equivalence classes, representative test values can be
selected without testing every possible input.

This document provides proposed equivalence classes and test cases for
email validation, password validation, and search input. These examples
must be checked against the actual features and validation requirements
of LearnMore.lk before execution.

The test execution record, screenshots, and defect reports should be
completed using the results observed during testing. The documented
findings can then be used to assess the application's input validation
and functional behaviour.

------------------------------------------------------------------------

## Document Information

  Item               Details
  ------------------ --------------------------
  Project Name       LearnMore.lk
  Document Name      Equivalence Partitioning
  Document Number    02
  Testing Category   Black Box Testing
  Version            1.0
  Status             Test Design Document
