# 1. INTRODUCTION

## 1.1 Background of LearnMore.lk

LearnMore.lk is a web-based Learning Management System (LMS) developed to provide an online educational platform for students, instructors, and administrators. The system is designed to support educational activities by providing facilities for managing online classes, educational past papers, e-books, student enrollment, and purchasing activities.

The application allows instructors to schedule live online classes, publish educational past papers, and sell e-books. Students can browse educational resources, enroll in available online classes, download past papers, purchase e-books, and access purchased e-books through their personal online library.

The system also provides administrative facilities for managing users, user roles, and order statuses.

LearnMore.lk was originally developed as a web application development mini project. For this Software Testing and Quality Assurance assignment (EC4206), the existing application has been selected as the Software Under Test (SUT) to evaluate its functionality, reliability, security, and overall software quality.

The application is developed using modern web technologies, including Next.js, React, TypeScript, PostgreSQL, Prisma ORM, Tailwind CSS, and Zod validation.

## 1.2 Problem Statement

Web-based educational applications handle different types of user activities, educational resources, personal information, and database transactions. Therefore, errors in these systems may negatively affect the user experience, data accuracy, system functionality, and security.

LearnMore.lk contains several interconnected functional modules, including user authentication, e-book management, past paper management, live class scheduling, student enrollment, attendance management, shopping cart operations, and order processing.

Each module contains different business rules, input validation requirements, database interactions, and user access permissions. Incorrect implementation or unexpected behaviour in these functionalities may result in software defects, unauthorized access, incorrect data processing, or failure of important user operations.

Therefore, a systematic software testing and quality assurance approach is necessary to identify potential defects, verify functional correctness, evaluate selected software quality characteristics, and recommend improvements to the existing application.

This project addresses these requirements by applying appropriate software testing methodologies and quality assurance techniques to the LearnMore.lk application.

## 1.3 Project Objectives

The main objective of this project is to evaluate and improve the software quality of the existing LearnMore.lk Learning Management System by applying the concepts and techniques covered in the EC4206 Software Testing and Quality Assurance module.

The specific objectives are:

1. To understand the existing LearnMore.lk application, its functional modules, system requirements, and user workflows.

2. To define the scope, objectives, resources, schedule, and approach of the software testing activities.

3. To prepare a structured Software Test Plan and map the Software Testing Life Cycle (STLC) phases.

4. To design and execute functional test cases to evaluate the correctness of the application's main functionalities.

5. To apply black-box testing techniques, including Equivalence Partitioning, Boundary Value Analysis, and Decision Table Testing.

6. To apply white-box testing techniques by analysing source code, calculating Cyclomatic Complexity, and evaluating statement and branch coverage.

7. To implement unit tests using an appropriate testing framework and demonstrate the Test-Driven Development (TDD) approach.

8. To collaborate through Git and GitHub for source code management, testing documentation, and group project development.

9. To identify, document, and analyse software defects discovered during testing activities.

10. To evaluate selected software quality characteristics and recommend improvements based on the testing and analysis results.

## 1.4 Software Under Test (SUT)

The selected Software Under Test for this assignment is LearnMore.lk, an existing web-based Learning Management System.

The project uses the existing application's source code and a locally configured test environment to conduct software testing and quality evaluation.

The application consists of multiple functional modules and supports three main user roles: Student, Instructor, and Administrator.

The main technologies used in the application are:

| Component | Technology |
|---|---|
| Frontend Framework | Next.js 14 |
| User Interface Library | React 18 |
| Programming Language | TypeScript |
| Styling Framework | Tailwind CSS |
| Backend Functionality | Next.js Server Actions |
| Database | PostgreSQL |
| Object Relational Mapper | Prisma ORM |
| Input Validation | Zod |
| Authentication | JWT using jose |
| Password Hashing | bcryptjs |
| Version Control | Git and GitHub |

The application uses PostgreSQL to store information about users, classes, enrollments, past papers, e-books, shopping cart items, orders, and order items.

The existing source code will be examined to identify suitable functions, business rules, input fields, and application workflows for testing.

## 1.5 System Users

LearnMore.lk supports three main categories of users.

### 1.5.1 Students

Students are the primary users of the educational facilities provided by the application.

The main activities available to students include:

- Registering new accounts and logging into the system.
- Browsing available educational e-books.
- Searching and filtering e-books.
- Viewing available past papers.
- Filtering past papers by subject, grade, year, and term.
- Browsing upcoming online classes.
- Enrolling in available online classes.
- Checking in for enrolled classes during the permitted attendance period.
- Adding e-books to the shopping cart.
- Removing items from the shopping cart.
- Completing the simulated checkout process.
- Viewing order history.
- Accessing purchased e-books through the personal library.

### 1.5.2 Instructors

Instructors are responsible for managing educational resources and online classes.

The main activities available to instructors include:

- Logging into the system.
- Creating and managing e-books.
- Publishing educational past papers.
- Editing and deleting their own educational content.
- Scheduling online classes.
- Updating class information.
- Managing their own online class information.
- Viewing student enrollment information.
- Viewing attendance information for their classes.

### 1.5.3 Administrators

Administrators are responsible for selected administrative operations within the application.

The main administrative activities include:

- Viewing registered users.
- Managing user roles.
- Updating user roles.
- Managing order statuses.
- Performing authorized administrative operations.

## 1.6 Main Functional Modules

LearnMore.lk contains the following main functional modules.

### 1.6.1 User Authentication and Management Module

This module handles user registration, login, logout, and authentication.

It includes:

- User registration.
- Email and password validation.
- Password hashing.
- User authentication.
- JWT-based session management.
- Role-based authorization.

### 1.6.2 E-book Management Module

This module allows instructors to publish and manage educational e-books.

It includes:

- Creating e-books.
- Viewing e-book listings.
- Searching e-books by title and author.
- Filtering e-books by subject.
- Sorting e-books.
- Editing existing e-books.
- Deleting eligible e-books.
- Preventing deletion of e-books that have already been purchased.

### 1.6.3 Past Paper Management Module

This module provides facilities for managing educational past papers.

It includes:

- Publishing past papers.
- Viewing past paper listings.
- Searching and filtering past papers.
- Filtering by subject, grade, year, and term.
- Sorting and pagination.
- Managing past paper information.
- Supporting free and premium past papers.
- Providing watermarked paper previews.

### 1.6.4 Live Class Management Module

This module manages online classes and student enrollment.

It includes:

- Creating online classes.
- Updating class information.
- Deleting classes.
- Viewing upcoming and past classes.
- Filtering classes by subject and grade.
- Allowing students to enroll in classes.
- Managing student enrollment.
- Recording student attendance.
- Viewing class attendance information.

### 1.6.5 Shopping Cart and Order Management Module

This module manages e-book shopping and simulated purchasing activities.

It includes:

- Adding e-books to the shopping cart.
- Removing items from the shopping cart.
- Viewing cart contents.
- Calculating order totals.
- Completing the simulated checkout process.
- Creating orders and order items.
- Viewing order history and receipts.
- Allowing administrators to update order statuses.

**Note:** The current application implements a simulated checkout process representing payment methods such as PayHere, Stripe, and PayPal. It does not implement actual payment gateway processing.

### 1.6.6 Personal Library Module

This module provides students with access to their purchased e-books.

It includes:

- Viewing purchased e-books.
- Accessing purchased e-book content.
- Reading e-books through an in-application PDF reader.
- Displaying buyer-specific watermarks.

### 1.6.7 Administration Module

This module provides administrative functions for managing the application.

It includes:

- Viewing registered users.
- Updating user roles.
- Managing order statuses.
- Performing authorized administrative operations.

## 1.7 Project Scope

The scope of this Software Testing and Quality Assurance project is to evaluate the existing LearnMore.lk application by applying appropriate software testing techniques and quality assurance practices.

The testing activities will focus on the following functional areas:

1. User registration, login, logout, and authentication.
2. Role-based access control and user management.
3. E-book management and validation.
4. Past paper management and validation.
5. Live class scheduling and management.
6. Student enrollment and attendance recording.
7. Shopping cart operations and simulated checkout.
8. Order management and personal library access.
9. Administrative operations.

The project will apply the following testing and quality assurance activities:

- Software Test Planning.
- Software Testing Life Cycle (STLC).
- Functional Test Case Design and Execution.
- Equivalence Partitioning.
- Boundary Value Analysis.
- Decision Table Testing.
- White-Box Testing.
- Cyclomatic Complexity Analysis.
- Statement Coverage.
- Branch Coverage.
- Unit Testing.
- Test-Driven Development (TDD).
- Defect Identification and Documentation.
- Software Quality Evaluation.

Additional activities, including Behaviour-Driven Development (BDD), Selenium test automation, Continuous Integration and Continuous Delivery (CI/CD), performance testing, security testing, usability evaluation, defect tracking, and SonarQube analysis, will be conducted as part of the overall group assignment.

The testing will be performed using a controlled development and test environment. Real financial transactions and production payment gateway processing are excluded from the project scope.

## 1.8 Conclusion

LearnMore.lk provides a suitable existing software application for the EC4206 Software Testing and Quality Assurance group assignment because it contains multiple functional modules, user roles, database operations, input validation mechanisms, and interconnected business workflows.

The project will use systematic software testing techniques to evaluate the application's functional correctness, identify potential defects, analyse selected code structures, measure test coverage, and assess relevant software quality characteristics.

The findings obtained from the testing activities will be used to document the current quality of the application and recommend appropriate improvements to enhance its reliability, security, maintainability, and overall software quality.
