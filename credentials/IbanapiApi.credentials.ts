import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class IbanapiApi implements ICredentialType {
        name = 'N8nDevIbanapiApi';

        displayName = 'Ibanapi';

        icon: Icon = { light: 'file:../nodes/Ibanapi/ibanapi.png', dark: 'file:../nodes/Ibanapi/ibanapi.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.ibanapi.com/v1',
                        required: true,
                        placeholder: 'https://api.ibanapi.com/v1',
                        description: 'The base URL of your Ibanapi server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'api_key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
