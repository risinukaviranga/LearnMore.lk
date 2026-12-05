# 03 -- Control Flow Graph

**Project:** LearnMore.lk\
**Document ID:** WB-03\
**Module:** Live Class Management\
**Source file:** `learnmore-lk/src/actions/classes.ts`\
**Selected function:** `checkIn()`\
**Version:** 1.0\
**Status:** Draft -- based on the function listing documented in
`02_Selected_Function_Analysis.md`

------------------------------------------------------------------------

## 1. Introduction

A Control Flow Graph (CFG) is a graphical representation of the order in
which statements and decisions in a program may execute. It consists of
nodes representing statements or groups of statements and directed edges
representing the possible flow of execution between them.

This document presents the Control Flow Graph for the `checkIn()`
function in the LearnMore.lk Live Class Management module. The graph is
used to identify execution paths and decision outcomes for subsequent
white box test-case design and coverage analysis.

## 2. Function Under Analysis

  ---------------------------------------------------------------------------
  Item                                Details
  ----------------------------------- ---------------------------------------
  Module                              Live Class Management

  Source file                         `learnmore-lk/src/actions/classes.ts`

  Function                            `checkIn(fd: FormData)`

  Function type                       Asynchronous function

  Main responsibility                 Validate user enrolment and check-in
                                      time, then record attendance

  Decisions identified                2 explicit `if` decisions

  Database operations                 Class lookup, enrolment lookup,
                                      attendance update
  ---------------------------------------------------------------------------

The graph is based on the `checkIn()` source code reproduced in
`02_Selected_Function_Analysis.md`. Confirm that the source file has not
changed before using this graph for formal test execution.

## 3. Control Flow Graph

The following graph represents the normal control flow and the two
explicit decision points in `checkIn()`.

``` mermaid
flowchart TD
    A([Start]) --> B[Authenticate user: requireUser]
    B --> C[Read class ID from FormData]
    C --> D[Find class session]
    D --> E[Find user enrolment]
    E --> F{Class missing OR enrolment missing?}
    F -- Yes --> G[Redirect: err=forbidden]
    G --> Z([End])
    F -- No --> H[Get current time]
    H --> I[Calculate check-in opening time]
    I --> J[Calculate check-in closing time]
    J --> K{Before opening OR after closing?}
    K -- Yes --> L[Redirect: err=closed]
    L --> Z
    K -- No --> M[Update attendance fields]
    M --> N[Redirect: msg=checkedin]
    N --> Z
```

### 3.1 Graph Interpretation

-   The function begins by obtaining the authenticated user.
-   It reads the class ID and retrieves the class session and the user's
    enrolment.
-   The first decision checks whether either required record is missing.
-   If a record is missing, the function redirects with the `forbidden`
    error.
-   Otherwise, it calculates the permitted check-in window.
-   The second decision checks whether the current time is outside that
    window.
-   If the time is outside the window, the function redirects with the
    `closed` error.
-   Otherwise, the function updates the enrolment attendance fields and
    redirects with a success message.

## 4. CFG Node Identification

Each node represents a statement or a logical group of sequential
statements.

  ------------------------------------------------------------------------------------------------
  Node ID                 Node description        Source operation
  ----------------------- ----------------------- ------------------------------------------------
  N1                      Start                   Function entry

  N2                      Authenticate user       `await requireUser()`

  N3                      Read class ID           `String(fd.get("id") ?? "")`

  N4                      Retrieve class session  `prisma.classSession.findUnique(...)`

  N5                      Retrieve user enrolment `prisma.enrollment.findUnique(...)`

  N6                      Check class/enrolment   `if (!c || !enrollment)`
                          existence               

  N7                      Forbidden redirect      `redirect(...?err=forbidden)`

  N8                      Read current time       `Date.now()`

  N9                      Calculate opening time  `c.startsAt.getTime() - 15 * 60000`

  N10                     Calculate closing time  `c.startsAt.getTime() + c.durationMin * 60000`

  N11                     Check time window       `if (now < opens || now > closes)`

  N12                     Closed redirect         `redirect(...?err=closed)`

  N13                     Update attendance       `prisma.enrollment.update(...)`

  N14                     Success redirect        `redirect(...?msg=checkedin)`

  N15                     End                     Function termination/redirect outcome
  ------------------------------------------------------------------------------------------------

**Node grouping:** The graph groups the two database lookups and the
sequential time calculations into separate nodes for readability. The
node list identifies the individual operations within those groups.

## 5. CFG Edge Identification

An edge represents a possible transition from one node to another.

  Edge ID   From   To    Description
  --------- ------ ----- ----------------------------------------------------
  E1        N1     N2    Start authentication
  E2        N2     N3    Authentication completes
  E3        N3     N4    Read class ID and search for class
  E4        N4     N5    Search for user enrolment
  E5        N5     N6    Evaluate existence condition
  E6        N6     N7    Class missing or enrolment missing
  E7        N7     N15   Forbidden redirect ends this execution
  E8        N6     N8    Both class and enrolment exist
  E9        N8     N9    Capture current time
  E10       N9     N10   Calculate opening time
  E11       N10    N11   Calculate closing time and evaluate time condition
  E12       N11    N12   Current time is outside permitted window
  E13       N12    N15   Closed redirect ends this execution
  E14       N11    N13   Current time is within permitted window
  E15       N13    N14   Attendance update completes
  E16       N14    N15   Success redirect ends this execution

## 6. Decision Outcomes

The function has two explicit decision nodes.

### 6.1 Decision D1 -- Class and Enrolment Validation

``` typescript
if (!c || !enrollment)
```

  -----------------------------------------------------------------------
  Outcome           Condition         CFG edge          Next node
  ----------------- ----------------- ----------------- -----------------
  True              Class is missing  E6                N7 -- Forbidden
                    OR enrolment is                     redirect
                    missing                             

  False             Class exists AND  E8                N8 -- Time
                    enrolment exists                    calculation
  -----------------------------------------------------------------------

The false outcome requires both records to exist.

### 6.2 Decision D2 -- Check-in Time Validation

``` typescript
if (now < opens || now > closes)
```

  -----------------------------------------------------------------------
  Outcome           Condition         CFG edge          Next node
  ----------------- ----------------- ----------------- -----------------
  True              Current time is   E12               N12 -- Closed
                    before opening OR                   redirect
                    after closing                       

  False             Current time is   E14               N13 -- Attendance
                    at or between                       update
                    opening and                         
                    closing                             
  -----------------------------------------------------------------------

The valid interval is inclusive:

\[ opens `\leq `{=tex}now `\leq `{=tex}closes \]

## 7. Independent Execution Paths

The following are the principal execution paths through the graph.

  -----------------------------------------------------------------------
  Path ID           Node sequence     Scenario          Expected outcome
  ----------------- ----------------- ----------------- -----------------
  P1                N1 → N2 → N3 → N4 Class missing or  Forbidden
                    → N5 → N6 → N7 →  enrolment missing redirect
                    N15                                 

  P2                N1 → N2 → N3 → N4 Valid class and   Closed redirect
                    → N5 → N6 → N8 →  enrolment, but    
                    N9 → N10 → N11 →  check-in is       
                    N12 → N15         outside the       
                                      permitted time    
                                      window            

  P3                N1 → N2 → N3 → N4 Valid class and   Attendance
                    → N5 → N6 → N8 →  enrolment, and    updated and
                    N9 → N10 → N11 →  check-in is       success redirect
                    N13 → N14 → N15   within the        
                                      permitted time    
                                      window            
  -----------------------------------------------------------------------

These are the three principal paths created by the two sequential
decisions. Authentication failure and database exceptions are additional
exceptional behaviours that depend on the implementation of
`requireUser()` and the database operations; they are not represented as
explicit `if` branches in this function.

## 8. Cyclomatic Complexity

Cyclomatic Complexity is a software metric used to estimate the number
of linearly independent paths through a program's control flow.

For a connected control flow graph:

\[ V(G) = E - N + 2P \]

Where:

-   \(E\) = number of edges.
-   \(N\) = number of nodes.
-   \(P\) = number of connected components.

For this graph:

-   Edges ((E)) = 16
-   Nodes ((N)) = 15
-   Connected components ((P)) = 1

\[ V(G) = 16 - 15 + 2(1) \]

\[ `\boxed{V(G) = 3}`{=tex} \]

The result can also be checked using the decision-node method:

\[ V(G) = D + 1 \]

There are two explicit `if` decision nodes:

\[ V(G) = 2 + 1 = `\boxed{3}`{=tex} \]

**Interpretation:** The graph has a cyclomatic complexity of 3.
Therefore, three linearly independent paths are required as a basis set
for the explicit control flow represented in this graph.

This does not mean that three test cases are sufficient to test every
input, boundary value, Boolean condition, database failure, or
exceptional behaviour. Additional test cases are needed for those
purposes.

## 9. Relationship to White Box Coverage

The CFG supports the following testing activities:

  -----------------------------------------------------------------------
  Testing activity                    How the CFG helps
  ----------------------------------- -----------------------------------
  Statement coverage                  Identifies the statements that
                                      should be executed

  Branch coverage                     Identifies the true and false
                                      outcomes of both decisions

  Path testing                        Identifies the three principal
                                      independent paths

  Condition testing                   Helps identify the individual
                                      Boolean conditions inside each
                                      decision

  Boundary testing                    Helps identify the opening and
                                      closing time comparisons

  Test-case design                    Connects each execution path to a
                                      test scenario
  -----------------------------------------------------------------------

### 9.1 Minimum Branch-Outcome Consideration

To exercise both outcomes of each explicit decision:

-   D1 must be evaluated as true and false.
-   D2 must be evaluated as true and false.

A suitable test set must therefore include at least one execution that
reaches each outcome. The detailed test-case document will define the
actual inputs and expected results.

## 10. Assumptions and Limitations

1.  This CFG is based on the `checkIn()` implementation reproduced in
    `02_Selected_Function_Analysis.md`.
2.  Sequential operations are grouped into nodes where this improves
    graph readability.
3.  The two explicit `if` statements are treated as the decision nodes
    for the stated cyclomatic complexity calculation.
4.  Short-circuit evaluation of the `||` operator is not expanded into
    separate CFG nodes in this simplified graph.
5.  Authentication internals, Prisma internals, database exceptions, and
    framework redirect internals are outside the explicit control flow
    shown.
6.  The graph does not prove that the function is correct; it provides a
    basis for designing and measuring tests.
7.  If the source code changes, the graph, node/edge counts, paths, and
    complexity calculation must be reviewed again.

## 11. Conclusion

The Control Flow Graph for `checkIn()` represents the function's
sequential operations, two explicit decision points, and three principal
execution paths. The calculated cyclomatic complexity is **3**,
indicating three linearly independent paths in the simplified graph.

This analysis provides the foundation for preparing detailed white box
test cases and measuring statement and branch coverage for the selected
function.

## 12. References

1.  LearnMore.lk source file: `learnmore-lk/src/actions/classes.ts` --
    https://github.com/risinukaviranga/LearnMore.lk/blob/main/learnmore-lk/src/actions/classes.ts
2.  `02_Selected_Function_Analysis.md` -- Selected Function Analysis.
3.  Project Software Test Plan and White Box Testing Introduction.

**Document status:** Draft -- verify the source branch and commit hash
before final submission.
