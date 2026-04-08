import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@world/world';
import { CreateNewPet } from '@api/payloads/createNewPet';
import { PetRequest, PetResponse } from '@api/models/pet.model';

// ================= GIVEN =================

Given('I create a new pet', async function (this: CustomWorld) {
    const pet: PetRequest = CreateNewPet.createPet();

    this.petId = pet.id!;
    this.apiResponse = await this.petService.createPet(pet);
    this.createdPet = this.apiResponse.body;
});

// ================= WHEN =================

When('I fetch the pet by id', async function (this: CustomWorld) {
    this.apiResponse = await this.petService.getPetById(this.petId);
});

When('I update the pet name to {string}',
    async function (this: CustomWorld, name: string) {
        const updatedPet: PetRequest = CreateNewPet.createPet({
            id: this.petId,
            name
        });

        this.apiResponse = await this.petService.updatePet(updatedPet);
    }
);

When('I delete the pet', async function (this: CustomWorld) {
    this.apiResponse = await this.petService.deletePet(this.petId);
});

When('I fetch pet with invalid id', async function (this: CustomWorld) {
    this.apiResponse = await this.petService.getPetById(-1);
});

// ================= THEN =================
Then('response status should be {int}',
    function (this: CustomWorld, expected: number) {
        expect(this.apiResponse.status).toBe(expected);
    }
);

Then('response should contain valid pet data',
    function (this: CustomWorld) {
        const body: PetResponse = this.apiResponse.body;

        expect(body.id).toBeTruthy();
        expect(body.name).toBeTruthy();
        expect(body.photoUrls?.length).toBeGreaterThan(0);
    }
);
Then('fetched pet should match created pet',
    function (this: CustomWorld) {
        const fetched: PetResponse = this.apiResponse.body;
        const created: PetResponse = this.createdPet;

        expect(fetched.id).toBe(created.id);
        expect(fetched.name).toBe(created.name);
        expect(fetched.status).toBe(created.status);
    }
);

// Update validation
Then('response should reflect updated name {string}',
    function (this: CustomWorld, name: string) {
        const body: PetResponse = this.apiResponse.body;

        expect(body.name).toBe(name);
    }
);