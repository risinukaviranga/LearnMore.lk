# 05 -- Statement and Branch Coverage Analysis

**Project:** LearnMore.lk\
**Document ID:** WB-05\
**Module:** Live Class Management\
**Source file:** `learnmore-lk/src/actions/classes.ts`\
**Selected function:** `checkIn()`\
**Version:** 1.0\
**Status:** Planning document -- coverage percentages must be completed
using actual test execution evidence

------------------------------------------------------------------------

## 1. Introduction

Code coverage is a white box testing measurement that indicates which
parts of a program have been executed by a set of tests. It helps the
tester identify code that has not been exercised and areas where
additional tests may be required.

This document defines the statement coverage and branch coverage
analysis for the `checkIn()` function in the LearnMore.lk Live Class
Management module.

The analysis is based on the function and Control Flow Graph documented
in:

-   `02_Selected_Function_Analysis.md`
-   `03_Control_Flow_Graph.md`
-   `04_Cyclomatic_Complexity.md`

**Important:** This document defines the coverage scope and measurement
method. It does not claim that tests have already been executed. Actual
coverage percentages must be entered only after running the tests
against the identified source-code version and retaining the coverage
report as evidence.

## 2. Function Under Analysis

  ---------------------------------------------------------------------------
  Item                                Details
  ----------------------------------- ---------------------------------------
  Project                             LearnMore.lk

  Module                              Live Class Management

  Source file                         `learnmore-lk/src/actions/classes.ts`

  Function                            `checkIn(fd: FormData)`

  Language                            TypeScript

  Main purpose                        Validate enrolment and attendance time,
                                      then record class attendance

  Explicit `if` decisions             2

  Principal execution paths           3

  Cyclomatic Complexity               3

  Coverage scope                      The `checkIn()` function only
  ---------------------------------------------------------------------------

The function performs authentication, reads the submitted class ID,
retrieves the class and enrolment records, validates the check-in time
window, updates attendance, and redirects the user.

## 3. Statement Coverage

### 3.1 Definition

Statement coverage measures the percentage of executable statements in
the selected code that are executed at least once by the test suite.

It helps identify statements that have not been executed during testing.

### 3.2 Formula

\[ `\text{Statement Coverage (\%)}`{=tex} =
`\frac{\text{Number of executable statements executed}}`{=tex}
{`\text{Total executable statements}`{=tex}} `\times 100`{=tex} \]

Where:

-   Executed statements are executable statements reached during the
    tests.
-   Total executable statements are the statements included in the
    agreed measurement scope.

### 3.3 Statement Coverage Scope for `checkIn()`

The following operation groups should be covered by the tests.

  -----------------------------------------------------------------------
  ID                      Statement/operation     Expected to be
                                                  exercised by
  ----------------------- ----------------------- -----------------------
  S01                     Authenticate user using A test that proceeds
                          `requireUser()`         beyond authentication

  S02                     Read and convert the    A test that proceeds
                          class ID                beyond input extraction

  S03                     Retrieve the class      A test that reaches the
                          session                 class lookup

  S04                     Retrieve the user's     A test that reaches the
                          enrolment               enrolment lookup

  S05                     Evaluate the            Tests for both outcomes
                          class/enrolment         
                          validation decision     

  S06                     Execute the forbidden   A test where the class
                          redirect                or enrolment is missing

  S07                     Capture the current     A test where class and
                          time                    enrolment both exist

  S08                     Calculate the opening   A test where class and
                          time                    enrolment both exist

  S09                     Calculate the closing   A test where class and
                          time                    enrolment both exist

  S10                     Evaluate the            Tests for both outcomes
                          time-window decision    

  S11                     Execute the closed      A test outside the
                          redirect                allowed time window

  S12                     Update the enrolment    A valid check-in test
                          attendance fields       

  S13                     Execute the success     A valid check-in test
                          redirect                after a successful
                                                  update
  -----------------------------------------------------------------------

**Counting note:** The table is an operation-level checklist, not a
verified executable-statement denominator. Some rows group multiple
source statements, and exact statement counts depend on the source
formatting, instrumentation, and coverage tool. Use the tool's measured
executable-statement total for the final calculation.

### 3.4 Statement Coverage Test Considerations

To exercise the main statements:

1.  Execute a scenario where the class does not exist or the enrolment
    does not exist, to reach the forbidden redirect.
2.  Execute a scenario where the class and enrolment exist but the
    current time is outside the permitted window, to reach the closed
    redirect.
3.  Execute a valid scenario where the class and enrolment exist and the
    current time is inside the permitted window, to reach the attendance
    update and success redirect.

These scenarios exercise the principal statements on the three paths.
They do not, by themselves, prove that every possible input, Boolean
condition, or exceptional behaviour has been tested.

## 4. Branch Coverage

### 4.1 Definition

Branch coverage, also known as decision coverage, measures whether each
possible outcome of every decision has been executed.

For a simple `if` statement, the two outcomes are:

-   True branch.
-   False branch.

Branch coverage helps verify that the program's decisions have been
tested in both directions.

### 4.2 Formula

\[ `\text{Branch Coverage (\%)}`{=tex} =
`\frac{\text{Number of decision outcomes executed}}`{=tex}
{`\text{Total decision outcomes}`{=tex}} `\times 100`{=tex} \]

For this function, there are two explicit `if` decisions. Each has a
true and false outcome.

Therefore:

\[ `\text{Total decision outcomes}`{=tex} = 2 `\times 2`{=tex} = 4 \]

### 4.3 Branch Identification

#### Decision D1 -- Class and Enrolment Validation

Source code:

``` typescript
if (!c || !enrollment) redirect(`/classes/${id}?err=forbidden`);
```

  ------------------------------------------------------------------------
  Branch ID         Decision outcome  Condition/result   Expected
                                                         behaviour
  ----------------- ----------------- ------------------ -----------------
  B1                True              Class missing OR   Redirect with
                                      enrolment missing  `err=forbidden`

  B2                False             Class exists AND   Continue to time
                                      enrolment exists   validation
  ------------------------------------------------------------------------

#### Decision D2 -- Check-in Time Validation

Source code:

``` typescript
if (now < opens || now > closes) redirect(`/classes/${id}?err=closed`);
```

  ------------------------------------------------------------------------
  Branch ID         Decision outcome  Condition/result   Expected
                                                         behaviour
  ----------------- ----------------- ------------------ -----------------
  B3                True              Current time is    Redirect with
                                      before opening OR  `err=closed`
                                      after closing      

  B4                False             Current time is    Continue to
                                      within the         attendance update
                                      inclusive          
                                      permitted window   
  ------------------------------------------------------------------------

### 4.4 Branch Coverage Checklist

  -----------------------------------------------------------------------
  Branch ID         Required outcome  Example scenario  Executed?
  ----------------- ----------------- ----------------- -----------------
  B1                D1 = True         Class missing or  To be recorded
                                      enrolment missing 

  B2                D1 = False        Class and         To be recorded
                                      enrolment both    
                                      exist             

  B3                D2 = True         Current time is   To be recorded
                                      outside the       
                                      check-in window   

  B4                D2 = False        Current time is   To be recorded
                                      within the        
                                      check-in window   
  -----------------------------------------------------------------------

A branch is marked as executed only when the test execution or coverage
report confirms that the relevant outcome was reached.

## 5. Test Scenarios for Statement and Branch Coverage

The following scenarios provide a starting point for the coverage test
suite. They are not substitutes for the detailed test cases and test
data maintained in the test-case document.

  --------------------------------------------------------------------------
  Scenario ID    Test scenario  D1 outcome     D2 outcome     Main expected
                                                              result
  -------------- -------------- -------------- -------------- --------------
  SC-01          Class does not True           Not reached    Forbidden
                 exist                                        redirect

  SC-02          Class exists   True           Not reached    Forbidden
                 but user is                                  redirect
                 not enrolled                                 

  SC-03          Class and      False          True           Closed
                 enrolment                                    redirect
                 exist;                                       
                 check-in is                                  
                 too early                                    

  SC-04          Class and      False          True           Closed
                 enrolment                                    redirect
                 exist;                                       
                 check-in is                                  
                 too late                                     

  SC-05          Class and      False          False          Attendance
                 enrolment                                    update and
                 exist;                                       success
                 check-in is                                  redirect
                 within the                                   
                 permitted                                    
                 window                                       
  --------------------------------------------------------------------------

These scenarios exercise the true and false outcomes of both explicit
decisions. The two separate scenarios for an early and late attempt also
help verify both sides of the time-window expression.

## 6. Condition Coverage -- Additional Consideration

Branch coverage and condition coverage are related, but they are not the
same.

Condition coverage checks whether each individual Boolean condition
within a decision has evaluated to both `true` and `false`.

The function contains four atomic Boolean conditions:

**Decision D1**

``` typescript
!c || !enrollment
```

-   C1: `!c` -- the class session is missing.
-   C2: `!enrollment` -- the user's enrolment is missing.

**Decision D2**

``` typescript
now < opens || now > closes
```

-   C3: `now < opens` -- the attempt is before the opening time.
-   C4: `now > closes` -- the attempt is after the closing time.

### 6.1 Condition Coverage Checklist

  -----------------------------------------------------------------------
  Condition ID      Boolean condition True example      False example
  ----------------- ----------------- ----------------- -----------------
  C1                `!c`              Class session is  Class session
                                      missing           exists

  C2                `!enrollment`     User enrolment is User enrolment
                                      missing           exists

  C3                `now < opens`     Attempt is before Attempt is at or
                                      opening time      after opening
                                                        time

  C4                `now > closes`    Attempt is after  Attempt is at or
                                      closing time      before closing
                                                        time
  -----------------------------------------------------------------------

**Short-circuit consideration:** TypeScript/JavaScript logical OR (`||`)
uses short-circuit evaluation. If the first operand is true, the second
operand is not evaluated. Therefore, test data must be selected
carefully to ensure each atomic condition is actually evaluated to both
Boolean values.

For example, to evaluate `!enrollment` as true, the class must exist so
that the first operand `!c` is false and evaluation proceeds to the
second operand.

Condition coverage should be reported separately from branch coverage if
the chosen coverage tool supports it.

## 7. Difference Between Statement, Branch, and Condition Coverage

  -----------------------------------------------------------------------
  Coverage type           What it measures        Main purpose
  ----------------------- ----------------------- -----------------------
  Statement coverage      Executable statements   Checks whether code
                          reached                 statements have run

  Branch coverage         True and false outcomes Checks whether decision
                          of decisions            outcomes have been
                                                  exercised

  Condition coverage      True and false values   Checks individual parts
                          of individual Boolean   of compound decisions
                          conditions              
  -----------------------------------------------------------------------

Achieving 100% statement coverage does not guarantee 100% branch
coverage. Achieving 100% branch coverage does not automatically
guarantee 100% condition coverage for every compound decision.

## 8. Coverage Calculation and Results

### 8.1 Statement Coverage Result

Complete this section after executing the tests and generating the
coverage report.

  Measurement                               Result
  ----------------------------- ------------------
  Total executable statements       To be measured
  Executed statements               To be measured
  Unexecuted statements             To be measured
  Statement coverage              To be calculated

Calculation:

\[ `\text{Statement Coverage (\%)}`{=tex} =
`\frac{\text{Executed statements}}`{=tex}
{`\text{Total executable statements}`{=tex}} `\times 100`{=tex} \]

**Actual result:** Pending test execution.

### 8.2 Branch Coverage Result

Complete this section after executing the tests.

  Measurement                                Result
  ------------------------------ ------------------
  Total decision outcomes                         4
  Executed decision outcomes         To be measured
  Unexecuted decision outcomes       To be measured
  Branch coverage                  To be calculated

Calculation:

\[ `\text{Branch Coverage (\%)}`{=tex} =
`\frac{\text{Executed decision outcomes}}{4}`{=tex} `\times 100`{=tex}
\]

**Actual result:** Pending test execution.

### 8.3 Coverage Summary

  -----------------------------------------------------------------------
  Coverage metric         Planned scope           Actual result
  ----------------------- ----------------------- -----------------------
  Statement coverage      All measurable          Pending
                          executable statements   
                          in `checkIn()`          

  Branch coverage         4 outcomes across 2     Pending
                          explicit decisions      

  Condition coverage      4 atomic Boolean        Pending/tool dependent
                          conditions              
  -----------------------------------------------------------------------

Do not enter 100% or any other actual percentage until the test suite
has been run and the results have been verified.

## 9. Coverage Evidence

Save the actual coverage output and relevant test execution evidence in
the project evidence directory.

Recommended folder structure:

``` text
docs/
└── 04-white-box-testing/
    └── evidence/
        └── white-box/
            └── coverage/
                ├── checkIn_coverage_summary.png
                ├── checkIn_statement_coverage.png
                ├── checkIn_branch_coverage.png
                └── checkIn_coverage_report.html
```

Recommended evidence descriptions:

  ----------------------------------------------------------------------------------
  Evidence ID             Evidence filename                  Description
  ----------------------- ---------------------------------- -----------------------
  WB-COV-001              `checkIn_coverage_summary.png`     Overall coverage
                                                             summary for the
                                                             selected function

  WB-COV-002              `checkIn_statement_coverage.png`   Statement coverage
                                                             evidence

  WB-COV-003              `checkIn_branch_coverage.png`      Branch coverage
                                                             evidence

  WB-COV-004              `checkIn_coverage_report.html`     Detailed coverage
                                                             report, if generated
  ----------------------------------------------------------------------------------

The actual filenames may be changed to match the coverage tool. Ensure
that the evidence identifies the tested source branch/commit and test
run.

## 10. Important Measurement Considerations

1.  **Measure only the agreed scope:** The reported percentage must
    clearly identify that it relates to `checkIn()` and not the entire
    application, unless a whole-project report is explicitly being
    presented.
2.  **Use the actual executable-statement count:** Do not treat the 13
    operation groups in Section 3 as a verified statement denominator.
3.  **Confirm instrumentation:** Ensure the coverage tool supports the
    project's TypeScript and framework configuration.
4.  **Exclude unrelated code carefully:** If setup code, generated code,
    or dependencies are excluded, document the exclusions.
5.  **Control time-dependent tests:** Use a controlled or mocked clock
    where possible to test opening and closing boundaries reliably.
6.  **Verify database effects:** A successful redirect alone is not
    sufficient evidence that the attendance fields were correctly
    updated.
7.  **Retain the source baseline:** Record the commit hash so that the
    coverage result can be associated with the exact code version
    tested.

## 11. Conclusion

Statement coverage and branch coverage provide two important
measurements for white box testing of the `checkIn()` function.

The function contains two explicit decisions, giving four decision
outcomes that must be exercised for 100% branch coverage of those
decisions. The function's executable statements must also be measured
using the selected coverage tool to calculate statement coverage.

Condition coverage is an additional consideration because both decisions
contain logical OR expressions. The individual Boolean conditions should
be tested separately where required.

The actual coverage percentages remain pending until the test cases are
executed and the coverage report is captured. The resulting evidence
will be used in the final white box testing summary.

## 12. References

1.  LearnMore.lk source file: `learnmore-lk/src/actions/classes.ts` --
    https://github.com/risinukaviranga/LearnMore.lk/blob/main/learnmore-lk/src/actions/classes.ts
2.  `02_Selected_Function_Analysis.md` -- Selected Function Analysis.
3.  `03_Control_Flow_Graph.md` -- Control Flow Graph.
4.  `04_Cyclomatic_Complexity.md` -- Cyclomatic Complexity Analysis.
5.  Project Software Test Plan and White Box Testing Introduction.

**Document status:** Planning document -- update the results tables and
attach actual execution evidence after running the coverage tests
against the confirmed source-code commit.
