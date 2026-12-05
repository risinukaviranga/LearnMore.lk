# 03. Boundary Value Analysis

## 1. Introduction

Boundary Value Analysis (BVA) is a Black Box Testing technique that
focuses on testing values at the edges of permitted input ranges.
Defects often occur at minimum and maximum limits, or immediately
outside those limits.

Instead of selecting only typical values, testers examine boundary
values to check whether the application handles limits correctly.

In the LearnMore.lk project, Boundary Value Analysis can be applied to
input fields and features that have defined limits, such as password
length, text-field length, numeric ranges, and search input length, if
those rules are implemented.

**Important:** The numeric limits used in this document are examples for
test design. They are not confirmed LearnMore.lk requirements. Before
execution, inspect the application and its requirements, then replace
the example limits with the actual configured rules.

## 2. Objectives

The objectives of Boundary Value Analysis are:

-   Verify that minimum permitted values are accepted.
-   Verify that maximum permitted values are accepted.
-   Check values immediately below and above the permitted range.
-   Identify off-by-one validation errors.
-   Verify that empty and missing values are handled correctly where
    relevant.
-   Improve test coverage around input limits.
-   Record actual results and evidence for each executed test.

## 3. Boundary Value Analysis Approach

For an input with a minimum value of `MIN` and a maximum value of `MAX`,
the common boundary test values are:

  -----------------------------------------------------------------------
  Test Position           Value                   Purpose
  ----------------------- ----------------------- -----------------------
  Below minimum           MIN - 1                 Check rejection below
                                                  the lower limit

  Minimum boundary        MIN                     Check acceptance at the
                                                  lower limit

  Just above minimum      MIN + 1                 Check behaviour just
                                                  inside the lower limit

  Just below maximum      MAX - 1                 Check behaviour just
                                                  inside the upper limit

  Maximum boundary        MAX                     Check acceptance at the
                                                  upper limit

  Above maximum           MAX + 1                 Check rejection above
                                                  the upper limit
  -----------------------------------------------------------------------

This is a six-value approach for a range with inclusive minimum and
maximum limits. Additional values, such as a typical middle value, may
also be useful.

For fields with only one limit, such as a minimum length, test values
immediately below, at, and above that limit. For fields with no
documented limit, do not invent a boundary; first establish the
applicable requirement.

## 4. Example 1: Password Length

**Feature:** Registration password field, if implemented.

**Assumed example requirement:** Password length must be between 8 and
20 characters, inclusive.

These limits are illustrative and must be replaced if LearnMore.lk uses
different rules. Login password fields should be tested according to
their own requirements; do not assume registration rules apply to login.

### 4.1 Boundary Values

  ------------------------------------------------------------------------
  Test Case ID              Input Length Boundary         Expected Result
                                         Position         
  ---------------- --------------------- ---------------- ----------------
  BVA-PWD-TC01              7 characters Below minimum    Rejected

  BVA-PWD-TC02              8 characters Minimum boundary Accepted if
                                                          other rules are
                                                          satisfied

  BVA-PWD-TC03              9 characters Just above       Accepted if
                                         minimum          other rules are
                                                          satisfied

  BVA-PWD-TC04             19 characters Just below       Accepted if
                                         maximum          other rules are
                                                          satisfied

  BVA-PWD-TC05             20 characters Maximum boundary Accepted if
                                                          other rules are
                                                          satisfied

  BVA-PWD-TC06             21 characters Above maximum    Rejected
  ------------------------------------------------------------------------

### 4.2 Execution Notes

-   Use test-only credentials.
-   Do not include real passwords in screenshots or reports.
-   Confirm whether the application counts characters, bytes, or another
    unit.
-   Check whether additional password rules apply, such as uppercase
    letters, numbers, or symbols.
-   Record the actual response shown by the application.

## 5. Example 2: Text Field Length

**Feature:** A name, title, or other text field, if implemented.

**Assumed example requirement:** The field accepts between 2 and 50
characters, inclusive.

The actual minimum and maximum lengths must be confirmed from the
application requirements or validation rules.

### 5.1 Boundary Values

  ------------------------------------------------------------------------
  Test Case ID              Input Length Boundary         Expected Result
                                         Position         
  ---------------- --------------------- ---------------- ----------------
  BVA-TEXT-TC01              1 character Below minimum    Rejected if
                                                          minimum is 2

  BVA-TEXT-TC02             2 characters Minimum boundary Accepted if
                                                          content meets
                                                          other rules

  BVA-TEXT-TC03             3 characters Just above       Accepted if
                                         minimum          content meets
                                                          other rules

  BVA-TEXT-TC04            49 characters Just below       Accepted if
                                         maximum          content meets
                                                          other rules

  BVA-TEXT-TC05            50 characters Maximum boundary Accepted if
                                                          content meets
                                                          other rules

  BVA-TEXT-TC06            51 characters Above maximum    Rejected or
                                                          safely limited
                                                          according to
                                                          requirements
  ------------------------------------------------------------------------

### 5.2 Execution Notes

Check whether the field:

-   Displays a validation message when the input is too short.
-   Prevents or rejects input beyond the maximum length.
-   Handles spaces and leading or trailing whitespace correctly.
-   Handles supported letters and punctuation correctly.
-   Saves or displays the complete accepted value.

## 6. Example 3: Numeric Input Range

**Feature:** Any numeric field with a documented minimum and maximum, if
implemented.

**Assumed example requirement:** A numeric field accepts whole numbers
from 1 to 100, inclusive.

Use this example only if a relevant LearnMore.lk field has such a range.
Otherwise, replace it with the actual numeric field and its specified
limits.

### 6.1 Boundary Values

  Test Case ID     Input Boundary Position    Expected Result
  -------------- ------- -------------------- -----------------
  BVA-NUM-TC01         0 Below minimum        Rejected
  BVA-NUM-TC02         1 Minimum boundary     Accepted
  BVA-NUM-TC03         2 Just above minimum   Accepted
  BVA-NUM-TC04        99 Just below maximum   Accepted
  BVA-NUM-TC05       100 Maximum boundary     Accepted
  BVA-NUM-TC06       101 Above maximum        Rejected

### 6.2 Additional Input Checks

If relevant to the field requirements, also test:

-   Empty input.
-   Negative numbers.
-   Decimal values.
-   Alphabetic characters.
-   Very large values.
-   Leading zeros.
-   Values pasted into the field.

These are additional input-validation checks; they are not substitutes
for testing the numeric boundaries.

## 7. Example 4: Search Input Length

**Feature:** Search field, if implemented.

**Assumed example requirement:** A search term must contain between 1
and 100 characters after the application's defined whitespace handling.

Confirm whether the application has a maximum search length. If no
maximum is specified, do not treat 100 as an actual requirement.

### 7.1 Boundary Values

  -------------------------------------------------------------------------
  Test Case ID               Input Length Boundary         Expected Result
                                          Position         
  ----------------- --------------------- ---------------- ----------------
  BVA-SEARCH-TC01            0 characters Empty input      Handle according
                                                           to empty-search
                                                           requirements

  BVA-SEARCH-TC02             1 character Minimum boundary Process if
                                                           one-character
                                                           terms are
                                                           permitted

  BVA-SEARCH-TC03            2 characters Just above       Process
                                          minimum          according to
                                                           search rules

  BVA-SEARCH-TC04           99 characters Just below       Process if valid
                                          maximum          

  BVA-SEARCH-TC05          100 characters Maximum boundary Process if valid

  BVA-SEARCH-TC06          101 characters Above maximum    Reject,
                                                           validate, or
                                                           safely limit
                                                           according to
                                                           requirements
  -------------------------------------------------------------------------

### 7.2 Execution Notes

Observe whether the search field:

-   Accepts the minimum permitted term.
-   Handles the maximum permitted term.
-   Provides appropriate feedback for empty input.
-   Handles whitespace-only input.
-   Avoids application errors for long input.
-   Displays results or a no-results message appropriately.

## 8. Test Case Execution Procedure

Use the following procedure for each boundary test:

1.  Open the relevant LearnMore.lk page or feature.
2.  Confirm that the application is available and the required
    preconditions are met.
3.  Select the input field to be tested.
4.  Enter the exact boundary value specified in the test case.
5.  Submit the form or trigger the relevant action.
6.  Observe the application's response.
7.  Compare the actual result with the expected result.
8.  Record Pass, Fail, Blocked, or Not Run.
9.  Capture a screenshot or other suitable evidence.
10. Report any confirmed defect with steps to reproduce it.

## 9. Test Execution Record

Complete the actual-result and status columns only after executing the
tests. The following cases use the illustrative limits described above.

  -----------------------------------------------------------------------------------
  Test Case ID      Feature     Test Value   Expected Result  Actual      Status
                                                              Result      
  ----------------- ----------- ------------ ---------------- ----------- -----------
  BVA-PWD-TC01      Password    7 characters Rejected         To be       Not Run
                    length                                    recorded    

  BVA-PWD-TC02      Password    8 characters Accepted if      To be       Not Run
                    length                   other rules pass recorded    

  BVA-PWD-TC03      Password    9 characters Accepted if      To be       Not Run
                    length                   other rules pass recorded    

  BVA-PWD-TC04      Password    19           Accepted if      To be       Not Run
                    length      characters   other rules pass recorded    

  BVA-PWD-TC05      Password    20           Accepted if      To be       Not Run
                    length      characters   other rules pass recorded    

  BVA-PWD-TC06      Password    21           Rejected         To be       Not Run
                    length      characters                    recorded    

  BVA-TEXT-TC01     Text length 1 character  Rejected if      To be       Not Run
                                             minimum is 2     recorded    

  BVA-TEXT-TC02     Text length 2 characters Accepted if      To be       Not Run
                                             other rules pass recorded    

  BVA-TEXT-TC03     Text length 3 characters Accepted if      To be       Not Run
                                             other rules pass recorded    

  BVA-TEXT-TC04     Text length 49           Accepted if      To be       Not Run
                                characters   other rules pass recorded    

  BVA-TEXT-TC05     Text length 50           Accepted if      To be       Not Run
                                characters   other rules pass recorded    

  BVA-TEXT-TC06     Text length 51           Rejected or      To be       Not Run
                                characters   safely limited   recorded    

  BVA-NUM-TC01      Numeric     0            Rejected         To be       Not Run
                    range                                     recorded    

  BVA-NUM-TC02      Numeric     1            Accepted         To be       Not Run
                    range                                     recorded    

  BVA-NUM-TC03      Numeric     2            Accepted         To be       Not Run
                    range                                     recorded    

  BVA-NUM-TC04      Numeric     99           Accepted         To be       Not Run
                    range                                     recorded    

  BVA-NUM-TC05      Numeric     100          Accepted         To be       Not Run
                    range                                     recorded    

  BVA-NUM-TC06      Numeric     101          Rejected         To be       Not Run
                    range                                     recorded    

  BVA-SEARCH-TC01   Search      0 characters Handle according To be       Not Run
                    length                   to requirements  recorded    

  BVA-SEARCH-TC02   Search      1 character  Process if       To be       Not Run
                    length                   permitted        recorded    

  BVA-SEARCH-TC03   Search      2 characters Process          To be       Not Run
                    length                   according to     recorded    
                                             requirements                 

  BVA-SEARCH-TC04   Search      99           Process if valid To be       Not Run
                    length      characters                    recorded    

  BVA-SEARCH-TC05   Search      100          Process if valid To be       Not Run
                    length      characters                    recorded    

  BVA-SEARCH-TC06   Search      101          Handle according To be       Not Run
                    length      characters   to               recorded    
                                             maximum-length               
                                             rule                         
  -----------------------------------------------------------------------------------

**Status definitions:**

-   **Pass:** The actual behaviour matches the expected result.
-   **Fail:** The actual behaviour does not match the expected result.
-   **Blocked:** Testing could not be completed because of an
    environment, access, or dependency issue.
-   **Not Run:** The test has not yet been executed.

Remove or adapt cases for features that do not exist in LearnMore.lk.
Replace all illustrative limits with confirmed requirements before
treating the cases as final acceptance tests.

## 10. Evidence Collection

Save screenshots and supporting evidence in the following project
directory:

``` text
evidence/
└── black-box/
    └── boundary-value-analysis/
        ├── password-boundaries/
        ├── text-field-boundaries/
        ├── numeric-field-boundaries/
        └── search-boundaries/
```

Suggested screenshot filenames:

``` text
BVA_PWD_TC01_Below_Minimum.png
BVA_PWD_TC02_At_Minimum.png
BVA_PWD_TC06_Above_Maximum.png
BVA_TEXT_TC05_At_Maximum.png
BVA_NUM_TC01_Below_Minimum.png
BVA_NUM_TC05_At_Maximum.png
BVA_SEARCH_TC01_Empty_Input.png
BVA_SEARCH_TC06_Above_Maximum.png
```

For each test, capture enough evidence to show the input and the
application's response. Avoid recording personal information, session
tokens, or passwords.

## 11. Defect Reporting

When a test reveals unexpected behaviour, record it using the following
template:

  Field                Description
  -------------------- -----------------------------------------
  Defect ID            Unique identifier, e.g. BVA-BUG-001
  Related Test Case    Test case that identified the issue
  Defect Title         Short description of the problem
  Preconditions        Conditions required before testing
  Steps to Reproduce   Exact steps to reproduce the issue
  Input Value          Boundary value used
  Expected Result      Behaviour required by the specification
  Actual Result        Behaviour observed
  Severity             Critical / High / Medium / Low
  Evidence             Screenshot or supporting file
  Status               Open / In Progress / Fixed / Retested

Confirm the expected requirement and repeat the test where appropriate
before reporting a defect.

## 12. Advantages of Boundary Value Analysis

-   Focuses on input values where defects commonly occur.
-   Helps identify off-by-one errors.
-   Provides systematic coverage of minimum and maximum limits.
-   Complements Equivalence Partitioning.
-   Can reduce testing effort compared with testing every possible
    value.
-   Applies to text, numeric, date, and other bounded inputs.

## 13. Limitations of Boundary Value Analysis

-   It depends on clearly defined input limits.
-   It may miss defects that occur away from the boundaries.
-   It does not cover every possible combination of multiple input
    fields.
-   It may be less useful when input limits are not specified.
-   It should be combined with other test design techniques for broader
    coverage.

## 14. Conclusion

Boundary Value Analysis is an effective Black Box Testing technique for
checking how the LearnMore.lk application handles values at and around
input limits.

This document provides example boundary test cases for password length,
text-field length, numeric ranges, and search input length. The example
limits must be verified and adjusted to match the actual application
requirements before execution.

After executing the applicable tests, record actual results, statuses,
screenshots, and any confirmed defects. These records will help assess
the reliability of input validation and contribute to the overall Black
Box Testing results.

------------------------------------------------------------------------

## Document Information

  Item               Details
  ------------------ -------------------------
  Project Name       LearnMore.lk
  Document Name      Boundary Value Analysis
  Document Number    03
  Testing Category   Black Box Testing
  Version            1.0
  Status             Test Design Document
