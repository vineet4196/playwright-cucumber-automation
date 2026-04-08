@api @store
Feature: Pet store order management via API

  Scenario: Verify that a pet order can be placed, retrieved, and deleted successfully

    Given I place a new pet order
    Then response status should be 200
    And response should contain valid order data

    When I fetch the order by id
    Then response status should be 200
    And fetched order should match created order

    When I delete the order
    Then response status should be 200

    When I fetch the order by id
    Then response status should be 404