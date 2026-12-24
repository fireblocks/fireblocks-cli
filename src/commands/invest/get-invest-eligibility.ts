import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestEligibility extends FireblocksBaseCommand {
  static summary = 'Get list of invest eligibility verdicts'

  static description = 'Returns the cached verdicts on whether the workspace, or a vault account, can hold a product. The verdicts are not refreshed by this call.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestEligibility\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestEligibility'

  static enableJsonFlag = false

  static flags = {
    'page-cursor': Flags.string({
      description: 'Opaque cursor from \`next\` or \`prev\` in a previous response. Keep the same filters when paging.',
    }),
    'page-size': Flags.integer({
      description: 'Maximum number of verdicts to return per page.',
      default: 100,
    }),
    'product-id': Flags.string({
      description: 'Only verdicts for this product.',
    }),
    'vault-address': Flags.string({
      description: 'Only verdicts for this vault address.',
    }),
    'base-asset-id': Flags.string({
      description: 'Only verdicts checked on this chain.',
    }),
    'granularity': Flags.string({
      description: 'Only verdicts of this granularity.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/eligibility'
  static operationId = 'getInvestEligibility'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestEligibility)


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
    if (flags['vault-address'] !== undefined && flags['vault-address'] !== null) {
      queryParams['vaultAddress'] = String(flags['vault-address'])
    }
    if (flags['base-asset-id'] !== undefined && flags['base-asset-id'] !== null) {
      queryParams['baseAssetId'] = String(flags['base-asset-id'])
    }
    if (flags['granularity'] !== undefined && flags['granularity'] !== null) {
      queryParams['granularity'] = String(flags['granularity'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/eligibility',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
