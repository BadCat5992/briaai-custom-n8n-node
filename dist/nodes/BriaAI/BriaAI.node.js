"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriaAI = void 0;
class BriaAI {
    constructor() {
        this.description = {
            displayName: 'Bria AI',
            name: 'briaAI',
            icon: 'file:briaai.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Consume Bria AI API',
            defaults: {
                name: 'Bria AI',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'briaAIApi',
                    required: true,
                },
            ],
            requestDefaults: {
                baseURL: 'https://engine.prod.bria-api.com',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            },
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'Image',
                            value: 'image',
                        },
                    ],
                    default: 'image',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                        },
                    },
                    options: [
                        {
                            name: 'Check Status',
                            value: 'checkStatus',
                            description: 'Check the status of an image generation/edit',
                            action: 'Check status',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '={{$parameter["status_url"]}}',
                                },
                            },
                        },
                        {
                            name: 'Custom API Call',
                            value: 'customApi',
                            description: 'Make a custom API call',
                            action: 'Make a custom API call',
                        },
                        {
                            name: 'Download Image',
                            value: 'downloadImage',
                            description: 'Download an image',
                            action: 'Download an image',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '={{$parameter["image_url_to_download"]}}',
                                    encoding: 'arraybuffer',
                                },
                            },
                        },
                        {
                            name: 'Edit Image (FIBO)',
                            value: 'edit',
                            description: 'Edit an image using natural language instructions',
                            action: 'Edit an image using text',
                            routing: {
                                request: {
                                    method: 'POST',
                                    url: '/v2/image/edit',
                                },
                            },
                        },
                    ],
                    default: 'edit',
                },
                {
                    displayName: 'Method',
                    name: 'method',
                    type: 'options',
                    options: [
                        { name: 'GET', value: 'GET' },
                        { name: 'POST', value: 'POST' },
                        { name: 'PUT', value: 'PUT' },
                        { name: 'DELETE', value: 'DELETE' },
                    ],
                    default: 'GET',
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['customApi'],
                        },
                    },
                    description: 'The HTTP method for the custom API call',
                },
                {
                    displayName: 'URL/Path',
                    name: 'customUrl',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['customApi'],
                        },
                    },
                    description: 'The endpoint path (e.g. /v2/image/edit) or full URL',
                    routing: {
                        request: {
                            // @ts-ignore
                            method: '={{$parameter["method"]}}',
                            url: '={{$parameter["customUrl"]}}',
                        },
                    },
                },
                {
                    displayName: 'Body Parameters (JSON)',
                    name: 'bodyParametersJson',
                    type: 'json',
                    default: '',
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['customApi'],
                            method: ['POST', 'PUT'],
                        },
                    },
                    description: 'The JSON body to send with the request',
                    routing: {
                        send: {
                            type: 'body',
                            property: '=',
                        },
                    },
                },
                {
                    displayName: 'Status URL',
                    name: 'status_url',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['checkStatus'],
                        },
                    },
                    description: 'The URL to check the status of the job (returns JSON)',
                },
                {
                    displayName: 'Final Image URL',
                    name: 'image_url_to_download',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['downloadImage'],
                        },
                    },
                    description: 'The URL of the actual image file to download (usually found in the status JSON)',
                },
                {
                    displayName: 'Image URL',
                    name: 'image_url',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['edit'],
                        },
                    },
                    description: 'The URL of the image to edit. Alternatively, you can pass a base64 encoded string.',
                    routing: {
                        send: {
                            type: 'body',
                            property: 'images[0]',
                        },
                    },
                },
                {
                    displayName: 'Instruction',
                    name: 'instruction',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['edit'],
                        },
                    },
                    description: 'The text prompt or instruction (e.g. "make it look vintage")',
                    routing: {
                        send: {
                            type: 'body',
                            property: 'instruction',
                        },
                    },
                },
                {
                    displayName: 'Additional Fields',
                    name: 'additionalFields',
                    type: 'collection',
                    placeholder: 'Add Field',
                    default: {},
                    displayOptions: {
                        show: {
                            resource: ['image'],
                            operation: ['edit'],
                        },
                    },
                    options: [
                        {
                            displayName: 'Mask URL',
                            name: 'mask_url',
                            type: 'string',
                            default: '',
                            description: 'Optional mask URL for targeted areas',
                            routing: {
                                send: {
                                    type: 'body',
                                    property: 'mask_url',
                                },
                            },
                        },
                    ],
                },
            ],
        };
    }
}
exports.BriaAI = BriaAI;
