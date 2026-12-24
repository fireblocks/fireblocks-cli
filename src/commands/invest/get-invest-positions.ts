import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestPositions extends FireblocksBaseCommand {
  static summary = 'Get list of invest positions'

  static description = 'Returns the positions the workspace holds in invest products, with balance, value, cost basis and the orders behind each position.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestPositions\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestPositions'

  static enableJsonFlag = false

  static flags = {
    'page-cursor': Flags.string({
      description: 'Cursor for the next or previous page of results. Send the \`next\` or \`prev\` value of the previous response, with the same filters and sort.',
    }),
    'page-size': Flags.integer({
      description: 'Number of items per page.',
      default: 25,
    }),
    'product-id': Flags.string({
      description: 'Only positions in this product.',
    }),
    'as-of': Flags.string({
      description: 'ISO 8601 time. The balance, cost basis, realized profit and yield are rebuilt as they stood at that time, and \`currentValue\` uses the net asset value published at or before it.',
    }),
    'search': Flags.string({
      description: 'Case-insensitive text matched against the product name and the vault account name.',
    }),
    'has-activity': Flags.boolean({
      description: 'When true, only positions with an order, a non-zero balance, or a non-zero unreconciled quantity.',
    }),
    'sort-by': Flags.string({
      description: 'Field to sort by. Positions with no value for the field sort last in both directions. \`heldSettled\` ranks positions that hold a non-zero balance and are SETTLED or FAILED above all others when \`order\` is DESC (below them when ASC).',
      default: 'lastActivityAt',
      options: ['lastActivityAt', 'productName', 'currentValue', 'tokenBalance', 'totalReturn', 'providerName', 'vaultAccountName', 'nav', 'status', 'heldSettled'],
    }),
    'order': Flags.string({
      description: 'Sort order.',
      default: 'DESC',
      options: ['ASC', 'DESC'],
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/positions'
  static operationId = 'getInvestPositions'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestPositions)


    const headers: Record<string, string> = {}


    const queryParams: Record<string, string> = {}
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['product-id'] !== undefined && flags['product-id'] !== null) {
      queryParams['productId'] = String(flags['product-id'])
    }
    if (flags['as-of'] !== undefined && flags['as-of'] !== null) {
      queryParams['asOf'] = String(flags['as-of'])
    }
    if (flags['search'] !== undefined && flags['search'] !== null) {
      queryParams['search'] = String(flags['search'])
    }
    if (flags['has-activity'] !== undefined && flags['has-activity'] !== null) {
      queryParams['hasActivity'] = String(flags['has-activity'])
    }
    if (flags['sort-by'] !== undefined && flags['sort-by'] !== null) {
      queryParams['sortBy'] = String(flags['sort-by'])
    }
    if (flags['order'] !== undefined && flags['order'] !== null) {
      queryParams['order'] = String(flags['order'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/positions',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
