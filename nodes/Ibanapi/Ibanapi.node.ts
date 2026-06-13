import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { ibanapiDescription } from './resources/ibanapi';

export class Ibanapi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Ibanapi',
                name: 'N8nDevIbanapi',
                icon: { light: 'file:./ibanapi.png', dark: 'file:./ibanapi.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'IBANAPI OpenApi documentation',
                defaults: { name: 'Ibanapi' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevIbanapiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "IBANAPI",
					"value": "IBANAPI",
					"description": "API Endpoints of IBANAPI"
				}
			],
			"default": ""
		},
		...ibanapiDescription
                ],
        };
}
