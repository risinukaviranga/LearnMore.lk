# 08. Requirements Traceability Matrix (RTM)

## 1. Introduction

The Requirements Traceability Matrix (RTM) maps the selected LearnMore.lk functional requirements to the related Black Box test cases and available execution evidence.

This matrix covers only:

- User Registration
- User Login / Authentication

The requirements below are expressed as testable functional expectations derived from the visible registration and login forms and the supplied test evidence. They should be checked against the project's formal requirements or implemented behaviour before final submission.

## 2. Traceability Status

| Status | Meaning |
|---|---|
| Covered — evidence observed | A related test and supporting screenshot demonstrate the expected behaviour |
| Partially covered | Some aspects are evidenced, but one or more important scenarios remain unconfirmed |
| Not confirmed | Available evidence does not establish whether the requirement is satisfied |
| Not tested | No related execution evidence was supplied |

## 3. User Registration Requirements

| Requirement ID | Requirement / Expected behaviour | Related test case(s) | Evidence file(s) | Traceability status |
|---|---|---|---|---|
| REG-REQ-01 | Full name is a required registration field | REG-EP-001 | `REG-EP-001_Empty_Full_Name.png.webp`; `REG-DT-002_Empty_Name.webp` | Covered — evidence observed |
| REG-REQ-02 | Email is required and must use an accepted email format | REG-EP-002 | `REG-DT-003_Invalid_Email.webp` | Covered — invalid-format validation observed; empty-email registration case not separately evidenced |
| REG-REQ-03 | Registration password must meet the displayed minimum length of 8 characters | REG-BVA-001 | `REG-BVA-001_4_Characters.png.webp` | Covered — below-minimum rejection observed |
| REG-REQ-04 | Password and Confirm password must match | REG-DT-004 | `REG-DT-004_Password_Mismatch.webp` | Covered — mismatch feedback observed |
| REG-REQ-05 | Valid registration data can be submitted to create an account | REG-DT-001 | `REG-DT-001_All_Valid.webp` | Not confirmed — populated form shown, post-submit result absent |
| REG-REQ-06 | Registration form includes a user role selection | REG-DT-001 | `REG-DT-001_All_Valid.webp` | Partially covered — Student selected; accepted options and saved result not verified |

## 4. User Login / Authentication Requirements

| Requirement ID | Requirement / Expected behaviour | Related test case(s) | Evidence file(s) | Traceability status |
|---|---|---|---|---|
| LOG-REQ-01 | Email is required for login | LOGIN-EP-001 | `LOG-EP-004_Empty_Email.png.webp`; `LOG-DT-004_Empty_Fields.webp` | Covered — required-field feedback observed |
| LOG-REQ-02 | Password is required for login | LOGIN-EP-002 | `LOG-EP-003_Empty_Password.png.webp`; `LOG-DT-004_Empty_Fields.webp` | Covered — required-field feedback observed |
| LOG-REQ-03 | Email input must use an accepted email format | LOGIN-EP-003 | `LOG-DT-003_Unregistered_Email.webp` | Covered — invalid-format validation observed |
| LOG-REQ-04 | Incorrect credentials must not authenticate the user | LOGIN-DT-002 | `LOG-DT-002_Wrong_Password.webp` | Covered — authentication rejection observed |
| LOG-REQ-05 | A valid registered user can log in successfully | LOGIN-DT-004 | `LOG-DT-001_Valid_Credentials.webp` | Not confirmed — authenticated page/state not shown |
| LOG-REQ-06 | A valid-format but unregistered email must not authenticate | LOGIN-DT-003 | No suitable evidence supplied | Not tested — current screenshot uses an invalid email format |

## 5. Technique-to-Test Mapping

| Testing technique | Test case IDs | Purpose |
|---|---|---|
| Equivalence Partitioning (EP) | REG-EP-001, REG-EP-002, LOGIN-EP-001, LOGIN-EP-002, LOGIN-EP-003 | Required and invalid input classes |
| Boundary Value Analysis (BVA) | REG-BVA-001 | Password below the displayed 8-character minimum |
| Decision Table Testing (DT) | REG-DT-001, REG-DT-002, REG-DT-003, REG-DT-004, LOGIN-DT-001, LOGIN-DT-002, LOGIN-DT-003, LOGIN-DT-004 | Combinations of registration and login conditions |

## 6. Evidence Index

| Evidence filename | Module | Main requirement / scenario |
|---|---|---|
| `REG-BVA-001_4_Characters.png.webp` | Registration | Password minimum length |
| `LOG-BVA-001_4_Characters.png.webp` | Verify module | Filename indicates login BVA, but displayed page appears to be registration |
| `REG-DT-001_All_Valid.webp` | Registration | Completed registration form; success not shown |
| `REG-DT-002_Empty_Name.webp` | Registration | Required Full name |
| `REG-DT-003_Invalid_Email.webp` | Registration | Email format validation |
| `REG-DT-004_Password_Mismatch.webp` | Registration | Password confirmation match |
| `LOG-DT-001_Valid_Credentials.webp` | Login | Populated login form; successful login not shown |
| `LOG-DT-002_Wrong_Password.webp` | Login | Incorrect credentials rejected |
| `LOG-DT-003_Unregistered_Email.webp` | Login | Invalid email format; not a valid-format unknown account |
| `LOG-DT-004_Empty_Fields.webp` | Login | Required login input |
| `LOG-EP-003_Empty_Password.png.webp` | Login | Required password |
| `LOG-EP-004_Empty_Email.png.webp` | Login | Required email |
| `REG-EP-001_Empty_Full_Name.png.webp` | Registration | Required Full name |

## 7. Traceability Gaps and Required Follow-up

To improve traceability and complete the positive and negative test coverage, collect the following evidence:

| Follow-up ID | Required test / evidence | Related requirement |
|---|---|---|
| RTM-FU-01 | Submit valid registration data and capture the success message or next page | REG-REQ-05 |
| RTM-FU-02 | Verify that the newly registered test account can be used, if account creation is expected to enable login | REG-REQ-05; LOG-REQ-05 |
| RTM-FU-03 | Submit valid login credentials and capture the authenticated landing page/state | LOG-REQ-05 |
| RTM-FU-04 | Attempt login with a syntactically valid but unregistered email address | LOG-REQ-06 |
| RTM-FU-05 | Confirm the content and correct classification of `LOG-BVA-001_4_Characters.png.webp` | Technique-to-evidence mapping |

## 8. RTM Summary

| Metric | Result |
|---|---:|
| Registration requirements listed | 6 |
| Login requirements listed | 6 |
| Requirements with observed supporting evidence | 8 |
| Requirements partially covered | 1 |
| Requirements not confirmed / not tested | 3 |

The counts above use the status categories in the matrix: 8 covered, 1 partially covered, and 3 not confirmed/not tested. They describe this evidence set only, not the complete application.

## 9. Conclusion

The RTM links the supplied registration and login screenshots to their related functional expectations and test cases. The evidence supports required-field validation, email-format validation, the displayed 8-character registration password minimum, password confirmation matching, and rejection of incorrect login credentials.

The matrix also identifies missing evidence for successful registration, successful login, and login with a valid-format unregistered email. These should be tested and documented before claiming full requirements coverage.

---

## Document Information

| Item | Details |
|---|---|
| Project | LearnMore.lk |
| Document | Requirements Traceability Matrix |
| Document Number | 08 |
| Modules | User Registration; User Login / Authentication |
| Version | 1.0 |
| Status | Evidence-linked RTM |
