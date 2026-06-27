Feature: User Authentication

  @smoke
  Scenario: Successful login with valid credentials
    Given I am on the home page
    When I navigate to the login page
    And I enter valid email and password
    Then I should see the logged in user label contains "Logged in as"
    And the URL should contain "/"

  @regression
  Scenario: Login with invalid credentials
    Given I am on the home page
    When I navigate to the login page
    And I enter invalid email and password
    Then I should see an error message

  @regression
  Scenario: Register a new user and logout
    Given I am on the home page
    When I navigate to the login page
    And I register a new user with name "Test User"
    Then I should see the user is logged in
    When I logout
    Then I should be redirected to the login page
