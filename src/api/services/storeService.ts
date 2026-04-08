import { ApiClient } from '@api/clients/apiClient';
import { OrderRequest, OrderResponse } from '@api/models/store.model';
import { orderEndpoints } from '@api/endpoints/store';

export class StoreService {
    constructor(private readonly client: ApiClient) {}

  // ================= POST =================

    placeOrder(data: OrderRequest) {
      console.log(`Creating order with id: ${data.id} and petId: ${data.petId}`);
      return this.client.post<OrderResponse>(orderEndpoints.order, data);
    }

  // ================= GET =================

 getOrderById(orderId: number) {
    return this.client.get<OrderResponse>(orderEndpoints.orderById(orderId));
  }

  // ================= DELETE =================

  deleteOrder(orderId: number) {
    return this.client.delete(orderEndpoints.orderById(orderId));
  }
}