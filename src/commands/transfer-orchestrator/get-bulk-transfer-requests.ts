import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetBulkTransferRequests extends FireblocksBaseCommand {
  static summary = 'List the transfer requests of a bulk transfer'

  static description = 'Returns a page of the bulk transfer\'s valid transfer requests with their live state. Invalid rows are not included.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getBulkTransferRequests\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getBulkTransferRequests'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    'batch-id': Flags.string({
      description: 'Return only the transfer requests in this batch.',
    }),
    'states': Flags.string({
      description: 'Return only the transfer requests in one of these states. Repeat the parameter for several states.',
    }),
    'asset-ids': Flags.string({
      description: 'Return only the transfer requests for one of these assets. Exact, case-sensitive match. Repeat the parameter for several assets.',
    }),
    'destination-prefix': Flags.string({
      description: 'Case-insensitive prefix match on the destination.',
    }),
    'sort-by': Flags.string({
      description: 'Sort key. Defaults to source row order.',
      options: ['sourceRowNumber', 'assetId'],
    }),
    'order': Flags.string({
      description: 'Sort direction for every sort key. Defaults to ascending.',
      options: ['ASC', 'DESC'],
    }),
    'page-size': Flags.integer({
      description: 'Number of results per page.',
      default: 100,
    }),
    'page-cursor': Flags.string({
      description: 'The \`next\` value from the previous page. Omit to fetch the first page. Bound to the filters and sort it was issued with.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/transfer_requests'
  static operationId = 'getBulkTransferRequests'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetBulkTransferRequests)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])

    const queryParams: Record<string, string> = {}
    if (flags['batch-id'] !== undefined && flags['batch-id'] !== null) {
      queryParams['batchId'] = String(flags['batch-id'])
    }
    if (flags['states'] !== undefined && flags['states'] !== null) {
      queryParams['states'] = String(flags['states'])
    }
    if (flags['asset-ids'] !== undefined && flags['asset-ids'] !== null) {
      queryParams['assetIds'] = String(flags['asset-ids'])
    }
    if (flags['destination-prefix'] !== undefined && flags['destination-prefix'] !== null) {
      queryParams['destinationPrefix'] = String(flags['destination-prefix'])
    }
    if (flags['sort-by'] !== undefined && flags['sort-by'] !== null) {
      queryParams['sortBy'] = String(flags['sort-by'])
    }
    if (flags['order'] !== undefined && flags['order'] !== null) {
      queryParams['order'] = String(flags['order'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/transfer_requests',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
