# 06. Test Case Documentation

## 1. Introduction

This document records the Black Box test cases for the two selected LearnMore.lk modules: **User Registration** and **User Login / Authentication**.

The cases are based on the screenshots supplied for this project. They use Equivalence Partitioning (EP), Boundary Value Analysis (BVA), and Decision Table Testing (DT).

The actual result and status below reflect only what can be observed in the supplied evidence. Where a screenshot does not show the final outcome, the test is marked **Not Confirmed** rather than assumed to have passed.

## 2. Test Environment

| Item | Details |
|---|---|
| Application | LearnMore.lk |
| Testing type | Black Box Functional Testing |
| Testing method | Manual |
| Browser | Browser native validation is visible; record exact browser/version if known |
| Operating system | Record actual OS/version |
| Test modules | Registration; Login / Authentication |
| Evidence | Screenshots supplied with the project |

## 3. Status Definitions

| Status | Meaning |
|---|---|
| Pass | Evidence shows the actual result matches the expected result |
| Fail | Evidence shows the actual result does not match the expected result |
| Not Confirmed | Screenshot does not show enough information to determine the final outcome |
| Not Run | Test has not been executed |
| Blocked | Test could not be completed due to an environment or access issue |
| Not Applicable | Feature or condition is not part of the implemented application scope |

## 4. User Registration Test Cases

### 4.1 Registration Test Case Summary

| Test Case ID | Technique | Scenario | Expected result | Actual result from evidence | Status | Evidence |
|---|---|---|---|---|---|---|
| REG-EP-001 | EP | Submit with Full name empty | Required-field validation; registration prevented | Browser required-field prompt is visible for Full name | Pass | `REG-EP-001_Empty_Full_Name.png.webp` |
| REG-EP-002 | EP | Enter invalid email format without `@` | Invalid email rejected / format feedback shown | Browser email validation reports missing `@` | Pass | `REG-DT-003_Invalid_Email.webp` |
| REG-BVA-001 | BVA | Enter 4-character registration password | Reject value below 8-character minimum | Browser says “Please lengthen this text to 8 characters or more” | Pass | `REG-BVA-001_4_Characters.png.webp` |
| REG-DT-001 | DT | Complete registration form with valid-looking data | Account created or next success step shown | Form appears populated; no post-submit success state shown | Not Confirmed | `REG-DT-001_All_Valid.webp` |
| REG-DT-002 | DT | Leave Full name empty while other fields contain data | Registration prevented; required-field feedback shown | Browser required-field prompt is visible | Pass | `REG-DT-002_Empty_Name.webp` |
| REG-DT-003 | DT | Enter invalid email format | Registration prevented; email-format feedback shown | Browser reports missing `@` | Pass | `REG-DT-003_Invalid_Email.webp` |
| REG-DT-004 | DT | Enter different password and confirmation values | Registration prevented; mismatch feedback shown | Application displays “Passwords do not match” | Pass | `REG-DT-004_Password_Mismatch.webp` |

### 4.2 Detailed Registration Test Cases

#### REG-EP-001 — Empty Full Name

- **Technique:** Equivalence Partitioning
- **Precondition:** Registration page is open.
- **Test input:** Full name left empty; other fields may contain test data.
- **Steps:** Open registration, leave Full name blank, and attempt to submit.
- **Expected:** Required-field validation is displayed and registration is prevented.
- **Observed:** Browser displays a “Please fill out this field” prompt at Full name.
- **Status:** Pass.
- **Evidence:** `REG-EP-001_Empty_Full_Name.png.webp`

#### REG-EP-002 — Invalid Email Format

- **Technique:** Equivalence Partitioning
- **Precondition:** Registration page is open.
- **Test input:** An email value without an `@` symbol.
- **Steps:** Enter the invalid email and attempt to submit the form.
- **Expected:** Invalid email format is rejected.
- **Observed:** Browser validation states that the email address is missing an `@`.
- **Status:** Pass.
- **Evidence:** `REG-DT-003_Invalid_Email.webp`

#### REG-BVA-001 — Password Below Minimum Length

- **Technique:** Boundary Value Analysis
- **Precondition:** Registration page is open.
- **Test input:** 4-character password.
- **Observed rule:** The screenshot indicates a minimum of 8 characters.
- **Expected:** A 4-character password is rejected.
- **Observed:** Browser message says the text must be lengthened to 8 characters or more.
- **Status:** Pass.
- **Evidence:** `REG-BVA-001_4_Characters.png.webp`

#### REG-DT-001 — All Registration Fields Populated

- **Technique:** Decision Table / positive-flow test
- **Precondition:** Registration page is open; test data is prepared.
- **Test input:** Full name, email, password, confirmation, and Student role are populated.
- **Expected:** If all values satisfy the rules, submitting should create the account or show the defined success response.
- **Observed:** Screenshot shows the populated form, but does not show a post-submit result.
- **Status:** Not Confirmed.
- **Evidence:** `REG-DT-001_All_Valid.webp`

#### REG-DT-004 — Password Mismatch

- **Technique:** Decision Table
- **Precondition:** Registration page is open.
- **Test input:** Password and Confirm password contain different values.
- **Expected:** Registration is prevented and mismatch feedback is shown.
- **Observed:** Application displays “Passwords do not match” and highlights the confirmation field.
- **Status:** Pass.
- **Evidence:** `REG-DT-004_Password_Mismatch.webp`

## 5. User Login / Authentication Test Cases

### 5.1 Login Test Case Summary

| Test Case ID | Technique | Scenario | Expected result | Actual result from evidence | Status | Evidence |
|---|---|---|---|---|---|---|
| LOGIN-EP-001 | EP | Email empty | Required-field validation | Browser prompt asks to fill the field | Pass | `LOG-EP-004_Empty_Email.png.webp` |
| LOGIN-EP-002 | EP | Password empty | Required-field validation | Browser prompt asks to fill the field | Pass | `LOG-EP-003_Empty_Password.png.webp` |
| LOGIN-DT-001 | DT | Both email and password empty | Login prevented; required-field validation | Required-field prompt visible | Pass | `LOG-DT-004_Empty_Fields.webp` |
| LOGIN-DT-002 | DT / EP | Correct-format account email with wrong password | Authentication rejected with feedback | Application displays “Incorrect email or password.” | Pass | `LOG-DT-002_Wrong_Password.webp` |
| LOGIN-EP-003 | EP | Invalid email format | Email-format validation | Browser reports missing `@` | Pass for invalid-format case | `LOG-DT-003_Unregistered_Email.webp` |
| LOGIN-DT-003 | DT | Valid-format but unregistered email | Authentication rejected | Supplied screenshot is invalid format, so this condition is not demonstrated | Not Confirmed | Additional evidence required |
| LOGIN-DT-004 | DT / positive flow | Valid registered credentials | User authenticated and authenticated page/state shown | Login form is populated, but screenshot shows “You have been logged out”; successful authentication is not shown | Not Confirmed | `LOG-DT-001_Valid_Credentials.webp` |

### 5.2 Detailed Login Test Cases

#### LOGIN-EP-001 — Empty Email

- **Technique:** Equivalence Partitioning
- **Precondition:** Login page is open.
- **Test input:** Email left empty.
- **Expected:** Required-field validation is displayed.
- **Observed:** Browser displays “Please fill out this field.”
- **Status:** Pass.
- **Evidence:** `LOG-EP-004_Empty_Email.png.webp`

#### LOGIN-EP-002 — Empty Password

- **Technique:** Equivalence Partitioning
- **Precondition:** Login page is open.
- **Test input:** Password left empty.
- **Expected:** Required-field validation is displayed.
- **Observed:** Browser displays “Please fill out this field.”
- **Status:** Pass.
- **Evidence:** `LOG-EP-003_Empty_Password.png.webp`

#### LOGIN-DT-002 — Incorrect Password

- **Technique:** Decision Table / Equivalence Partitioning
- **Precondition:** Login page is open; test account email is entered.
- **Test input:** Correct-format email with an incorrect password.
- **Expected:** Authentication is rejected with appropriate feedback.
- **Observed:** Application displays “Incorrect email or password.”
- **Status:** Pass.
- **Evidence:** `LOG-DT-002_Wrong_Password.webp`

#### LOGIN-EP-003 — Invalid Email Format

- **Technique:** Equivalence Partitioning
- **Precondition:** Login page is open.
- **Test input:** Email value without an `@` symbol.
- **Expected:** Invalid email format is rejected.
- **Observed:** Browser reports that the email address is missing an `@`.
- **Status:** Pass for email-format validation.
- **Evidence:** `LOG-DT-003_Unregistered_Email.webp`
- **Note:** This does not prove that a valid-format but unregistered email was tested.

#### LOGIN-DT-004 — Valid Credentials

- **Technique:** Decision Table / positive-flow test
- **Precondition:** A dedicated active test account exists.
- **Test input:** Registered test email and correct password.
- **Expected:** Login succeeds and an authenticated page/state is displayed.
- **Observed:** The screenshot shows populated fields and a “You have been logged out” notice. It does not show the authenticated state.
- **Status:** Not Confirmed.
- **Evidence:** `LOG-DT-001_Valid_Credentials.webp`

## 6. Evidence Naming and Storage

Store the screenshots in the project evidence folders. Keep the original evidence filenames so that the test records remain traceable.

```text
evidence/
└── black-box/
    ├── equivalence-partitioning/
    │   ├── registration/
    │   └── login/
    ├── boundary-value-analysis/
    │   ├── registration/
    │   └── login/
    ├── decision-tables/
    │   ├── registration/
    │   └── login/
    └── execution-screenshots/
```

## 7. Conclusion

The supplied screenshots demonstrate registration validation for empty full name, invalid email, a password shorter than the displayed 8-character minimum, and mismatched passwords. They also demonstrate login validation for empty fields, invalid email format, and rejection of an incorrect password.

The positive registration and login flows are not confirmed by the screenshots currently available. Capture the post-submit success states before marking those cases as passed.

---

## Document Information

| Item | Details |
|---|---|
| Project | LearnMore.lk |
| Document | Test Case Documentation |
| Document Number | 06 |
| Modules | User Registration; User Login / Authentication |
| Version | 1.0 |
| Status | Evidence-linked test case record |

