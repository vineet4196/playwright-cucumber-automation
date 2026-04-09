import { PetRequest } from '@api/models/pet.model';

export class CreateNewPet {
  static createPet(overrides?: Partial<PetRequest>): PetRequest {
    return {
      id: Date.now(),

      category: {
        id: 1,
        name: 'Dogs'
      },

      name: `Dog-${Date.now()}`,

      photoUrls: [
        'https://images.unsplash.com/photo-1558788353-f76d92427f16',
        'https://images.unsplash.com/photo-1561037404-61cd46aa615b'
      ],

      tags: [
        { id: 1, name: 'friendly' },
        { id: 2, name: 'cute' }
      ],

      status: 'available',

      ...overrides
    };
  }
}