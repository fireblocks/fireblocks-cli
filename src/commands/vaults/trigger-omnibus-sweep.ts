import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class TriggerOmnibusSweep extends FireblocksBaseCommand {
  static summary = 'Sweep omnibus deposit addresses'

  static description = 'Sweeps the balances of the deposit addresses of the omnibus account of the given vault account and asset into the main vault account. Send an empty object to sweep the available balance of every deposit address, or \`addressesAmounts\` to sweep specific amounts from specific addresses.\nThe sweep is accepted asynchronously: the response carries the ID of the sweep transaction, and on-chain confirmation follows. Only EVM omnibus accounts can be swept.\n**Note:** This endpoint is currently in early availability and might be subject to changes.\nEndpoint Permission: Admin, Non-Signing Admin, Signer, Approver, Editor.\n\nOperation ID: triggerOmnibusSweep\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Vaults/triggerOmnibusSweep'

  static enableJsonFlag = false

  static flags = {
    'vault-account-id': Flags.string({
      description: 'The ID of the omnibus vault account',
      required: true,
    }),
    'asset-id': Flags.string({
      description: 'The ID of the asset',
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

  static method = 'POST'
  static path = '/v1/vault/accounts/{vaultAccountId}/omnibus/EVM/{assetId}/sweep'
  static operationId = 'triggerOmnibusSweep'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(TriggerOmnibusSweep)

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
    if (flags['idempotency-key']) {
      headers['Idempotency-Key'] = flags['idempotency-key']
    }

    const pathParams: Record<string, string> = {}
    pathParams['vaultAccountId'] = String(flags['vault-account-id'])
    pathParams['assetId'] = String(flags['asset-id'])


    await this.confirmOrAbort('POST', '/v1/vault/accounts/{vaultAccountId}/omnibus/EVM/{assetId}/sweep')

    const result = await this.makeRequest(
      'POST',
      '/v1/vault/accounts/{vaultAccountId}/omnibus/EVM/{assetId}/sweep',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
