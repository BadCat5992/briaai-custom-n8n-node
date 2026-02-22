"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriaAIApi = void 0;
class BriaAIApi {
    constructor() {
        this.name = 'briaAIApi';
        this.displayName = 'Bria AI API';
        this.documentationUrl = 'https://bria.ai';
        this.properties = [
            {
                displayName: 'API Token',
                name: 'api_token',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    api_token: '={{$credentials.api_token}}',
                },
            },
        };
    }
}
exports.BriaAIApi = BriaAIApi;
