import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetBulkTransfers extends FireblocksBaseCommand {
  static summary = 'List bulk transfers'

  static description = 'Returns a paginated list of the workspace\'s bulk transfers, newest first unless \`sortBy\`/\`order\` say otherwise. A \`pageCursor\` must be replayed with the same filters and sort it was issued with.\nEndpoint Permissions: any workspace role.\n\nOperation ID: getBulkTransfers\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/getBulkTransfers'

  static enableJsonFlag = false

  static flags = {
    'page-size': Flags.integer({
      description: 'Number of results per page.',
      default: 100,
    }),
    'page-cursor': Flags.string({
      description: 'The \`next\` cursor from the previous page. Omit to fetch the first page.',
    }),
    'statuses': Flags.string({
      description: 'Return only bulk transfers in any of these list statuses.',
    }),
    'exclude-statuses': Flags.string({
      description: 'Exclude bulk transfers in any of these list statuses. A status cannot appear in both \`statuses\` and \`excludeStatuses\`.',
    }),
    'display-name-prefix': Flags.string({
      description: 'Case-insensitive prefix match on the display name.',
    }),
    'sort-by': Flags.string({
      description: 'Sort field. Defaults to creation time.',
      options: ['createdAt', 'displayName'],
    }),
    'order': Flags.string({
      description: 'Sort direction. Defaults to descending for creation time and ascending for display name.',
      options: ['ASC', 'DESC'],
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/transfer_orchestrator/bulk_transfers'
  static operationId = 'getBulkTransfers'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetBulkTransfers)


    const headers: Record<string, string> = {}


    const queryParams: Record<string, string> = {}
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['statuses'] !== undefined && flags['statuses'] !== null) {
      queryParams['statuses'] = String(flags['statuses'])
    }
    if (flags['exclude-statuses'] !== undefined && flags['exclude-statuses'] !== null) {
      queryParams['excludeStatuses'] = String(flags['exclude-statuses'])
    }
    if (flags['display-name-prefix'] !== undefined && flags['display-name-prefix'] !== null) {
      queryParams['displayNamePrefix'] = String(flags['display-name-prefix'])
    }
    if (flags['sort-by'] !== undefined && flags['sort-by'] !== null) {
      queryParams['sortBy'] = String(flags['sort-by'])
    }
    if (flags['order'] !== undefined && flags['order'] !== null) {
      queryParams['order'] = String(flags['order'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/transfer_orchestrator/bulk_transfers',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
