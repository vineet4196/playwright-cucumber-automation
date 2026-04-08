import { setWorldConstructor, World } from '@cucumber/cucumber';
import { request, APIRequestContext } from '@playwright/test';
import { ApiClient } from '@api/clients/apiClient';
import { PetService } from '@api/services/petService';
import { ApiResponse } from '@api/models/apiResponse.model';
import { PetResponse } from '@api/models/pet.model';
import { config } from '@utils/env';
import { OrderResponse } from '@api/models/store.model';
import { StoreService } from '@api/services/storeService';

export interface ApiLog {
    type: 'REQUEST' | 'RESPONSE';
    data: any;
}

export class CustomWorld extends World {
    apiContext!: APIRequestContext;
    apiLogs: ApiLog[] = [];

    apiClient!: ApiClient;

    // Services
    petService!: PetService;
    storeService!: any; // Placeholder for StoreService, can be implemented similarly to PetService

    apiResponse!: ApiResponse<any>;

    // pet related
    petId!: number;
    createdPet!: PetResponse;

    // Store related
    orderId!: number;
    createdOrder!: OrderResponse;


    async init() {
        this.apiContext = await request.newContext({ baseURL: config.apiBaseUrl ?? 'https://petstore.swagger.io/' });

        this.apiClient = new ApiClient(
            this.apiContext,
            (type: 'REQUEST' | 'RESPONSE', data: any) => {
                this.apiLogs.push({ type, data });
            }
        );

        // Initialize api services
        this.petService = new PetService(this.apiClient);
        this.storeService = new StoreService(this.apiClient);
    }
}

setWorldConstructor(CustomWorld);