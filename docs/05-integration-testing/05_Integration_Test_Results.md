
# Integration Test Cases – LearnMore.lk

## 1. Introduction

This document contains the integration test cases
designed for the LearnMore.lk application.

The primary objective is to verify the communication
between the frontend, backend, validation layer,
authentication module and PostgreSQL database.

## 2. Test Cases

| Test ID | Integration Area | Test Scenario | Expected Result |
|---|---|---|---|
| IT-001 | Registration + Database | Register a new user | User stored successfully |
| IT-002 | Registration + Validation | Submit mismatched passwords | Registration rejected |
| IT-003 | Registration + Database | Register duplicate email | Duplicate account rejected |
| IT-004 | Registration + Password Hashing | Verify stored password | Password stored as hash |
| IT-005 | Login + Database | Login with registered email | User retrieved successfully |
| IT-006 | Login + Password Verification | Enter correct password | Login successful |
| IT-007 | Login + Password Verification | Enter incorrect password | Login rejected |
| IT-008 | Login + Session | Verify session creation | Authentication cookie created |
| IT-009 | Session + Authorization | Access dashboard after login | Dashboard accessible |
| IT-010 | Authorization + Session | Access protected dashboard without login | Redirected to login |

## 3. Test Environment

- Application: LearnMore.lk
- Framework: Next.js 14
- Language: TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Testing Tool: Playwright
- Browser: Chromium
- Environment: Local test environment

## 4. Test Execution

Actual results, execution status and evidence
will be recorded after running the tests.

## 5. Conclusion

The integration tests evaluate the interactions
between major application components and identify
integration defects.
