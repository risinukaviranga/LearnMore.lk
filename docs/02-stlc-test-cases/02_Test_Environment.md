# 02 – Test Environment
## LearnMore.lk – Software Testing & Quality Assurance Project

**Document ID:** LM-STLC-02  
**Project:** LearnMore.lk  
**Document Type:** Test Environment Document  
**Version:** 1.0  
**Status:** Draft  
**Related Documents:** `01_STLC_Process.md`, `02_Software_Test_Plan.md`

---

## 1. Introduction

### 1.1 Purpose

This document describes the hardware, software, database, browser, network and testing-tool requirements for the LearnMore.lk software testing environment.

It provides a common reference for preparing, configuring and verifying the environment used by the QA team. Recording the environment helps make test results repeatable and makes it easier to investigate defects.

### 1.2 Scope

This document covers the local development and testing environment used to test LearnMore.lk. It includes:

- Development computer and operating system.
- Application runtime and framework.
- Database and database connectivity.
- Browsers and display configurations.
- Testing and development tools.
- Test data and test accounts.
- Environment setup and readiness checks.
- Environment security and maintenance.

The exact versions and configuration values must be confirmed against the project repository and the computer used for each test run.

---

## 2. Environment Overview

The project uses a local testing environment during development and QA activities.

### 2.1 Environment Architecture

```text
QA Tester
   |
   v
Web Browser
   |
   v
LearnMore.lk Application
(Frontend / Backend)
   |
   v
Database Access Layer
(Prisma ORM, if configured)
   |
   v
PostgreSQL Database
```

The actual architecture must be checked against the current application implementation. The diagram represents the intended testing flow and should be updated if the application architecture differs.

### 2.2 Environment Type

| Environment | Purpose | Data |
|---|---|---|
| Local Development | Development and initial verification | Development data |
| Local QA / Test | Functional, integration and regression testing | Controlled test data |
| Staging (if available) | Pre-release verification | Non-production test data |
| Production | Live service for real users | Production data |

QA testing should use a dedicated test environment and must not modify production data.

---

## 3. Hardware Requirements

The following are recommended minimum working requirements for local development and browser-based testing. Record the actual computer specifications used by the team.

| Component | Recommended Configuration | Actual Configuration |
|---|---|---|
| Processor | Modern dual-core or better | To be recorded |
| RAM | 8 GB minimum; 16 GB recommended | To be recorded |
| Storage | 10 GB or more free space | To be recorded |
| Display | 1366 × 768 or higher | To be recorded |
| Network | Stable internet connection when required | To be recorded |

These are project recommendations, not mandatory application requirements.

---

## 4. Software Requirements

### 4.1 Operating System

| Item | Configuration |
|---|---|
| Operating System | Microsoft Windows 10 / Windows 11 |
| Environment | Local computer |
| Terminal | PowerShell or Windows Terminal |

Record the exact Windows edition and version for formal test evidence.

### 4.2 Development Environment

| Tool | Purpose | Version / Details |
|---|---|---|
| Visual Studio Code | Source-code editing and project management | Record installed version |
| Git | Source-code version control | Record installed version |
| GitHub | Repository hosting and collaboration | Project repository |
| Node.js | JavaScript runtime, if required by the project | Confirm from project setup |
| npm / package manager | Dependency installation and scripts | Confirm lockfile and project instructions |

### 4.3 Application Technology

The project documentation identifies the following technologies as the intended application stack. Confirm each item against `package.json`, configuration files and the current source code before treating it as a verified environment fact.

| Component | Documented Technology | Verification |
|---|---|---|
| Frontend framework | Next.js 14 | Check `package.json` |
| UI library | React 18 | Check `package.json` |
| Programming language | TypeScript | Check `tsconfig.json` and source files |
| Styling | Tailwind CSS | Check Tailwind configuration |
| Backend | Next.js server-side functionality / API routes | Inspect application structure |
| Database | PostgreSQL | Check database configuration |
| ORM | Prisma | Check `prisma` folder and dependencies |
| Validation | Zod | Check dependencies and schemas |
| Authentication | JWT / bcrypt (if implemented) | Inspect authentication code |

Do not assume that a listed technology is fully implemented merely because it appears in an earlier project plan.

---

## 5. Database Environment

### 5.1 Database Details

| Item | Configuration |
|---|---|
| Database Management System | PostgreSQL |
| Database Version | Record installed version |
| Database Name | Confirm from project configuration |
| Host | Localhost for local testing, if configured |
| Port | PostgreSQL default is 5432 unless changed |
| ORM | Prisma, if configured |
| Environment | Development / QA database |

The database name, username, password and connection string must be taken from the local environment configuration. Do not place credentials in this document or commit them to GitHub.

### 5.2 Database Preparation

Before testing:

1. Confirm that the PostgreSQL service is installed.
2. Confirm that the PostgreSQL service is running.
3. Verify that the intended test database exists.
4. Verify database connectivity using the project's approved method.
5. Confirm that the database schema matches the current application version.
6. Apply approved migrations where required.
7. Prepare controlled test records.
8. Verify that test data can be inserted, retrieved, updated and deleted as expected.

### 5.3 Database Verification

Example commands for a PostgreSQL installation on Windows:

```powershell
Get-Service *postgres*
```

To check whether the PostgreSQL client is available:

```powershell
psql --version
```

To connect, use the database details configured for the project:

```powershell
psql -h localhost -p 5432 -U <database_user> -d <database_name>
```

Replace the placeholders with the correct local test database details. Do not paste passwords into shared documentation or source control.

### 5.4 Database Safety

- Use a separate database for testing wherever possible.
- Do not run destructive test cases against production data.
- Use fictional test users and sample records.
- Back up important development data before destructive testing.
- Do not store passwords, tokens or personal data in test evidence.
- Restrict database access to authorised team members.

---

## 6. Browser and Device Environment

### 6.1 Supported Browsers for Testing

The following browsers are proposed for compatibility testing. Record the exact browser versions used during execution.

| Browser | Testing Purpose | Version |
|---|---|---|
| Google Chrome | Primary functional and UI testing | To be recorded |
| Microsoft Edge | Cross-browser testing | To be recorded |
| Mozilla Firefox | Cross-browser testing | To be recorded |

Safari testing should be included only if the project intends to support it and a suitable test device or environment is available.

### 6.2 Screen Sizes and Responsive Testing

The following viewport sizes are suggested for responsive UI checks:

| Device Category | Example Viewport |
|---|---|
| Desktop | 1920 × 1080 |
| Laptop | 1366 × 768 |
| Tablet | 768 × 1024 |
| Mobile | 390 × 844 |
| Small Mobile | 360 × 800 |

These are test viewport dimensions, not a claim that every physical device has been tested.

### 6.3 Browser Testing Activities

- Verify that pages load correctly.
- Check navigation links and menus.
- Check form layouts and validation messages.
- Verify that important content is not clipped.
- Check images, buttons and interactive elements.
- Verify responsive layouts at selected viewport sizes.
- Check browser console errors.
- Verify that key workflows behave consistently across selected browsers.

---

## 7. Testing Tools

The following tools may be used according to the testing activity and project requirements.

| Tool | Purpose | Use |
|---|---|---|
| Visual Studio Code | Code inspection and editing | Development and debugging |
| Git | Version control | Tracking code and document changes |
| GitHub | Repository management | Collaboration and evidence storage |
| Browser Developer Tools | Inspect UI, network and console activity | Functional and debugging support |
| Selenium | Browser automation | Automated UI testing |
| Cucumber | Behaviour-Driven Development | Organising executable scenarios, if configured |
| Gherkin | Behaviour scenario syntax | Writing Given–When–Then scenarios |
| Apache JMeter | Load and performance testing | Performance evaluation |
| SonarQube | Static code quality analysis | Code quality review, if configured |
| PostgreSQL tools | Database inspection | Data verification |
| Prisma CLI | Schema and migration operations, if Prisma is used | Database development support |

Tool availability and successful configuration must be confirmed before testing begins.

---

## 8. Application Setup Procedure

Follow the repository's README and project-specific setup instructions first. The following is a general local setup sequence for a Node.js application and should be adjusted to match the actual project.

### 8.1 Obtain the Source Code

Clone the project repository or open the existing local repository.

```powershell
git clone <repository-url>
cd <project-folder>
```

If the repository is already available locally, open the correct project folder in Visual Studio Code.

### 8.2 Install Dependencies

Use the package manager and lockfile supplied by the project.

For an npm project:

```powershell
npm install
```

If the project uses `npm ci` and has a valid `package-lock.json`, prefer the repository's documented clean-install procedure.

### 8.3 Configure Environment Variables

- Review the example environment file supplied by the project.
- Create the required local environment file.
- Configure the test database connection and other required settings.
- Keep secrets in local environment files or an approved secret manager.
- Ensure secret files are excluded from Git using `.gitignore`.

Never publish actual database passwords, JWT secrets, API keys or other credentials in this document or in GitHub.

### 8.4 Prepare the Database

If the project uses Prisma, follow its migration and generation instructions. For example:

```powershell
npx prisma generate
npx prisma migrate status
```

Apply migrations only after confirming the target is the intended development or test database and following the project's setup instructions.

### 8.5 Start the Application

Use the start command defined in `package.json`. For a typical Next.js development setup:

```powershell
npm run dev
```

Open the local URL printed in the terminal, commonly:

```text
http://localhost:3000
```

The port may differ if it is already in use or has been configured differently.

---

## 9. Test Data and Test Accounts

### 9.1 Test Data Requirements

Prepare fictional data for the application modules being tested.

| Data Category | Example Test Data |
|---|---|
| User account | Fictional name and test email |
| Login credentials | Dedicated test account credentials |
| User roles | Roles actually supported by the application |
| E-books | Sample resource records |
| Past papers | Sample examination paper records |
| Shopping cart | Sample products or learning resources |
| Orders | Test orders using non-production data |
| Forms | Valid, invalid, empty and boundary-value inputs |

### 9.2 Test Account Management

- Create dedicated test accounts for each role that exists.
- Use fictional identities and non-personal test email addresses.
- Record account purpose, role and status in a controlled test-data register.
- Store credentials securely and separately from GitHub documentation.
- Disable or remove temporary test accounts when no longer required.

Do not include real user credentials in screenshots, spreadsheets, issue reports or repository files.

---

## 10. Environment Readiness Checklist

Complete this checklist before formal test execution.

| No. | Readiness Item | Status |
|---|---|---|
| 1 | Correct project repository and branch are available | Pending |
| 2 | Application dependencies are installed | Pending |
| 3 | Required runtime is installed | Pending |
| 4 | Required environment variables are configured | Pending |
| 5 | PostgreSQL service is running | Pending |
| 6 | Correct test database is available | Pending |
| 7 | Database schema and migrations are verified | Pending |
| 8 | Application starts successfully | Pending |
| 9 | Login page or initial route is accessible | Pending |
| 10 | Test accounts and sample data are prepared | Pending |
| 11 | Required browsers are available | Pending |
| 12 | Testing tools are available as required | Pending |
| 13 | Test data is separate from production data | Pending |
| 14 | Smoke test has been completed | Pending |

**Status definitions:** Pending, Pass, Fail, Blocked, Not Applicable.

The checklist must be updated with actual results and evidence. Do not mark an item Pass until it has been verified.

---

## 11. Smoke Testing

A smoke test is a short set of checks used to confirm that the application and its essential services are ready for more detailed testing.

Suggested smoke checks:

1. The application starts without a fatal error.
2. The home page or initial route loads.
3. The login page is accessible.
4. A designated test account can log in, if authentication is available.
5. The database connection works.
6. A basic read operation succeeds.
7. No blocking browser console or server error is observed during the checks.

Record the date, application version, environment, tester and outcome of each smoke test.

---

## 12. Environment Maintenance and Security

- Keep development and test environments consistent where practical.
- Record changes to runtime, framework, database and browser versions.
- Use Git to identify the source-code version used for each test cycle.
- Refresh test data when necessary.
- Protect environment files and credentials.
- Use least-privilege access for test accounts and databases.
- Do not expose production data in local testing.
- Record environment failures that may affect test results.
- Re-run readiness checks after significant configuration changes.

---

## 13. Environment Information Record

Complete this section before formal testing.

| Information | Recorded Value |
|---|---|
| Test Environment | Local QA / Other: __________ |
| Tester | To be recorded |
| Test Date | To be recorded |
| Operating System and Version | To be recorded |
| Node.js Version | To be recorded, if applicable |
| Package Manager Version | To be recorded |
| Application Version / Git Commit | To be recorded |
| Browser and Version | To be recorded |
| PostgreSQL Version | To be recorded |
| Database Name (no credentials) | To be recorded |
| Application URL | To be recorded |
| Testing Tools and Versions | To be recorded |

---

## 14. Conclusion

This document defines the environment requirements and preparation procedures for testing LearnMore.lk.

A correctly configured and documented test environment helps the QA team execute test cases consistently, investigate defects accurately and produce reliable testing evidence.

The environment details, versions and readiness statuses must be updated using the actual project configuration before formal test execution.

---

## 15. References

1. LearnMore.lk – `01_STLC_Process.md`.
2. LearnMore.lk – `02_Software_Test_Plan.md`.
3. Official Node.js documentation: https://nodejs.org/docs/
4. PostgreSQL documentation: https://www.postgresql.org/docs/
5. Next.js documentation: https://nextjs.org/docs
6. Prisma documentation: https://www.prisma.io/docs
7. Selenium documentation: https://www.selenium.dev/documentation/
8. Apache JMeter documentation: https://jmeter.apache.org/usermanual/

---

**Document End**  
**Project:** LearnMore.lk  
**Document:** `02_Test_Environment.md`  
**Version:** 1.0
