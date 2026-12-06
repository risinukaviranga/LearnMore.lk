# Integration Testing Introduction

## 1. Introduction

Integration Testing is a software testing technique used to
verify the interaction and communication between integrated
software modules.

This phase focuses on verifying the interaction between
the User Registration and User Login modules of LearnMore.lk.

## 2. Objectives

- Verify communication between frontend and backend.
- Verify registration data is correctly stored in the database.
- Verify registered users can authenticate successfully.
- Verify duplicate user registration is handled correctly.
- Verify invalid login attempts are rejected.
- Verify authentication sessions work correctly.

## 3. Scope of Testing

The following modules are included:

1. User Registration
2. User Login / Authentication
3. Database Integration
4. Session Management

## 4. Testing Approach

Integration testing will be conducted using a combination of:

- Functional integration testing.
- Frontend and backend interaction testing.
- Database integration testing.
- Authentication workflow testing.

## 5. Testing Environment

Application: LearnMore.lk
Framework: Next.js
Language: TypeScript
ORM: Prisma
Database: Project-configured database
Browser: Google Chrome
Operating System: Windows

## 6. Expected Outcomes

All integrated components should communicate correctly.
Registration information should persist in the database.
Valid users should authenticate successfully.
Invalid credentials and duplicate registrations should
be handled appropriately.

## 7. Conclusion

Integration Testing will help identify defects in the
communication between the registration, authentication,
and database components of LearnMore.lk.