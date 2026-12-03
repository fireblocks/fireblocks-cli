import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UtxoBoostTransaction extends FireblocksBaseCommand {
  static summary = 'Boost a stuck UTXO transaction'

  static description = 'Accelerates a stuck UTXO transaction using CPFP (Child-Pays-For-Parent): a second, small transaction is created that spends the original\'s change output and carries a fee large enough to pull the original into a block alongside it.\nThe original transaction is left untouched - same hash, same recipients - so recipients who have already seen it are unaffected.\nSupported for BTC, LTC and BTC_SIGNET_TEST. Other assets are refused with UTXO_BOOST_STATUS_UNSUPPORTED_ASSET.\nRequires the transaction to have left an unconfirmed change output to spend. If it did not, the boost is refused with UTXO_BOOST_STATUS_NO_CHANGE_OUTPUT. Fees are in satoshi.\n**Note:** This endpoint is in Early Availability (EA).\nEndpoint Permission: Admin, Non-Signing Admin, Signer, Editor.\n\nOperation ID: utxoBoostTransaction\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transactions/utxoBoostTransaction'

  static enableJsonFlag = false

  static flags = {
    'tx-id': Flags.string({
      description: 'The ID of the transaction to boost',
      required: true,
    }),
    data: Flags.string({
      description: 'JSON request body',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'POST'
  static path = '/v1/transactions/{txId}/utxo/boost'
  static operationId = 'utxoBoostTransaction'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UtxoBoostTransaction)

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
    pathParams['txId'] = String(flags['tx-id'])


    await this.confirmOrAbort('POST', '/v1/transactions/{txId}/utxo/boost')

    const result = await this.makeRequest(
      'POST',
      '/v1/transactions/{txId}/utxo/boost',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
