# 07. Defect Report

## 1. Introduction

This document records defects identified during Black Box Testing of the LearnMore.lk **User Registration** and **User Login / Authentication** modules.

The screenshots supplied for review show validation and rejection messages for invalid inputs. No defect is demonstrated by the evidence reviewed.

This document therefore records a **nil defect result for the evidence reviewed**. It does not claim that the entire application is defect-free or that all test cases have been completed.

## 2. Defect Summary

| Item | Result |
|---|---:|
| Defects demonstrated by supplied screenshots | 0 |
| Defects recorded in this report | 0 |
| Modules reviewed | User Registration; User Login / Authentication |
| Evidence reviewed | 13 screenshots |
| Overall defect status | No defects observed in the supplied evidence |

## 3. Evidence Supporting the Nil Defect Result

| Evidence | Observed behaviour | Assessment |
|---|---|---|
| `REG-EP-001_Empty_Full_Name.png.webp` | Required-field prompt for empty Full name | Expected validation observed |
| `REG-DT-002_Empty_Name.webp` | Required-field prompt for empty Full name | Expected validation observed |
| `REG-DT-003_Invalid_Email.webp` | Browser rejects email missing `@` | Expected format validation observed |
| `REG-BVA-001_4_Characters.png.webp` | Four-character password is rejected; minimum 8 characters is indicated | Expected boundary validation observed |
| `REG-DT-004_Password_Mismatch.webp` | “Passwords do not match” message is displayed | Expected mismatch validation observed |
| `LOG-EP-004_Empty_Email.png.webp` | Required-field prompt for empty email | Expected validation observed |
| `LOG-EP-003_Empty_Password.png.webp` | Required-field prompt for empty password | Expected validation observed |
| `LOG-DT-004_Empty_Fields.webp` | Required-field prompt appears for empty login input | Expected validation observed |
| `LOG-DT-002_Wrong_Password.webp` | “Incorrect email or password.” is displayed | Expected authentication rejection observed |
| `LOG-DT-003_Unregistered_Email.webp` | Browser rejects email missing `@` | Expected format validation observed; not an unknown-account test |

## 4. Defect Register

No defects were identified from the screenshots reviewed.

| Defect ID | Module | Description | Severity | Status |
|---|---|---|---|---|
| None | — | No defect demonstrated by supplied evidence | — | Nil |

## 5. Important Testing Limitations

The following are evidence gaps, not confirmed software defects:

1. The screenshot `REG-DT-001_All_Valid.webp` shows a completed registration form but does not show the result after submission.
2. The screenshot `LOG-DT-001_Valid_Credentials.webp` shows populated login fields and a “You have been logged out” notice, not a confirmed authenticated destination.
3. `LOG-DT-003_Unregistered_Email.webp` demonstrates an invalid email format, not a valid-format email address that is absent from the user database.
4. `LOG-BVA-001_4_Characters.png.webp` appears to display the registration form despite its `LOG` filename. Confirm or correct its classification.

These gaps should be addressed by collecting additional evidence. They should not be entered as defects unless execution reveals behaviour that violates a confirmed requirement.

## 6. Defect Severity Definitions

Use the following severity levels if defects are discovered in later testing:

| Severity | Definition |
|---|---|
| Critical | A failure that prevents a core function or causes severe impact |
| High | A major functional failure with significant user impact |
| Medium | A function works incorrectly but a workaround may exist |
| Low | A minor issue with limited functional impact or presentation effect |

## 7. Defect Reporting Procedure

If a future test identifies a defect:

1. Re-run the test to confirm the behaviour.
2. Verify the expected result against the project requirements.
3. Record the test case ID and affected module.
4. Write clear steps to reproduce the issue.
5. Record expected and actual results.
6. Assign a severity based on impact.
7. Attach a screenshot or other supporting evidence.
8. Track the issue until it is fixed and retested.

## 8. Conclusion

Based on the supplied screenshots, no defects were identified in the registration and login validation behaviours reviewed. The forms display required-field, email-format, password-length, password-mismatch, and authentication-error feedback.

The report records zero observed defects for this evidence set. Positive registration and login outcomes, and a valid-format unregistered-email scenario, still require clear execution evidence before the overall test scope can be considered fully verified.

---

## Document Information

| Item | Details |
|---|---|
| Project | LearnMore.lk |
| Document | Defect Report |
| Document Number | 07 |
| Modules | User Registration; User Login / Authentication |
| Version | 1.0 |
| Defect result | No defects observed in supplied evidence |
| Status | Evidence-based defect report |
