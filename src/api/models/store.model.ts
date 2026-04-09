export interface OrderRequest {
  id?: number;
  petId: number;
  quantity: number;
  shipDate: string; // ISO date-time
  status: 'placed' | 'approved' | 'delivered';
  complete: boolean;
}


export interface OrderResponse {
  id: number;
  petId: number;
  quantity: number;
  shipDate: string;
  status: 'placed' | 'approved' | 'delivered';
  complete: boolean;
}