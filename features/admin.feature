@ui
Feature: OrangeHRM Admin User Management

  Scenario: Add and Delete User in Admin Module
    Given I am logged into OrangeHRM as Admin
    When I navigate to the Admin tab
    And I capture the current number of records
    And I add a new user in the Admin module
    Then the number of records should increase by 1
    When I search for the newly created user
    And I delete the newly created user
    Then the number of records should return to the original value
