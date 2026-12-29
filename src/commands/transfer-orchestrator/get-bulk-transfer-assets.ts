import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetBulkTransferAssets extends FireblocksBaseCommand {
  static summary = 'List the assets of a bulk transfer'

  static description = 'Returns the per-asset totals of a bulk transfer\'s valid transfer requests, ordered by USD value descending, then by asset ID. Assets without a USD value come last.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getBulkTransferAssets\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getBulkTransferAssets'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    'page-size': Flags.integer({
      description: 'Number of results per page. Maximum 100. Defaults to 100.',
      default: 100,
    }),
    'page-cursor': Flags.string({
      description: 'Cursor returned from the previous response (the \`next\` field) to fetch the next page.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/assets'
  static operationId = 'getBulkTransferAssets'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetBulkTransferAssets)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])

    const queryParams: Record<string, string> = {}
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/assets',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
