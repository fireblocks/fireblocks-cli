import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetOmnibusBalances extends FireblocksBaseCommand {
  static summary = 'List omnibus deposit address balances'

  static description = 'Returns a page of the per-address balances of the asset in the EVM omnibus account of the given vault account. Without \`sortBy\` and \`excludeZeroBalances\`, addresses are ordered by index, highest first. Every address in the page is returned, including zero balances, unless \`excludeZeroBalances\` is set.\n**Note:** This endpoint is currently in early availability and might be subject to changes.\nEndpoint Permission: Admin, Non-Signing Admin, Signer, Approver, Editor, Viewer.\n\nOperation ID: getOmnibusBalances\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Vaults/getOmnibusBalances'

  static enableJsonFlag = false

  static flags = {
    'vault-account-id': Flags.string({
      description: 'The ID of the omnibus vault account',
      required: true,
    }),
    'asset-id': Flags.string({
      description: 'The ID of the asset',
      required: true,
    }),
    'search': Flags.string({
      description: 'Return only addresses that start with this value (case-insensitive). Surrounding whitespace is ignored. Without \`sortBy\` and \`excludeZeroBalances\`, pages line up with the deposit addresses list: the same \`search\`, \`pageSize\` and \`pageCursor\` return the balances of the addresses on that list\'s page.',
    }),
    'exclude-zero-balances': Flags.boolean({
      description: 'Omit addresses whose available balance is 0. Pages are still filled up to \`pageSize\`; a page comes back short only on the last page or when a request reaches its scan limit, in which case \`next\` resumes the scan.',
      default: false,
    }),
    'sort-by': Flags.string({
      description: 'Sort descending only: \`LAST_DEPOSIT_AT\` puts the newest deposit first, \`AVAILABLE_BALANCE\` the highest available balance first. Every other address follows by index, highest first. With \`excludeZeroBalances\`, only addresses with an available balance are listed; without it, \`LAST_DEPOSIT_AT\` lists every address with a recorded deposit first, whatever its balance. When omitted, \`excludeZeroBalances\` orders by newest deposit first. A \`pageCursor\` is valid only with the same \`sortBy\` and \`excludeZeroBalances\` it was returned for.',
      options: ['LAST_DEPOSIT_AT', 'AVAILABLE_BALANCE'],
    }),
    'page-cursor': Flags.string({
      description: 'The cursor returned in \`next\` of the previous page. Omit for the first page.',
    }),
    'page-size': Flags.integer({
      description: 'The number of addresses per page.',
      default: 100,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/vault/accounts/{vaultAccountId}/omnibus/EVM/{assetId}/balances'
  static operationId = 'getOmnibusBalances'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetOmnibusBalances)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['vaultAccountId'] = String(flags['vault-account-id'])
    pathParams['assetId'] = String(flags['asset-id'])

    const queryParams: Record<string, string> = {}
    if (flags['search'] !== undefined && flags['search'] !== null) {
      queryParams['search'] = String(flags['search'])
    }
    if (flags['exclude-zero-balances'] !== undefined && flags['exclude-zero-balances'] !== null) {
      queryParams['excludeZeroBalances'] = String(flags['exclude-zero-balances'])
    }
    if (flags['sort-by'] !== undefined && flags['sort-by'] !== null) {
      queryParams['sortBy'] = String(flags['sort-by'])
    }
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/vault/accounts/{vaultAccountId}/omnibus/EVM/{assetId}/balances',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
