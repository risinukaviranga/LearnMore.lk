
# LearnMore.lk – System Overview

## 1. Introduction

LearnMore.lk is a web-based Learning Management System (LMS) developed to provide an online educational platform for students, instructors, and administrators.

The system allows instructors to schedule live online classes, publish educational past papers, and sell e-books. Students can browse educational resources, enroll in live classes, access past papers, purchase e-books, and read purchased e-books through their personal online library.

The application provides different user roles and access permissions to support the main educational activities.

## 2. Purpose of the System

The main purpose of LearnMore.lk is to provide a centralized online platform for managing educational resources and learning activities.

The system aims to:

- Provide an online platform for educational resources.
- Allow instructors to publish e-books and past papers.
- Allow instructors to schedule and manage online classes.
- Enable students to enroll in available classes.
- Provide facilities to purchase and access e-books.
- Manage student accounts, user roles, and orders.
- Improve accessibility to educational materials.

## 3. Target Users

The application supports three main user roles.

### 3.1 Students

Students can:

- Register and log in to the system.
- Browse available e-books.
- Search and filter educational resources.
- View and access available past papers.
- Browse upcoming online classes.
- Enroll in online classes.
- Check in for enrolled classes during the permitted attendance period.
- Add e-books to the shopping cart.
- Complete the simulated checkout process.
- View their order history.
- Access purchased e-books through their personal library.

### 3.2 Instructors

Instructors can:

- Log in to the system.
- Create and manage e-books.
- Upload and manage past papers.
- Schedule online classes.
- Update their own educational content.
- View class enrollment information.
- View student attendance records.

### 3.3 Administrators

Administrators can:

- Access administrative functions.
- View and manage users.
- Update user roles.
- Manage order statuses.
- Perform administrative operations supported by the application.

## 4. Main Functional Modules

The LearnMore.lk application contains the following main functional modules.

### 4.1 User Authentication Module

This module manages user registration, login, logout, and authentication.

Main functionalities:

- New user registration.
- Email and password validation.
- Password hashing.
- User login.
- Session management using JWT cookies.
- Role-based access control.

### 4.2 E-book Management Module

This module allows instructors to publish and manage educational e-books.

Main functionalities:

- Create e-books.
- View e-book listings.
- Search by title and author.
- Filter by subject.
- Sort by price, title, and date.
- Edit existing e-books.
- Delete eligible e-books.
- Prevent deletion of already purchased e-books.

### 4.3 Past Paper Management Module

This module provides facilities for managing educational past papers.

Main functionalities:

- Upload past papers.
- View available papers.
- Search and filter papers.
- Filter by subject, grade, year, and term.
- Sort and paginate paper listings.
- Manage paper information.
- Provide paper previews.
- Support free and premium papers.

### 4.4 Live Class Management Module

This module allows instructors to schedule and manage online classes.

Main functionalities:

- Create online classes.
- Update class details.
- Delete classes.
- View upcoming and past classes.
- Filter classes by subject and grade.
- Allow students to enroll.
- Allow students to unenroll.
- Record student attendance.
- View class attendance information.

### 4.5 Shopping Cart and Order Management Module

This module manages e-book shopping and simulated purchasing activities.

Main functionalities:

- Add e-books to the shopping cart.
- Remove items from the cart.
- View cart contents.
- Calculate order totals.
- Complete the simulated checkout process.
- Create orders.
- Store order items.
- View order history.
- Manage order statuses through administrative functions.

Note: The current checkout process is a demonstration of payment functionality. It does not implement real payment gateway processing.

### 4.6 Personal Library Module

This module allows students to access purchased e-books.

Main functionalities:

- View purchased e-books.
- Open purchased e-books.
- Read e-books through an in-application PDF reader.
- Display a buyer-specific watermark on the reader.

### 4.7 Administration Module

This module provides administrative functionality.

Main functionalities:

- Manage user roles.
- View users.
- Update order statuses.
- Perform authorized administrative operations.

## 5. Technology Stack

The LearnMore.lk application uses the following technologies.

| Component | Technology |
|---|---|
| Frontend Framework | Next.js 14 |
| UI Library | React 18 |
| Programming Language | TypeScript |
| Styling Framework | Tailwind CSS |
| Backend | Next.js Server Actions |
| Database | PostgreSQL |
| ORM | Prisma ORM |
| Input Validation | Zod |
| Authentication | JWT using jose |
| Password Hashing | bcryptjs |
| Version Control | Git and GitHub |

## 6. System Architecture

LearnMore.lk follows a web application architecture.

The main architectural components are:

### 6.1 Presentation Layer

The presentation layer provides the user interface through Next.js and React.

It allows students, instructors, and administrators to interact with the application.

### 6.2 Application and Business Logic Layer

The application layer handles business operations through Next.js Server Actions.

It manages:

- Authentication.
- Authorization.
- Input validation.
- E-book operations.
- Past paper operations.
- Class management.
- Shopping cart operations.
- Order processing.
- Administrative operations.

### 6.3 Data Access Layer

Prisma ORM manages communication between the application and PostgreSQL database.

It provides database operations for storing and retrieving users, classes, enrollments, papers, e-books, cart items, orders, and order items.

### 6.4 Database Layer

PostgreSQL stores the application's persistent data.

The database contains the following main entities:

- User
- ClassSession
- Enrollment
- Paper
- EBook
- CartItem
- Order
- OrderItem

## 7. Authentication and Authorization

The application uses JWT-based authentication with cookie-based sessions.

Passwords are hashed using bcryptjs.

The system supports different user roles, including:

- STUDENT
- INSTRUCTOR
- ADMIN

Access control is enforced through middleware and server-side authorization checks in the application actions.

This functionality is important for testing because unauthorized access may lead to security and data integrity issues.

## 8. Main User Workflows

The main user workflows of LearnMore.lk include:

### Workflow 1: User Registration and Login

1. User opens the registration page.
2. User enters registration information.
3. The system validates the submitted information.
4. The system creates the user account.
5. User logs in using valid credentials.
6. The system creates an authenticated session.
7. User accesses the appropriate dashboard.

### Workflow 2: E-book Purchase

1. Student browses available e-books.
2. Student searches for an e-book.
3. Student views the selected e-book.
4. Student adds the e-book to the shopping cart.
5. Student reviews the cart.
6. Student completes the simulated checkout.
7. The system creates an order.
8. Student accesses the purchased e-book through the personal library.

### Workflow 3: Online Class Enrollment

1. Instructor creates an online class.
2. Student views available classes.
3. Student selects an upcoming class.
4. Student enrolls in the class.
5. Student checks in during the permitted attendance period.
6. The system records attendance.
7. Instructor can view attendance information.

## 9. Software Under Test (SUT)

The selected Software Under Test for the EC4206 Software Testing and Quality Assurance group assignment is LearnMore.lk.

The existing application source code will be used to perform software testing and quality evaluation.

The testing activities will focus on the following modules:

1. Authentication and user management.
2. E-book management.
3. Past paper management.
4. Live class management.
5. Shopping cart and order management.
6. Personal library.
7. Administration.

## 10. Reason for Selecting LearnMore.lk

LearnMore.lk was selected because it provides multiple functional modules and user workflows suitable for applying different software testing techniques.

The application includes:

- User authentication and role-based access control.
- Input validation.
- Database operations.
- Create, Read, Update, and Delete (CRUD) operations.
- Business logic involving class enrollment and attendance.
- Shopping cart and order processing.
- Different user permissions.
- Multiple application workflows.

These features provide opportunities to perform functional testing, black-box testing, white-box testing, unit testing, automation testing, security testing, and software quality evaluation.

## 11. Testing Scope

The project will evaluate the selected functionality of LearnMore.lk using the following testing activities:

- Software test planning.
- Software Testing Life Cycle (STLC).
- Functional test case design and execution.
- Equivalence Partitioning.
- Boundary Value Analysis.
- Decision Table Testing.
- Cyclomatic Complexity Analysis.
- Statement Coverage.
- Branch Coverage.
- Unit Testing using Vitest.
- Test-Driven Development (TDD).

Additional testing activities, including BDD, Selenium automation, performance testing, security testing, usability evaluation, defect tracking, and SonarQube analysis, will be performed as part of the complete group assignment.

## 12. Conclusion

LearnMore.lk provides a suitable existing software application for the EC4206 Software Testing and Quality Assurance group assignment.

Its multiple functional modules, user roles, validation rules, database operations, and business workflows provide an appropriate environment for applying software testing techniques.

The testing and quality assurance activities will help identify defects, evaluate software quality, measure code coverage, and recommend improvements to enhance the reliability, security, maintainability, and overall quality of the application.
