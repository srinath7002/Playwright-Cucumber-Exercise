Feature: Product Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  # Create a datatable to validate the Price (high to low) and Price (low to high) sort options (top-right) using a Scenario Outline
  Scenario Outline: Validate product sort by price <sort>
    When I will login as 'standard_user'
    When I sort the items by '<sort>'
    Then all 6 items should be sorted correctly by price
    Examples:
      | sort                |
      | Price (high to low) |
      | Price (low to high) |
