# 02 -- Selected Function Analysis

**Project:** LearnMore.lk\
**Document ID:** WB-02\
**Module:** Live Class Management\
**Source file:** `learnmore-lk/src/actions/classes.ts`\
**Selected function:** `checkIn()`\
**Version:** 1.0\
**Status:** Draft -- source baseline must be confirmed before formal
test execution

------------------------------------------------------------------------

## 1. Selected Module

**Selected module: Live Class Management**

The Live Class Management module contains server-side actions for
managing class sessions and learner participation. The inspected source
file includes actions for creating, updating, deleting, enrolling in,
unenrolling from, and checking in to a class session.

For this white box testing activity, the selected function is
`checkIn()`. It is responsible for recording a learner's attendance at a
class session, subject to authentication, enrolment, and attendance
time-window checks.

## 2. Source File

  ------------------------------------------------------------------------------------------------------------------------------------------
  Item                                Details
  ----------------------------------- ------------------------------------------------------------------------------------------------------
  Project                             LearnMore.lk

  Module                              Live Class Management

  Source file                         `learnmore-lk/src/actions/classes.ts`

  Function                            `checkIn()`

  Function type                       Asynchronous server action

  Language                            TypeScript

  Framework/API indicators            Next.js server action, Prisma ORM

  Database models used                `classSession`, `enrollment`

  Source reference                    [GitHub source
                                      file](https://github.com/risinukaviranga/LearnMore.lk/blob/main/learnmore-lk/src/actions/classes.ts)
  ------------------------------------------------------------------------------------------------------------------------------------------

**Source baseline note:** The source was inspected from the repository's
`main` branch on 02 December 2026. Before executing tests, record the
exact branch and commit hash used by the project team. If the working
branch contains different code, update this analysis to match that
version.

## 3. Original Source Code

The following is the `checkIn()` function as present in the inspected
source file:

``` typescript
export async function checkIn(fd: FormData) {
  const s = await requireUser();
  const id = String(fd.get("id") ?? "");
  const c = await prisma.classSession.findUnique({ where: { id } });
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_classId: { userId: s.userId, classId: id } },
  });
  if (!c || !enrollment) redirect(`/classes/${id}?err=forbidden`);
  const now = Date.now();
  const opens = c.startsAt.getTime() - 15 * 60000;
  const closes = c.startsAt.getTime() + c.durationMin * 60000;
  if (now < opens || now > closes) redirect(`/classes/${id}?err=closed`);

  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: { attended: true, attendedAt: new Date() },
  });
  redirect(`/classes/${id}?msg=checkedin`);
}
```

**Important:** This code is reproduced for analysis. It should not be
changed in this document. Any proposed improvements should be recorded
separately as findings or recommendations.

## 4. Function Purpose

The purpose of `checkIn()` is to allow an authenticated user who is
enrolled in a class session to mark their attendance during the
permitted check-in period.

The function performs the following high-level tasks:

1.  Confirms that the request is made by an authenticated user.
2.  Reads the class ID from the submitted form data.
3.  Retrieves the relevant class session.
4.  Checks whether the authenticated user has an enrolment for that
    class.
5.  Verifies that the current time is within the permitted attendance
    window.
6.  Updates the enrolment record to indicate attendance.
7.  Redirects the user with a success or error message.

The function does not directly return an attendance object. Its
observable outcomes are database changes or redirects.

## 5. Input Parameters

### 5.1 Function Parameter

``` typescript
checkIn(fd: FormData)
```

  --------------------------------------------------------------------------------------
  Parameter         Type                           Description       Required/Optional
  ----------------- ------------------------------ ----------------- -------------------
  `fd`              `FormData`                     Form data         Required
                                                   submitted to the  
                                                   server action     

  `fd.get("id")`    `FormDataEntryValue \| null`   Identifier of the Expected by the
                                                   class session     function; missing
                                                                     values are
                                                                     converted to an
                                                                     empty string
  --------------------------------------------------------------------------------------

### 5.2 Derived Values

  ------------------------------------------------------------------------------------------------
  Variable                Source                                           Purpose
  ----------------------- ------------------------------------------------ -----------------------
  `s`                     `await requireUser()`                            Authenticated user
                                                                           information, including
                                                                           `userId`

  `id`                    `String(fd.get("id") ?? "")`                     Class session
                                                                           identifier

  `c`                     Database lookup                                  Matching class session,
                                                                           or `null` if not found

  `enrollment`            Database lookup using `s.userId` and `id`        Matching enrolment, or
                                                                           `null` if not found

  `now`                   `Date.now()`                                     Current time in
                                                                           milliseconds

  `opens`                 `c.startsAt.getTime() - 15 * 60000`              Check-in opening time:
                                                                           15 minutes before class
                                                                           start

  `closes`                `c.startsAt.getTime() + c.durationMin * 60000`   Check-in closing time:
                                                                           scheduled class end
  ------------------------------------------------------------------------------------------------

### 5.3 Input and Dependency Considerations

-   `requireUser()` supplies the authenticated user's identity. Its
    internal behaviour is outside this function and should be analysed
    separately if it is selected for testing.
-   `FormData` may contain a missing or malformed `id`. The function
    converts a missing value to an empty string but does not validate
    the identifier format here.
-   The class and enrolment records are obtained from the database
    through Prisma.
-   The time calculations depend on the stored `startsAt` value and
    `durationMin` value.

## 6. Internal Operations

The function's internal operations are described below in execution
order.

  ---------------------------------------------------------------------------------------------------
                          Step Source statement/operation                       Explanation
  ---------------------------- ------------------------------------------------ ---------------------
                             1 `await requireUser()`                            Authenticates the
                                                                                user and obtains user
                                                                                details

                             2 `String(fd.get("id") ?? "")`                     Reads the class ID;
                                                                                converts `null` to an
                                                                                empty string

                             3 `prisma.classSession.findUnique(...)`            Searches for the
                                                                                requested class
                                                                                session

                             4 `prisma.enrollment.findUnique(...)`              Searches for an
                                                                                enrolment belonging
                                                                                to the authenticated
                                                                                user and requested
                                                                                class

                             5 `if (!c || !enrollment)`                         Rejects the request
                                                                                if the class or
                                                                                enrolment does not
                                                                                exist

                             6 `Date.now()`                                     Captures the current
                                                                                time

                             7 `c.startsAt.getTime() - 15 * 60000`              Calculates when
                                                                                check-in opens

                             8 `c.startsAt.getTime() + c.durationMin * 60000`   Calculates when
                                                                                check-in closes

                             9 `if (now < opens \|\| now > closes)`             Rejects check-in
                                                                                attempts outside the
                                                                                permitted time window

                            10 `prisma.enrollment.update(...)`                  Sets `attended` to
                                                                                `true` and records
                                                                                `attendedAt`

                            11 `redirect(...)`                                  Redirects to the
                                                                                class page with a
                                                                                success message
  ---------------------------------------------------------------------------------------------------

### 6.1 Attendance Time Calculation

The permitted check-in window is:

\[ `\text{Opening time}`{=tex} = `\text{Class start time}`{=tex} -
15`\text{ minutes}`{=tex} \]

\[ `\text{Closing time}`{=tex} = `\text{Class start time}`{=tex} +
`\text{Class duration}`{=tex} \]

The function permits check-in at the exact opening time and exact
closing time because it rejects only when:

-   `now < opens`, or
-   `now > closes`.

Therefore, the valid time interval is inclusive at both boundaries:

\[ `\text{opens}`{=tex} `\leq `{=tex}`\text{now}`{=tex}
`\leq `{=tex}`\text{closes}`{=tex} \]

## 7. Decision Conditions

The selected function contains two explicit decision statements.

### 7.1 Decision 1 -- Class and Enrolment Existence

Source code:

``` typescript
if (!c || !enrollment) redirect(`/classes/${id}?err=forbidden`);
```

This decision checks whether the class session was found and whether the
authenticated user has an enrolment for that class.

  ---------------------------------------------------------------------------
  Class found (`c`) Enrolment found   Condition             Expected outcome
                    (`enrollment`)    `!c || !enrollment`   
  ----------------- ----------------- --------------------- -----------------
  Yes               Yes               False                 Continue to
                                                            time-window
                                                            validation

  No                Yes               True                  Redirect with
                                                            `err=forbidden`

  Yes               No                True                  Redirect with
                                                            `err=forbidden`

  No                No                True                  Redirect with
                                                            `err=forbidden`
  ---------------------------------------------------------------------------

The `||` operator is logical OR. The rejection condition becomes true if
either required record is missing.

### 7.2 Decision 2 -- Check-in Time Window

Source code:

``` typescript
if (now < opens || now > closes) redirect(`/classes/${id}?err=closed`);
```

This decision rejects attempts made before the opening time or after the
closing time.

  Time condition           Decision                          Expected outcome
  ------------------------ --------------------------------- ----------------------------
  `now < opens`            True                              Redirect with `err=closed`
  `now == opens`           False, assuming `now <= closes`   Continue
  `opens < now < closes`   False                             Continue
  `now == closes`          False                             Continue
  `now > closes`           True                              Redirect with `err=closed`

**Boundary note:** The equality cases should be tested carefully.
Automated tests should control or mock the system clock so that the
exact boundary values can be tested reliably.

### 7.3 Decision Structure

``` text
Start
  |
Authenticate user
  |
Read class ID
  |
Find class session and enrolment
  |
  +-- Class missing OR enrolment missing?
  |       |
  |       +-- YES --> Redirect: forbidden
  |       |
  |       +-- NO
  |
Calculate opening and closing times
  |
  +-- Current time before opening OR after closing?
  |       |
  |       +-- YES --> Redirect: closed
  |       |
  |       +-- NO
  |
Update enrolment attendance
  |
Redirect: checkedin
  |
 End
```

## 8. Expected Outputs and Outcomes

The function has no ordinary returned value specified in its signature.
Instead, it produces one of the following outcomes.

  -------------------------------------------------------------------------------
  Scenario                Expected system         Observable outcome
                          behaviour               
  ----------------------- ----------------------- -------------------------------
  User is not             `requireUser()` handles Authentication failure or
  authenticated           the unauthenticated     redirect according to
                          request                 `requireUser()` implementation

  Class does not exist    Existence decision      Redirect to
                          rejects the request     `/classes/{id}?err=forbidden`

  User is not enrolled    Enrolment decision      Redirect to
                          rejects the request     `/classes/{id}?err=forbidden`

  Attempt is before       Time-window decision    Redirect to
  opening time            rejects the request     `/classes/{id}?err=closed`

  Attempt is after        Time-window decision    Redirect to
  closing time            rejects the request     `/classes/{id}?err=closed`

  Attempt is at opening   Request passes the time Attendance update is attempted
  boundary                check                   

  Attempt is during the   Request passes the time Attendance update is attempted
  permitted window        check                   

  Attempt is at closing   Request passes the time Attendance update is attempted
  boundary                check                   

  Valid check-in          Enrolment is updated    `attended = true`, `attendedAt`
                                                  is set, then redirect to
                                                  `/classes/{id}?msg=checkedin`

  Database update fails   Update operation fails  Error is propagated/handled by
                                                  the surrounding framework;
                                                  success redirect is not reached
  -------------------------------------------------------------------------------

### 8.1 Successful Database Update

The successful update is:

``` typescript
await prisma.enrollment.update({
  where: { id: enrollment.id },
  data: { attended: true, attendedAt: new Date() },
});
```

Expected database state after a successful operation:

  -----------------------------------------------------------------------
  Field                               Expected value
  ----------------------------------- -----------------------------------
  `attended`                          `true`

  `attendedAt`                        A timestamp representing the time
                                      the attendance update is recorded
  -----------------------------------------------------------------------

The success redirect is:

``` text
/classes/{id}?msg=checkedin
```

### 8.2 Important Behaviour to Verify

The source code does not explicitly check whether the enrolment is
already marked as attended. A repeated valid check-in may therefore
update the attendance timestamp again. This behaviour should be tested
and documented rather than assumed to be prevented.

The function also does not explicitly validate the class ID format or
the validity of `durationMin`. These concerns may be handled elsewhere,
but that must be confirmed by reviewing the relevant validation and
database schema.

## 9. Reason for Selecting This Function

The `checkIn()` function was selected for white box testing for the
following reasons:

1.  **Business importance:** Attendance recording is an important
    operation in the Live Class Management module.
2.  **Authentication dependency:** The function relies on the
    authenticated user's identity.
3.  **Access-control logic:** It checks whether the user is enrolled in
    the requested class.
4.  **Multiple decision points:** It contains logical OR conditions that
    provide suitable targets for decision and branch coverage.
5.  **Time-based logic:** It calculates an opening and closing time,
    making boundary-value and condition testing important.
6.  **Database modification:** It changes attendance information, so
    incorrect execution could affect stored records.
7.  **Error handling:** It has different failure outcomes for missing
    records and invalid attendance times.
8.  **Practical testability:** The function has identifiable inputs,
    dependencies, decisions, database effects, and redirect outcomes
    that can be examined systematically.

For these reasons, `checkIn()` is a useful function for demonstrating
white box testing techniques, including statement coverage, branch
coverage, condition testing, and boundary testing.

## 10. Initial White Box Testing Considerations

The following items should be considered when designing the detailed
test cases in the next document.

  -----------------------------------------------------------------------
  ID                      Area to investigate     Testing consideration
  ----------------------- ----------------------- -----------------------
  WBA-01                  Authentication          Verify behaviour when
                                                  no authenticated user
                                                  is available

  WBA-02                  Class lookup            Verify behaviour when
                                                  the class ID is missing
                                                  or does not identify a
                                                  class

  WBA-03                  Enrolment lookup        Verify that a user
                                                  cannot check in without
                                                  an enrolment

  WBA-04                  Combined decision       Exercise all meaningful
                                                  combinations of class
                                                  and enrolment existence

  WBA-05                  Opening boundary        Test immediately
                                                  before, exactly at, and
                                                  immediately after the
                                                  opening time

  WBA-06                  Closing boundary        Test immediately
                                                  before, exactly at, and
                                                  immediately after the
                                                  closing time

  WBA-07                  Successful update       Verify the attendance
                                                  fields written to the
                                                  database

  WBA-08                  Repeated check-in       Determine whether a
                                                  second valid check-in
                                                  changes `attendedAt`

  WBA-09                  Database failure        Verify behaviour if the
                                                  attendance update fails

  WBA-10                  Invalid duration/data   Investigate how invalid
                                                  or unexpected class
                                                  data is handled
  -----------------------------------------------------------------------

These are analysis points, not execution results. They must be converted
into formal test cases and executed in the configured test environment.

## 11. Conclusion

The `checkIn()` function in `learnmore-lk/src/actions/classes.ts` is a
server-side function in the Live Class Management module. It
authenticates a user, retrieves a class session and enrolment, checks
the permitted attendance time window, updates attendance information,
and redirects the user according to the outcome.

The function contains two explicit decisions and several important
execution paths. Its authentication dependency, database interactions,
access-control check, time-boundary conditions, and attendance update
make it a suitable candidate for detailed white box testing.

The next activity is to design test cases that exercise the identified
statements, decision outcomes, time boundaries, and database update
behaviour.

------------------------------------------------------------------------

## 12. References

1.  LearnMore.lk repository -- `learnmore-lk/src/actions/classes.ts`:
    https://github.com/risinukaviranga/LearnMore.lk/blob/main/learnmore-lk/src/actions/classes.ts
2.  Related implementation dependencies to inspect:
    -   `requireUser()` implementation in the authentication module.
    -   Prisma schema definitions for `classSession` and `enrollment`.
    -   Class validation and form-handling code, where relevant.

**Document status:** Draft -- confirm the exact source branch and commit
hash used for the project before final approval.
