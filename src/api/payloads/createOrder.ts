import { OrderRequest } from '@api/models/store.model';

export class CreateNewPetOrder {
  static createOrder(overrides?: Partial<OrderRequest>): OrderRequest {
    return {
      id: Date.now(),
      petId: 1,
      quantity: 1,
      shipDate: new Date().toISOString(),
      status: 'placed',
      complete: true,

      ...overrides
    };
  }
}