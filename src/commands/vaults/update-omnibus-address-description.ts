import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UpdateOmnibusAddressDescription extends FireblocksBaseCommand {
  static summary = 'Update an omnibus deposit address description'

  static description = 'Sets or clears the description of one deposit address of the omnibus account of the given vault account, protocol and asset. Returns the updated address.\nFor EVM, the description also appears in transaction history.\n**Note:** This endpoint is currently in early availability and might be subject to changes.\nEndpoint Permission: Admin, Non-Signing Admin, Signer, Approver, Editor.\n\nOperation ID: updateOmnibusAddressDescription\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Vaults/updateOmnibusAddressDescription'

  static enableJsonFlag = false

  static flags = {
    'vault-account-id': Flags.string({
      description: 'The ID of the omnibus vault account',
      required: true,
    }),
    'protocol': Flags.string({
      description: 'The omnibus protocol',
      required: true,
      options: ['EVM', 'TEMPO'],
    }),
    'asset-id': Flags.string({
      description: 'The ID of the asset',
      required: true,
    }),
    'address-index': Flags.integer({
      description: 'The index of the deposit address within the omnibus account',
      required: true,
    }),
    data: Flags.string({
      description: 'JSON request body',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'PATCH'
  static path = '/v1/vault/accounts/{vaultAccountId}/omnibus/{protocol}/{assetId}/addresses/{addressIndex}'
  static operationId = 'updateOmnibusAddressDescription'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UpdateOmnibusAddressDescription)

    let body: Record<string, unknown> | undefined
    if (flags.data) {
      try {
        const parsed = JSON.parse(flags.data)
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
          this.error('--data must be a JSON object (e.g., \'{"key": "value"}\')')
        }
        body = parsed as Record<string, unknown>
      } catch {
        this.error('Invalid JSON in --data flag. Ensure the value is valid JSON.')
      }
    }

    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['vaultAccountId'] = String(flags['vault-account-id'])
    pathParams['protocol'] = String(flags['protocol'])
    pathParams['assetId'] = String(flags['asset-id'])
    pathParams['addressIndex'] = String(flags['address-index'])


    await this.confirmOrAbort('PATCH', '/v1/vault/accounts/{vaultAccountId}/omnibus/{protocol}/{assetId}/addresses/{addressIndex}')

    const result = await this.makeRequest(
      'PATCH',
      '/v1/vault/accounts/{vaultAccountId}/omnibus/{protocol}/{assetId}/addresses/{addressIndex}',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
