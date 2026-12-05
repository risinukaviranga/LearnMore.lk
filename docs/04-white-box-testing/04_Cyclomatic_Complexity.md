# 04 -- Cyclomatic Complexity Analysis

**Project:** LearnMore.lk\
**Document ID:** WB-04\
**Module:** Live Class Management\
**Source file:** `learnmore-lk/src/actions/classes.ts`\
**Selected function:** `checkIn()`\
**Version:** 1.0\
**Status:** Draft -- verify against the exact source-code commit used
for testing

------------------------------------------------------------------------

## 1. Introduction

Cyclomatic Complexity is a software metric used to measure the
structural complexity of a program's control flow. It calculates the
number of linearly independent paths through a function's Control Flow
Graph (CFG).

In white box testing, Cyclomatic Complexity helps the tester:

-   Understand the number of independent control-flow paths.
-   Identify functions that may require more detailed testing.
-   Design a basis set of test paths.
-   Assess the complexity of the selected function.
-   Support test planning and code-quality analysis.

This document calculates the Cyclomatic Complexity of the `checkIn()`
function selected from the LearnMore.lk Live Class Management module.

## 2. Function Under Analysis

  Item                           Details
  ------------------------------ ---------------------------------------
  Project                        LearnMore.lk
  Module                         Live Class Management
  Source file                    `learnmore-lk/src/actions/classes.ts`
  Selected function              `checkIn(fd: FormData)`
  Language                       TypeScript
  Function type                  Asynchronous server action
  Explicit decision statements   2
  Control Flow Graph document    `03_Control_Flow_Graph.md`

The function authenticates the user, reads a class ID, retrieves the
class and enrolment records, validates the attendance time window,
updates attendance, and redirects the user.

## 3. Decision Points Identified

Cyclomatic Complexity can be calculated by counting the decision points
in the function and adding one.

The `checkIn()` function contains two explicit `if` statements.

### 3.1 Decision 1 -- Class and Enrolment Validation

``` typescript
if (!c || !enrollment) redirect(`/classes/${id}?err=forbidden`);
```

This decision checks whether the class session or the user's enrolment
is missing.

Possible outcomes:

-   **True:** At least one of the records is missing. The function
    redirects with `err=forbidden`.
-   **False:** Both records exist. The function continues to the
    time-window validation.

### 3.2 Decision 2 -- Check-in Time Validation

``` typescript
if (now < opens || now > closes) redirect(`/classes/${id}?err=closed`);
```

This decision checks whether the current time is outside the permitted
check-in window.

Possible outcomes:

-   **True:** The current time is before the opening time or after the
    closing time. The function redirects with `err=closed`.
-   **False:** The current time is within the permitted window,
    including both boundaries. The function updates attendance.

## 4. Method 1 -- Decision Node Method

The decision node method uses the following formula:

\[ V(G) = D + 1 \]

Where:

-   (V(G)) = Cyclomatic Complexity.
-   \(D\) = Number of decision points in the function.

For `checkIn()`:

  Decision ID   Decision statement                     Number of decision nodes
  ------------- ------------------------------------ --------------------------
  D1            `if (!c || !enrollment)`                                      1
  D2            `if (now < opens || now > closes)`                            1
                **Total decision nodes (D)**                              **2**

Substitute the value into the formula:

\[ V(G) = D + 1 \]

\[ V(G) = 2 + 1 \]

\[ `\boxed{V(G) = 3}`{=tex} \]

Therefore, the Cyclomatic Complexity of `checkIn()` is **3** using the
decision-node method.

## 5. Method 2 -- Control Flow Graph Method

Cyclomatic Complexity can also be calculated using the number of nodes
and edges in the Control Flow Graph.

The formula is:

\[ V(G) = E - N + 2P \]

Where:

-   \(E\) = Number of directed edges.
-   \(N\) = Number of nodes.
-   \(P\) = Number of connected components in the graph.

For the Control Flow Graph documented in `03_Control_Flow_Graph.md`:

  CFG measurement              Value
  -------------------------- -------
  Number of nodes (N)             15
  Number of edges (E)             16
  Connected components (P)         1

Substitute the values:

\[ V(G) = 16 - 15 + 2(1) \]

\[ V(G) = 16 - 15 + 2 \]

\[ V(G) = 1 + 2 \]

\[ `\boxed{V(G) = 3}`{=tex} \]

Therefore, the Cyclomatic Complexity is **3** using the Control Flow
Graph method.

## 6. Verification of Both Methods

Both calculation methods produce the same result.

  Calculation method     Formula                           Result
  ---------------------- ------------------------------- --------
  Decision node method   (D + 1 = 2 + 1)                        3
  CFG method             (E - N + 2P = 16 - 15 + 2(1))          3

**Final Cyclomatic Complexity:**

\[ `\boxed{V(G) = 3}`{=tex} \]

The matching results provide a consistency check between the decision
count and the CFG documented for this function.

## 7. Independent Basis Paths

A basis set is a set of linearly independent execution paths through the
CFG. The number of paths in a basis set equals the Cyclomatic
Complexity.

Since the calculated complexity is 3, three independent paths are
identified.

### Path 1 -- Forbidden Outcome

**Path sequence:**

``` text
Start
→ Authenticate user
→ Read class ID
→ Find class session
→ Find enrolment
→ Decision 1: TRUE
→ Forbidden redirect
→ End
```

**Test scenario:** The class session does not exist, or the
authenticated user does not have an enrolment for the class.

**Expected outcome:** Redirect to:

``` text
/classes/{id}?err=forbidden
```

### Path 2 -- Closed Check-in Outcome

**Path sequence:**

``` text
Start
→ Authenticate user
→ Read class ID
→ Find class session
→ Find enrolment
→ Decision 1: FALSE
→ Calculate opening time
→ Calculate closing time
→ Decision 2: TRUE
→ Closed redirect
→ End
```

**Test scenario:** The class and enrolment exist, but the current time
is before the permitted opening time or after the permitted closing
time.

**Expected outcome:** Redirect to:

``` text
/classes/{id}?err=closed
```

### Path 3 -- Successful Check-in Outcome

**Path sequence:**

``` text
Start
→ Authenticate user
→ Read class ID
→ Find class session
→ Find enrolment
→ Decision 1: FALSE
→ Calculate opening time
→ Calculate closing time
→ Decision 2: FALSE
→ Update attendance
→ Success redirect
→ End
```

**Test scenario:** The class and enrolment exist, and the current time
is within the permitted check-in window.

**Expected outcome:**

-   `attended` is set to `true`.
-   `attendedAt` is updated.
-   The user is redirected to `/classes/{id}?msg=checkedin`.

## 8. Relationship Between Complexity and Test Cases

Cyclomatic Complexity provides the number of independent paths needed
for a basis set. It does not specify the complete number of test cases
required for thorough testing.

For `checkIn()`, additional test cases are necessary to examine:

-   Class missing and enrolment missing scenarios separately.
-   The true and false outcomes of each decision.
-   The individual Boolean conditions inside the logical OR expressions.
-   The exact opening-time boundary.
-   The exact closing-time boundary.
-   Times immediately before and after each boundary.
-   Successful attendance database updates.
-   Repeated check-in behaviour.
-   Authentication failures and database exceptions.

For example, the second decision contains two Boolean conditions:

``` typescript
now < opens || now > closes
```

Testing both outcomes of the overall decision is not automatically the
same as demonstrating that each individual Boolean condition has
independently evaluated to both `true` and `false`. Condition coverage
should therefore be considered separately when designing detailed test
cases.

## 9. Interpretation of the Result

The calculated Cyclomatic Complexity is **3**.

This means:

1.  There are three linearly independent paths in the simplified Control
    Flow Graph.
2.  A basis set of three paths can be used as a starting point for
    path-oriented test design.
3.  Both explicit decisions need to be tested for their true and false
    outcomes.
4.  Further tests are required for condition coverage, boundary values,
    input variations, and exceptional behaviour.

A complexity value of 3 indicates that the explicit control flow in this
function is relatively simple. However, it does not prove that the
function is free from defects or that all possible behaviours have been
tested.

## 10. Assumptions and Limitations

1.  The calculation is based on the `checkIn()` implementation
    reproduced in `02_Selected_Function_Analysis.md`.
2.  The CFG contains 15 nodes, 16 directed edges, and one connected
    component, as documented in `03_Control_Flow_Graph.md`.
3.  The two explicit `if` statements are counted as two decision nodes.
4.  The operands within each logical OR expression are not counted as
    separate decision nodes for this standard decision-node calculation.
5.  The internal control flow of `requireUser()`, Prisma operations, and
    framework redirects is not included.
6.  Database errors and authentication failures are not represented as
    explicit branches in the simplified CFG.
7.  If the source code or CFG changes, the complexity calculation must
    be reviewed and updated.
8.  The result describes the selected function only; it is not the
    complexity measurement of the entire LearnMore.lk application.

## 11. Conclusion

The Cyclomatic Complexity of the `checkIn()` function in
`learnmore-lk/src/actions/classes.ts` was calculated using two methods:

-   Decision node method: (V(G) = D + 1 = 3).
-   Control Flow Graph method: (V(G) = E - N + 2P = 3).

Both methods produce the same result.

Therefore, the final Cyclomatic Complexity of the selected function is
**3**, with three independent basis paths. This result will be used as a
guide when preparing and reviewing the detailed white box test cases.

## 12. References

1.  LearnMore.lk source file: `learnmore-lk/src/actions/classes.ts` --
    https://github.com/risinukaviranga/LearnMore.lk/blob/main/learnmore-lk/src/actions/classes.ts
2.  `02_Selected_Function_Analysis.md` -- Selected Function Analysis.
3.  `03_Control_Flow_Graph.md` -- Control Flow Graph.
4.  Project Software Test Plan and White Box Testing Introduction.

**Document status:** Draft -- confirm the tested source branch and
commit hash before final submission.
