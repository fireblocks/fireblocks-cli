import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvalidBulkTransferRequests extends FireblocksBaseCommand {
  static summary = 'List invalid transfer requests of a bulk transfer'

  static description = 'Returns the rows of a bulk transfer that failed validation, so they can be fixed or deleted.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getInvalidBulkTransferRequests\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getInvalidBulkTransferRequests'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    'asset-ids': Flags.string({
      description: 'Only return rows with one of these asset IDs.',
    }),
    'destination-prefix': Flags.string({
      description: 'Case-insensitive prefix match on the destination.',
    }),
    'sort-by': Flags.string({
      description: 'Field to sort by.',
      default: 'sourceRowNumber',
      options: ['sourceRowNumber', 'assetId'],
    }),
    'order': Flags.string({
      description: 'Sort direction.',
      default: 'ASC',
      options: ['ASC', 'DESC'],
    }),
    'page-size': Flags.integer({
      description: 'Number of rows per page.',
      default: 100,
    }),
    'page-cursor': Flags.string({
      description: 'The \`next\` value of the previous page.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/invalid_transfer_requests'
  static operationId = 'getInvalidBulkTransferRequests'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvalidBulkTransferRequests)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])

    const queryParams: Record<string, string> = {}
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
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/invalid_transfer_requests',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
