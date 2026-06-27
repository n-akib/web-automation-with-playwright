Feature: Cart and checkout

  @regression
  Scenario: Add a product to cart and complete checkout
    Given I am logged in with valid credentials
    When I navigate to the products page
    And I open product details for "Blue Top"
    Then I should see the product information
    When I set the quantity to 2
    And I add the product to the cart
    Then I should see the product added modal
    When I click the view cart link
    Then I should see the cart table
    And the cart should contain 1 row
    When I proceed to checkout
    Then I should see address details and order review headings
    When I place the order with comments
    And I complete the payment
    Then I should see the order success message

  @regression
  Scenario: Handle contact form upload and success alert
    Given I am on the home page
    When I navigate to the contact us page
    Then I should see the Get In Touch header
    When I submit the contact form with sample file upload
    Then I should see the success alert message "Success!"
