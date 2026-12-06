
Feature: User Login
  As a registered LearnMore.lk user
  I want to log in to my account
  So that I can access the system according to my role

  Background:
    Given the LearnMore.lk application is running

  Scenario: Successful student login
    Given I am on the login page
    When I enter email "student@learnmore.lk"
    And I enter password "Student@123"
    And I click the login button
    Then I should be logged in successfully
    And I should be redirected to my dashboard

  Scenario: Successful instructor login
    Given I am on the login page
    When I enter email "teacher@learnmore.lk"
    And I enter password "Teacher@123"
    And I click the login button
    Then I should be logged in successfully
    And I should be redirected to my dashboard

  Scenario: Login with an incorrect password
    Given I am on the login page
    When I enter email "student@learnmore.lk"
    And I enter password "WrongPassword123"
    And I click the login button
    Then I should see a login error
    And I should remain on the login page

  Scenario: Login with an unregistered email
    Given I am on the login page
    When I enter email "unknown@example.com"
    And I enter password "Password123"
    And I click the login button
    Then I should see a login error
    And I should remain on the login page

  Scenario: Login with empty fields
    Given I am on the login page
    When I leave the email and password fields empty
    And I click the login button
    Then the required field validation should be displayed
    And I should not be logged in
