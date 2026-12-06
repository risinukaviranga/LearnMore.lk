# Integration Test Cases

## IT-001: User Registration and Database Integration

Objective:
Verify that registration information is correctly stored
in the database.

Precondition:
Application and database are running.

Test Steps:
1. Open the registration page.
2. Enter valid user details.
3. Submit the registration form.
4. Inspect the database.
5. Verify the created user record.

Expected Result:
The user should be registered successfully and the
corresponding database record should exist.

## IT-002: Registration and Login Integration

Objective:
Verify that a newly registered user can log in.

Test Steps:
1. Register a new user.
2. Open the login page.
3. Enter the registered email.
4. Enter the correct password.
5. Submit the login form.

Expected Result:
The application should authenticate the user and
redirect to the appropriate authenticated page.

## IT-003: Duplicate Registration Integration

Objective:
Verify duplicate email handling.

Test Steps:
1. Register a user using a new email.
2. Attempt registration again using the same email.
3. Observe the application response.
4. Check the database for duplicate records.

Expected Result:
The second registration should be rejected.
Only one corresponding user record should exist.

## IT-004: Invalid Password Integration

Objective:
Verify authentication failure handling.

Test Steps:
1. Open the login page.
2. Enter a registered email.
3. Enter an incorrect password.
4. Submit the form.

Expected Result:
Login should fail and an appropriate error should
be displayed.

## IT-005: Unregistered Email Integration

Objective:
Verify authentication with an unknown email.

Test Steps:
1. Open the login page.
2. Enter an unregistered email.
3. Enter a password.
4. Submit the form.

Expected Result:
Authentication should be rejected.

## IT-006: Registration Validation Integration

Objective:
Verify frontend and backend validation.

Test Steps:
1. Open the registration page.
2. Leave required fields empty.
3. Submit the form.
4. Observe the validation response.

Expected Result:
Invalid registration should be prevented.

## IT-007: Database Record Verification

Objective:
Verify persistence of registration data.

Test Steps:
1. Register a new user.
2. Open Prisma Studio or the database.
3. Locate the newly created record.
4. Verify the email and other relevant fields.

Expected Result:
Correct user data should be stored.

## IT-008: Authenticated Dashboard Access

Objective:
Verify authentication and authorization integration.

Test Steps:
1. Log in using valid credentials.
2. Navigate to the protected dashboard.
3. Observe access.

Expected Result:
An authenticated user should receive appropriate access.

## IT-009: Unauthenticated Dashboard Access

Objective:
Verify access protection.

Test Steps:
1. Log out.
2. Open the protected dashboard URL directly.
3. Observe the response.

Expected Result:
Unauthenticated access should be denied or redirected.

## IT-010: Logout and Session Integration

Objective:
Verify session invalidation.

Test Steps:
1. Log in successfully.
2. Log out.
3. Attempt to revisit the protected dashboard.

Expected Result:
The previous authenticated session should no longer
grant access.