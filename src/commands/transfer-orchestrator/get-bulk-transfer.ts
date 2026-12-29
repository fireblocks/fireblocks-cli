import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Get a bulk transfer'

  static description = 'Returns the current state of a bulk transfer: its live phase and status, counts, totals and latest validation run.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getBulkTransfer'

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

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}'
  static operationId = 'getBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetBulkTransfer)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])


    const result = await this.makeRequest(
      'GET',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
