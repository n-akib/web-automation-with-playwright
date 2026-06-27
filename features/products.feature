Feature: Product search and filtering

  @smoke
  Scenario Outline: Search products using term
    Given I am on the home page
    When I navigate to the products page
    Then I should see the all products header
    When I search for product "<searchTerm>"
    Then I should see the searched products header
    And the first product card should contain text "<searchTerm>"

    Examples:
      | searchTerm  |
      | Blue Top    |
      | Men Tshirt  |

  @regression
  Scenario: Filter products using women dress category
    Given I am on the home page
    When I navigate to the products page
    And I open the women dress category
    Then the URL should contain "category_products"
    And I should see "Women - Dress Products"
