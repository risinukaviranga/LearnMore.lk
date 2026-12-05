# 05. Black Box Test Results

## 1. Introduction

This document summarizes the Black Box Testing evidence collected for the LearnMore.lk web application. Testing was limited to the two selected modules:

- User Registration
- User Login / Authentication

The evidence was reviewed using Equivalence Partitioning (EP), Boundary Value Analysis (BVA), and Decision Table Testing (DT).

**Result interpretation:** The supplied screenshots demonstrate several validation and rejection behaviours. They do not show a confirmed successful account creation or a confirmed successful login. Therefore, those positive outcomes are recorded as not confirmed rather than passed.

## 2. Test Scope

| Module | Areas evidenced |
|---|---|
| User Registration | Empty full name, invalid email format, password minimum length, password mismatch, valid-looking form data |
| User Login / Authentication | Empty email, empty password, invalid email format, incorrect password, unregistered email, valid-looking credentials / logged-out state |

## 3. Evidence Reviewed

| Evidence file | Observed behaviour | Technique / purpose |
|---|---|---|
| `REG-BVA-001_4_Characters.png.webp` | Registration password field contains 4 characters; browser reports that at least 8 characters are required | BVA |
| `LOG-BVA-001_4_Characters.png.webp` | Screenshot content appears to show the registration form and the same 8-character minimum warning; filename says LOG, but displayed page appears to be registration | BVA; verify filename/module |
| `REG-DT-001_All_Valid.webp` | Registration form contains apparently completed fields and a selected Student role; no submitted success result is visible | Positive registration setup; outcome not confirmed |
| `REG-DT-002_Empty_Name.webp` | Browser required-field validation appears for the empty Full name field | EP / DT |
| `REG-DT-003_Invalid_Email.webp` | Browser email validation says the address is missing an `@` | EP / DT |
| `REG-DT-004_Password_Mismatch.webp` | Application displays “Passwords do not match” and highlights Confirm password | DT |
| `LOG-DT-001_Valid_Credentials.webp` | Login page shows an email and masked password, alongside a “You have been logged out” notice; no successful authenticated destination is visible | Positive login setup; outcome not confirmed |
| `LOG-DT-002_Wrong_Password.webp` | Application displays “Incorrect email or password.” | EP / DT |
| `LOG-DT-003_Unregistered_Email.webp` | Login page shows an email-format browser warning because the entered value is missing `@`; this does not demonstrate an unknown but syntactically valid email being rejected | EP; invalid-format case |
| `LOG-DT-004_Empty_Fields.webp` | Browser required-field validation appears for an empty login field | EP / DT |
| `LOG-EP-003_Empty_Password.png.webp` | Browser required-field validation appears for an empty password field | EP |
| `LOG-EP-004_Empty_Email.png.webp` | Browser required-field validation appears for an empty email field | EP |
| `REG-EP-001_Empty_Full_Name.png.webp` | Browser required-field validation appears for an empty Full name field | EP |

## 4. Results by Module

### 4.1 User Registration

| Test scenario | Evidence | Observed result | Assessment |
|---|---|---|---|
| Password shorter than minimum | `REG-BVA-001_4_Characters.png.webp` | Browser indicates minimum 8 characters; 4 characters entered | Validation demonstrated |
| Empty full name | `REG-DT-002_Empty_Name.webp`; `REG-EP-001_Empty_Full_Name.png.webp` | Required-field prompt displayed | Validation demonstrated |
| Invalid email format | `REG-DT-003_Invalid_Email.webp` | Browser indicates missing `@` | Validation demonstrated |
| Password and confirmation mismatch | `REG-DT-004_Password_Mismatch.webp` | Application displays “Passwords do not match” | Validation demonstrated |
| All fields populated | `REG-DT-001_All_Valid.webp` | Form is populated, but no post-submit confirmation is shown | Outcome not confirmed |

### 4.2 User Login / Authentication

| Test scenario | Evidence | Observed result | Assessment |
|---|---|---|---|
| Empty email | `LOG-EP-004_Empty_Email.png.webp` | Required-field prompt displayed | Validation demonstrated |
| Empty password | `LOG-EP-003_Empty_Password.png.webp` | Required-field prompt displayed | Validation demonstrated |
| Empty login fields | `LOG-DT-004_Empty_Fields.webp` | Required-field prompt displayed | Validation demonstrated |
| Incorrect password | `LOG-DT-002_Wrong_Password.webp` | “Incorrect email or password.” displayed | Authentication rejection demonstrated |
| Invalid email format | `LOG-DT-003_Unregistered_Email.webp` | Browser reports missing `@` | Email-format validation demonstrated; not an unknown-account test |
| Valid-looking credentials | `LOG-DT-001_Valid_Credentials.webp` | Login form is populated, but the screenshot shows a logged-out notice rather than a confirmed authenticated page | Outcome not confirmed |

## 5. Overall Assessment

The screenshots provide evidence that the registration and login forms perform several expected client-side and application-level validations. No defect is demonstrated by the supplied screenshots: the observed validation messages and rejection behaviour appear consistent with the test inputs.

However, the statement “no defects found” should be limited to the evidence reviewed. The screenshots alone do not establish that every planned test passed or that all application behaviour is defect-free.

In particular:

- Successful registration is not confirmed by a post-submission success screen or account verification.
- Successful login is not confirmed by an authenticated landing page or other clear authenticated state.
- The file named `LOG-BVA-001_4_Characters.png.webp` appears to show the registration page; confirm its filename or replace it with the correct login evidence.
- `LOG-DT-003_Unregistered_Email.webp` shows an invalid email format, not a syntactically valid but unregistered email address.

## 6. Test Execution Summary

Do not calculate a final pass percentage from the screenshots alone because they do not provide a complete execution record for every planned test case.

| Result category | Evidence-based summary |
|---|---|
| Validation behaviour demonstrated | Required fields, email format, password minimum length, password confirmation |
| Authentication rejection demonstrated | Incorrect email/password combination |
| Confirmed successful registration | Not established by supplied screenshot |
| Confirmed successful login | Not established by supplied screenshot |
| Defects demonstrated by supplied evidence | None identified |
| Further evidence needed | Post-submit successful registration and authenticated login state; valid-format unregistered email test |

## 7. Recommendations for Completing Evidence

1. Capture a screenshot after submitting valid registration data and showing the application's success response.
2. Verify that the newly created test account exists, if the application provides a suitable way to confirm it.
3. Capture a screenshot after a successful login showing the authenticated page or state.
4. Test an email address with a valid format that is not registered, to distinguish an unknown-account test from invalid email-format validation.
5. Check the filename and content of `LOG-BVA-001_4_Characters.png.webp`.
6. Keep test accounts and credentials non-sensitive; mask passwords in evidence.

## 8. Conclusion

The provided evidence supports the conclusion that LearnMore.lk displays appropriate validation or rejection feedback for the tested invalid registration and login inputs. No defect is evident in the screenshots reviewed.

Successful registration and successful authentication remain unconfirmed by the submitted evidence. The final project report should preserve this distinction and update the results after the missing positive-flow evidence is collected.

---

## Document Information

| Item | Details |
|---|---|
| Project | LearnMore.lk |
| Document | Black Box Test Results |
| Document Number | 05 |
| Modules | User Registration; User Login / Authentication |
| Version | 1.0 |
| Status | Evidence-based results summary |
