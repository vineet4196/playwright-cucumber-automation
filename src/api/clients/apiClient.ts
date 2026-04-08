import { APIRequestContext } from '@playwright/test';
import { ApiResponse } from '@api/models/apiResponse.model';

export class ApiClient {
    constructor(
        private readonly request: APIRequestContext,
        private readonly log?: (type: 'REQUEST' | 'RESPONSE', data: any) => void
    ) { }

    /**
     * 
     * @param method GET, POST, PUT, DELETE
     * @param url endpoint URL
     * @param options request options
     * @returns response wrapped in ApiResponse
     */

    private async sendRequest<T>(method: string,
        url: string,
        options?: {
            queryParams?: Record<string, any>;
            body?: any;
            headers?: Record<string, string>;
        }
    ): Promise<ApiResponse<T>> {

        // Request information. Logging in case of api failures for better debugging
        this.log?.('REQUEST', {
            message: `Sending ${method} request to ${url}`,
            ...options
        });


        const response = await this.request.fetch(url, {
            method,
            params: options?.queryParams,
            data: options?.body,
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers
            }
        });

        let responseBody: any;
        try {
            responseBody = await response.json();
        } catch {
            responseBody = await response.text();
        }

        // response information. Logging in case of api failures for better debugging
        this.log?.('RESPONSE', {
            status: response.status(),
            headers: Object.fromEntries(Object.entries(response.headers())),
            body: responseBody
        });


        return {
            status: response.status(),
            headers: Object.fromEntries(Object.entries(response.headers())),
            body: responseBody as T
        };
    }

    /*  HTTP METHODS */
    async get<T>(url: string, queryParams?: Record<string, any>) {
        return this.sendRequest<T>('GET', url, { queryParams });
    }

    async post<T>(url: string, body: any) {
        return this.sendRequest<T>('POST', url, { body });
    }

    async put<T>(url: string, body: any) {
        return this.sendRequest<T>('PUT', url, { body });
    }

    async delete<T>(url: string) {
        return this.sendRequest<T>('DELETE', url);
    }
}