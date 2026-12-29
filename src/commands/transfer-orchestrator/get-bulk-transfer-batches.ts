import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetBulkTransferBatches extends FireblocksBaseCommand {
  static summary = 'List the batches of a bulk transfer'

  static description = 'Returns a page of the bulk transfer\'s on-chain batches, ordered by batch position. Each batch is one transaction. Empty until the bulk transfer is submitted.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getBulkTransferBatches\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getBulkTransferBatches'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    'destination-prefix': Flags.string({
      description: 'Case-insensitive prefix match on any member transfer request\'s destination.',
    }),
    'batch-id': Flags.string({
      description: 'Return only the batch with this ID.',
    }),
    'transaction-id': Flags.string({
      description: 'Return only the batch with this transaction ID.',
    }),
    'states': Flags.string({
      description: 'Return only the batches in one of these states.',
    }),
    'page-size': Flags.integer({
      description: 'Number of results per page.',
      default: 100,
    }),
    'page-cursor': Flags.string({
      description: 'The \`next\` value from the previous page. Omit to fetch the first page. Bound to the filters it was issued with.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/batches'
  static operationId = 'getBulkTransferBatches'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetBulkTransferBatches)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])

    const queryParams: Record<string, string> = {}
    if (flags['destination-prefix'] !== undefined && flags['destination-prefix'] !== null) {
      queryParams['destinationPrefix'] = String(flags['destination-prefix'])
    }
    if (flags['batch-id'] !== undefined && flags['batch-id'] !== null) {
      queryParams['batchId'] = String(flags['batch-id'])
    }
    if (flags['transaction-id'] !== undefined && flags['transaction-id'] !== null) {
      queryParams['transactionId'] = String(flags['transaction-id'])
    }
    if (flags['states'] !== undefined && flags['states'] !== null) {
      queryParams['states'] = String(flags['states'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/batches',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
