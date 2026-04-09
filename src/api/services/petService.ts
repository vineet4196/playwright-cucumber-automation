import { ApiClient } from '@api/clients/apiClient';
import { petEndpoints } from '@api/endpoints/pet';
import { PetRequest, PetResponse } from '@api/models/pet.model';


export class PetService {
  constructor(private readonly client: ApiClient) {}

  createPet(data: PetRequest) {
    console.log(`Creating pet with id: ${data.id} and name: ${data.name}`);
    return this.client.post<PetResponse>(petEndpoints.pet, data);
  }

  getPetById(id: number) {
    return this.client.get<PetResponse>(petEndpoints.petById(id));
  }

  updatePet(data: PetRequest) {
    return this.client.put<PetResponse>(petEndpoints.pet, data);
  }

  deletePet(id: number) {
    return this.client.delete(petEndpoints.petById(id));
  }
}