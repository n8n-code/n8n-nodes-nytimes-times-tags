import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Timestags",
					"value": "GET Timestags",
					"action": "GET Timestags",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/timestags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /timestags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timestags"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "Your search query",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timestags"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "If you do not specify a value for filter (see the Optional Parameters), your query will be matched to tags in all four Times dictionaries: subject, geographic location, organization and person. To use more than one, separate with commas.\n",
			"default": "Des",
			"type": "options",
			"options": [
				{
					"name": "Des",
					"value": "Des"
				},
				{
					"name": "Geo",
					"value": "Geo"
				},
				{
					"name": "Org",
					"value": "Org"
				},
				{
					"name": "Per",
					"value": "Per"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timestags"
					]
				}
			}
		},
		{
			"displayName": "Max",
			"name": "max",
			"description": "Sets the maximum number of results",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "max",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timestags"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Timestags"
					]
				}
			}
		},
];
