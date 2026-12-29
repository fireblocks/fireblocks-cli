import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class CancelBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Cancel a bulk transfer'

  static description = 'Cancels a bulk transfer. Transfer requests not yet sent are canceled; batches already sent run to their final outcome. Returns 202 with the bulk transfer in phase CANCELING while sent batches are still in flight, otherwise 200 with it TERMINAL. Canceling a bulk transfer that is already canceling or terminal returns its current state. Poll the get endpoint for the final status.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: cancelBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/cancelBulkTransfer'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer to cancel.',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'POST'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/cancel'
  static operationId = 'cancelBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID","Location"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(CancelBulkTransfer)


    const headers: Record<string, string> = {}
    if (flags['idempotency-key']) {
      headers['Idempotency-Key'] = flags['idempotency-key']
    }

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])


    await this.confirmOrAbort('POST', '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/cancel')

    const result = await this.makeRequest(
      'POST',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/cancel',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
