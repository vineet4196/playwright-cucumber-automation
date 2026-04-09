@api @pet
Feature: Pet API CRUD operations

    Scenario: Verify that a pet can be created, retrieved, updated, and deleted successfully

        Given I create a new pet
        Then response status should be 200
        And response should contain valid pet data

        When I fetch the pet by id
        Then response status should be 200
        And fetched pet should match created pet

        When I update the pet name to "UpdatedDog"
        Then response status should be 200
        And response should reflect updated name "UpdatedDog"

        When I delete the pet
        Then response status should be 200

        When I fetch the pet by id
        Then response status should be 404


    Scenario: Verify that fetching a pet with an invalid id returns 404 not found error

        When I fetch pet with invalid id
        Then response status should be 404