# Integration Test Plan

## 1. Project Information

Project Name: LearnMore.lk
Testing Type: Integration Testing
Testing Phase: Third Testing Phase
Application Type: Web Application

## 2. Testing Objectives

The objective is to verify that the registration,
authentication, and database components work together.

## 3. Modules Under Testing

| Module | Description |
|---|---|
| Registration | Creates new user accounts |
| Authentication | Verifies login credentials |
| Database | Stores and retrieves user records |
| Session | Maintains authenticated user state |

## 4. Testing Strategy

The following testing activities will be performed:

1. Registration-to-database integration.
2. Database-to-login integration.
3. Registration-to-login workflow.
4. Duplicate registration handling.
5. Invalid authentication handling.
6. Session validation.

## 5. Test Environment

- Windows 10/11
- Node.js
- Next.js development server
- Prisma ORM
- Configured test database
- Google Chrome
- Visual Studio Code

## 6. Entry Criteria

- White Box Testing completed.
- Black Box Testing completed.
- Application is available locally.
- Database connection is configured.
- Registration and login modules are functional.

## 7. Exit Criteria

- All planned integration test cases executed.
- Test results recorded.
- Failed test cases documented.
- Defects reported.
- Evidence screenshots collected.

## 8. Risks

- Database connection failures.
- Authentication configuration problems.
- Incorrect session handling.
- Inconsistent registration data.
- Environment configuration errors.

## 9. Deliverables

- Integration Test Plan.
- Integration Test Cases.
- Test Execution Evidence.
- Defect Reports.
- Integration Test Results.