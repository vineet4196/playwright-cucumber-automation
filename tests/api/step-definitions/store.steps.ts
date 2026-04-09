import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@world/world';
import { CreateNewPetOrder } from '@api/payloads/createOrder';
import { OrderRequest, OrderResponse } from '@api/models/store.model';

// ================= GIVEN =================

Given('I place a new pet order', async function (this: CustomWorld) {
  const order: OrderRequest = CreateNewPetOrder.createOrder();

  this.orderId = order.id!;
  this.apiResponse = await this.storeService.placeOrder(order);
  this.createdOrder = this.apiResponse.body;
});

// ================= WHEN =================

When('I fetch the order by id', async function (this: CustomWorld) {
  this.apiResponse = await this.storeService.getOrderById(this.orderId);
});

When('I delete the order', async function (this: CustomWorld) {
  this.apiResponse = await this.storeService.deleteOrder(this.orderId);
});

// ================= THEN =================

// Structure validation
Then('response should contain valid order data', function (this: CustomWorld) {
  const body: OrderResponse = this.apiResponse.body;

  expect(body.id).toBeTruthy();
  expect(body.petId).toBeTruthy();
  expect(body.quantity).toBeGreaterThan(0);
  expect(body.status).toBeTruthy();
});

// GET vs POST validation
Then('fetched order should match created order', function (this: CustomWorld) {
  const fetched: OrderResponse = this.apiResponse.body;
  const created: OrderResponse = this.createdOrder;

  expect(fetched.id).toBe(created.id);
  expect(fetched.petId).toBe(created.petId);
  expect(fetched.status).toBe(created.status);
});