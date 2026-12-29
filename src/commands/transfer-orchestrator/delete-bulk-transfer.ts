import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class DeleteBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Delete a draft bulk transfer'

  static description = 'Permanently deletes a bulk transfer in the DRAFT phase, together with its transfer requests. A bulk transfer past DRAFT cannot be deleted; cancel it instead. Deleting an already deleted bulk transfer returns 404.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: deleteBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/deleteBulkTransfer'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'DELETE'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}'
  static operationId = 'deleteBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(DeleteBulkTransfer)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])


    await this.confirmOrAbort('DELETE', '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}')

    const result = await this.makeRequest(
      'DELETE',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
