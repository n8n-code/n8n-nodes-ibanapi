import type { INodeProperties } from 'n8n-workflow';

export const ibanapiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					]
				}
			},
			"options": [
				{
					"name": "Get Balance",
					"value": "Get Balance",
					"action": "Get Account Balance",
					"description": "Returns the account balance and expiry",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/balance"
						}
					}
				},
				{
					"name": "Validate IBAN",
					"value": "Validate IBAN",
					"action": "Validate IBAN",
					"description": "Returns the validation results",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/validate"
						}
					}
				},
				{
					"name": "Validate IBAN Basic",
					"value": "Validate IBAN Basic",
					"action": "Validate IBAN Basic",
					"description": "Returns the basic validation results",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/validate-basic"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /balance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Get Balance"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key_security",
			"type": "string",
			"default": "",
			"description": "Your API Key, you can get it from https://ibanapi.com",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Get Balance"
					]
				}
			}
		},
		{
			"displayName": "GET /validate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN"
					]
				}
			}
		},
		{
			"displayName": "Iban",
			"name": "iban",
			"required": true,
			"description": "The IBAN",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "iban",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key_security",
			"type": "string",
			"default": "",
			"description": "Your API Key, you can get it from https://ibanapi.com",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN"
					]
				}
			}
		},
		{
			"displayName": "GET /validate-basic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN Basic"
					]
				}
			}
		},
		{
			"displayName": "Iban",
			"name": "iban",
			"required": true,
			"description": "The IBAN",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "iban",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN Basic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key_security",
			"type": "string",
			"default": "",
			"description": "Your API Key, you can get it from https://ibanapi.com",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"IBANAPI"
					],
					"operation": [
						"Validate IBAN Basic"
					]
				}
			}
		},
];
