"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriaAIAutoDownloader = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class BriaAIAutoDownloader {
    constructor() {
        this.description = {
            displayName: 'Bria AI Edit & Auto Download',
            name: 'briaAIAutoDownloader',
            icon: 'file:briaai.svg',
            group: ['transform'],
            version: 1,
            description: 'Autonomously executes Bria AI operations, polls the status, and downloads the generated image',
            defaults: {
                name: 'Bria AI Edit & Auto Download',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'briaAIApi',
                    required: true,
                },
            ],
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'Add Object by Text', value: 'add_object_by_text' },
                        { name: 'Blend Images', value: 'blend' },
                        { name: 'Blur Background', value: 'blur_background' },
                        { name: 'Colorize', value: 'colorize' },
                        { name: 'Crop out Foreground', value: 'crop_foreground' },
                        { name: 'Enhance Image', value: 'enhance' },
                        { name: 'Erase (Mask-based)', value: 'erase' },
                        { name: 'Erase Foreground', value: 'erase_foreground' },
                        { name: 'Erase Object by Text', value: 'erase_by_text' },
                        { name: 'Expand Image (Outpainting)', value: 'expand_image' },
                        { name: 'Generate Structured Instruction', value: 'structured_instruction' },
                        { name: 'Generative Fill', value: 'gen_fill' },
                        { name: 'Image Edit by Text (FIBO)', value: 'edit' },
                        { name: 'Increase Resolution (Upscaling)', value: 'increase_resolution' },
                        { name: 'Relight Image', value: 'relight' },
                        { name: 'Remove Background', value: 'remove_background' },
                        { name: 'Replace Background', value: 'replace_background' },
                        { name: 'Replace Object by Text', value: 'replace_object_by_text' },
                        { name: 'Reseason Image', value: 'reseason' },
                        { name: 'Restore Old Images', value: 'restore' },
                        { name: 'Restyle Image', value: 'restyle' },
                        { name: 'Rewrite (Text in Image)', value: 'replace_text' },
                        { name: 'Sketch to Image', value: 'sketch_to_image' }
                    ],
                    default: 'edit',
                },
                {
                    displayName: 'Image URL',
                    name: 'imageUrl',
                    type: 'string',
                    default: '',
                    required: true,
                    description: 'The URL of the image. Alternatively, you can pass a base64 encoded string.',
                },
                {
                    displayName: 'Instruction / Prompt',
                    name: 'instruction',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: [
                                'edit', 'structured_instruction', 'add_object_by_text', 'replace_object_by_text',
                                'erase_by_text', 'blend', 'reseason', 'replace_text', 'sketch_to_image', 'restyle',
                                'gen_fill', 'replace_background', 'colorize'
                            ],
                        },
                    },
                    description: 'The text prompt, instruction, color, season, or style to apply',
                },
                {
                    displayName: 'Second Image URL',
                    name: 'second_image',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['blend'],
                        },
                    },
                    description: 'The URL of the second image to blend with',
                },
                {
                    displayName: 'Mask URL',
                    name: 'mask',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['erase', 'gen_fill'],
                        },
                    },
                    description: 'The URL of the mask image (white=erase, black=keep)',
                },
                {
                    displayName: 'Light Direction',
                    name: 'light_direction',
                    type: 'options',
                    options: [
                        { name: 'Front', value: 'front' },
                        { name: 'Side', value: 'side' },
                        { name: 'Top Down', value: 'top-down' },
                        { name: 'Bottom', value: 'bottom' }
                    ],
                    default: 'side',
                    displayOptions: {
                        show: {
                            operation: ['relight'],
                        },
                    },
                },
                {
                    displayName: 'Light Type',
                    name: 'light_type',
                    type: 'options',
                    options: [
                        { name: 'Midday', value: 'midday' },
                        { name: 'Blue Hour Light', value: 'blue hour light' },
                        { name: 'Low-angle Sunlight', value: 'low-angle sunlight' },
                        { name: 'Sunrise Light', value: 'sunrise light' },
                        { name: 'Spotlight on Subject', value: 'spotlight on subject' },
                        { name: 'Overcast Light', value: 'overcast light' },
                        { name: 'Soft Overcast Daylight Lighting', value: 'soft overcast daylight lighting' },
                        { name: 'Cloud-filtered Lighting', value: 'cloud-filtered lighting' },
                        { name: 'Fog-diffused Lighting', value: 'fog-diffused lighting' },
                        { name: 'Side Lighting', value: 'side lighting' },
                        { name: 'Moonlight Lighting', value: 'moonlight lighting' },
                        { name: 'Starlight Nighttime', value: 'starlight nighttime' },
                        { name: 'Soft Bokeh Lighting', value: 'soft bokeh lighting' },
                        { name: 'Harsh Studio Lighting', value: 'harsh studio lighting' }
                    ],
                    default: 'midday',
                    displayOptions: {
                        show: {
                            operation: ['relight'],
                        },
                    },
                },
                {
                    displayName: 'Mode',
                    name: 'mode',
                    type: 'options',
                    options: [
                        { name: 'High Control (Recommended)', value: 'high_control' },
                        { name: 'Base', value: 'base' },
                        { name: 'Fast', value: 'fast' }
                    ],
                    default: 'high_control',
                    displayOptions: {
                        show: {
                            operation: ['replace_background'],
                        },
                    },
                },
                {
                    displayName: 'Aspect Ratio',
                    name: 'aspect_ratio',
                    type: 'string',
                    default: '16:9',
                    displayOptions: {
                        show: {
                            operation: ['expand_image'],
                        },
                    },
                    description: 'Target aspect ratio for outpainting (e.g. 16:9, 1:1, 4:3)',
                },
                {
                    displayName: 'Resolution Multiplier',
                    name: 'resolution_multiplier',
                    type: 'number',
                    default: 2,
                    displayOptions: {
                        show: {
                            operation: ['increase_resolution'],
                        },
                    },
                    description: 'Scale multiplier (2 or 4)',
                },
                {
                    displayName: 'Version',
                    name: 'version',
                    type: 'number',
                    default: 2,
                    displayOptions: {
                        show: {
                            operation: ['gen_fill'],
                        },
                    },
                    description: 'Version of the generative fill model',
                },
                {
                    displayName: 'Max Retries',
                    name: 'maxRetries',
                    type: 'number',
                    default: 30,
                    description: 'Maximum number of times to poll the status URL',
                },
                {
                    displayName: 'Wait Time (ms)',
                    name: 'waitTime',
                    type: 'number',
                    default: 3000,
                    description: 'Time to wait between polling attempts in milliseconds',
                }
            ],
        };
    }
    async execute() {
        var _a, _b, _c;
        const items = this.getInputData();
        const returnData = [];
        for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
            try {
                const operation = this.getNodeParameter('operation', itemIndex);
                const imageUrlInput = this.getNodeParameter('imageUrl', itemIndex);
                const maxRetries = this.getNodeParameter('maxRetries', itemIndex, 30);
                const waitTime = this.getNodeParameter('waitTime', itemIndex, 3000);
                let endpointPath = '';
                let requestBody = { image: imageUrlInput }; // Most endpoints use "image"
                // Helper to safely get optional params
                const getParam = (name, fallback = undefined) => {
                    try {
                        return this.getNodeParameter(name, itemIndex);
                    }
                    catch (e) {
                        return fallback;
                    }
                };
                // Map operation to specific endpoint paths and payload constructs
                switch (operation) {
                    case 'edit':
                        endpointPath = '/v2/image/edit';
                        requestBody = {
                            images: [imageUrlInput],
                            instruction: getParam('instruction')
                        };
                        break;
                    case 'structured_instruction':
                        endpointPath = '/v2/image/structured_instruction/generate';
                        requestBody = {
                            image: imageUrlInput,
                            instruction: getParam('instruction')
                        };
                        break;
                    case 'add_object_by_text':
                        endpointPath = '/v2/image/edit/add_object_by_text';
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'replace_object_by_text':
                        endpointPath = '/v2/image/edit/replace_object_by_text';
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'erase_by_text':
                        endpointPath = '/v2/image/edit/erase_by_text';
                        requestBody.object_name = getParam('instruction');
                        break;
                    case 'blend':
                        endpointPath = '/v2/image/edit/blend';
                        requestBody.second_image = getParam('second_image');
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'reseason':
                        endpointPath = '/v2/image/edit/reseason';
                        requestBody.season = getParam('instruction');
                        break;
                    case 'replace_text':
                        // Guessing path to avoid 404
                        endpointPath = '/v2/image/replace_text';
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'sketch_to_image':
                        // Guessing path
                        endpointPath = '/v2/image/sketch_to_image';
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'restore':
                        endpointPath = '/v2/image/edit/restore';
                        break;
                    case 'colorize':
                        endpointPath = '/v2/image/edit/colorize';
                        requestBody.color = getParam('instruction');
                        break;
                    case 'restyle':
                        endpointPath = '/v2/image/edit/restyle';
                        requestBody.style = getParam('instruction');
                        break;
                    case 'relight':
                        endpointPath = '/v2/image/edit/relight';
                        requestBody.light_direction = getParam('light_direction');
                        requestBody.light_type = getParam('light_type');
                        break;
                    case 'erase':
                        endpointPath = '/v2/image/edit/erase';
                        requestBody.mask = getParam('mask');
                        break;
                    case 'gen_fill':
                        endpointPath = '/v2/image/edit/gen_fill';
                        requestBody.mask = getParam('mask');
                        requestBody.prompt = getParam('instruction');
                        requestBody.version = getParam('version');
                        break;
                    case 'remove_background':
                        endpointPath = '/v2/image/edit/remove_background';
                        break;
                    case 'replace_background':
                        endpointPath = '/v2/image/edit/replace_background';
                        requestBody.mode = getParam('mode');
                        requestBody.instruction = getParam('instruction');
                        requestBody.prompt = getParam('instruction');
                        break;
                    case 'erase_foreground':
                        endpointPath = '/v2/image/edit/erase_foreground';
                        // Keep default requestBody which has { image: imageUrlInput }
                        break;
                    case 'blur_background':
                        endpointPath = '/v2/image/edit/blur_background';
                        break;
                    case 'expand_image':
                        // Guessing path
                        endpointPath = '/v2/image/expand';
                        requestBody.aspect_ratio = getParam('aspect_ratio');
                        break;
                    case 'enhance':
                        endpointPath = '/v2/image/edit/enhance';
                        break;
                    case 'increase_resolution':
                        endpointPath = '/v2/image/edit/increase_resolution';
                        requestBody.resolution_multiplier = getParam('resolution_multiplier');
                        break;
                    case 'crop_foreground':
                        endpointPath = '/v2/image/edit/crop_foreground';
                        break;
                    default:
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Operation ${operation} not supported`);
                }
                // 1. Send the initial edit request
                const editResponse = await this.helpers.httpRequestWithAuthentication.call(this, 'briaAIApi', {
                    method: 'POST',
                    url: `https://engine.prod.bria-api.com${endpointPath}`,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: requestBody,
                    json: true,
                });
                if (!editResponse.status_url) {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Bria AI did not return a status_url to poll.');
                }
                const statusUrl = editResponse.status_url;
                let isCompleted = false;
                let imageUrl = '';
                let finalData = {};
                for (let attempt = 0; attempt < maxRetries; attempt++) {
                    const response = await this.helpers.httpRequestWithAuthentication.call(this, 'briaAIApi', {
                        method: 'GET',
                        url: statusUrl,
                        json: true,
                    });
                    if (response.status === 'COMPLETED') {
                        isCompleted = true;
                        if (operation === 'structured_instruction') {
                            // This one returns structured JSON, not an image
                            finalData = response;
                            break;
                        }
                        if ((_a = response.result) === null || _a === void 0 ? void 0 : _a.image_url) {
                            imageUrl = response.result.image_url;
                        }
                        else if (((_b = response.result) === null || _b === void 0 ? void 0 : _b.urls) && response.result.urls.length > 0) {
                            imageUrl = response.result.urls[0];
                        }
                        else if ((_c = response.result) === null || _c === void 0 ? void 0 : _c.result_url) {
                            imageUrl = response.result.result_url;
                        }
                        finalData = response;
                        break;
                    }
                    else if (response.status === 'ERROR') {
                        throw new n8n_workflow_1.NodeApiError(this.getNode(), response, { message: 'Bria AI returned an error status in the processing pipeline.' });
                    }
                    // Wait before polling again
                    await new Promise((resolve) => setTimeout(resolve, waitTime));
                }
                if (!isCompleted) {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Image generation did not complete within the maximum number of retries (${maxRetries}).`);
                }
                const newItem = {
                    json: finalData,
                    binary: {},
                };
                if (operation !== 'structured_instruction') {
                    if (!imageUrl) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Image generation completed, but no image URL could be found in the response.');
                    }
                    // Download the actual image without authentication, since it's an S3 pre-signed URL
                    const imageBuffer = await this.helpers.httpRequest({
                        method: 'GET',
                        url: imageUrl,
                        encoding: 'arraybuffer',
                    });
                    // Store the binary data
                    newItem.binary['data'] = await this.helpers.prepareBinaryData(imageBuffer, undefined, 'image/png');
                }
                returnData.push(newItem);
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message } });
                }
                else {
                    if (error.context) {
                        throw error;
                    }
                    throw new n8n_workflow_1.NodeApiError(this.getNode(), error);
                }
            }
        }
        return [returnData];
    }
}
exports.BriaAIAutoDownloader = BriaAIAutoDownloader;
