Feature: Dynamics 365 - Customer Service Hub

  # Smoke scenario: land on the Customer Service Hub dashboard and verify
  # the dashboard title is visible (Tier 1 Dashboard).
  @smoke
  Scenario: Open Customer Service Hub and see Tier 1 Dashboard
    Given I open Dynamics 365
    Then I should see the Tier 1 Dashboard

  # Smoke scenario: click the left-nav Accounts link and verify the
  # Accounts view shows "My Active Accounts".
  @smoke
  Scenario: Navigate to Accounts and see My Active Accounts
    Given I open Dynamics 365
    When I click the Accounts link
    Then I should see My Active Accounts
