import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class ActivateUsdcGatewayWallet extends FireblocksBaseCommand {
  static summary = 'Activate a USDC Gateway wallet'

  static description = 'Activates the USDC Gateway wallet associated with the given vault account. If the wallet does not yet exist it is created in an activated state.\nEndpoint Permission: Admin, Non-Signing Admin, Signer, Approver.\n\nOperation ID: activateUsdcGatewayWallet\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Vaults/activateUsdcGatewayWallet'

  static enableJsonFlag = false

  static flags = {
    'vault-account-id': Flags.string({
      description: 'The ID of the vault account',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'POST'
  static path = '/v1/vault/accounts/{vaultAccountId}/usdc_gateway/activate'
  static operationId = 'activateUsdcGatewayWallet'
  static isEa = false
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(ActivateUsdcGatewayWallet)


    const headers: Record<string, string> = {}
    if (flags['idempotency-key']) {
      headers['Idempotency-Key'] = flags['idempotency-key']
    }

    const pathParams: Record<string, string> = {}
    pathParams['vaultAccountId'] = String(flags['vault-account-id'])


    await this.confirmOrAbort('POST', '/v1/vault/accounts/{vaultAccountId}/usdc_gateway/activate')

    const result = await this.makeRequest(
      'POST',
      '/v1/vault/accounts/{vaultAccountId}/usdc_gateway/activate',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
