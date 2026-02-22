import {
    IAuthenticateGeneric,
    ICredentialType,
    INodeProperties,
} from 'n8n-workflow';

export class BriaAIApi implements ICredentialType {
    name = 'briaAIApi';
    displayName = 'Bria AI API';
    documentationUrl = 'https://bria.ai';
    properties: INodeProperties[] = [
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

    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            headers: {
                api_token: '={{$credentials.api_token}}',
            },
        },
    };
}
