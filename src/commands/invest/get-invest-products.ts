import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestProducts extends FireblocksBaseCommand {
  static summary = 'Get list of invest products'

  static description = 'Returns the tokenized product catalogue, including yield, performance, trading pairs and the workspace\'s eligibility. Products not offered in the workspace\'s country of incorporation are excluded. Products with trading pairs only on networks the workspace cannot use are also excluded, except that a testnet-only workspace can still see mainnet products and their trading pairs. These products cannot be traded by the workspace and return \`eligibilityState: MAINNET_ONLY\` and \`customerEligible: false\`.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestProducts\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestProducts'

  static enableJsonFlag = false

  static flags = {
    'page-cursor': Flags.string({
      description: 'Cursor for the next or previous page of results. Send the \`next\` or \`prev\` value of the previous response, with the same filters and sort.',
    }),
    'page-size': Flags.integer({
      description: 'Number of items per page.',
      default: 25,
    }),
    'provider-id': Flags.string({
      description: 'Only products issued by these providers. Repeat the parameter to match several values.',
    }),
    'asset-class': Flags.string({
      description: 'Only products of these asset classes. Repeat the parameter to match several values.',
    }),
    'base-asset-id': Flags.string({
      description: 'Only products with an enabled BUY trading pair on these chains. Repeat the parameter to match several values.',
    }),
    'payment-asset-id': Flags.string({
      description: 'Only products with an enabled BUY trading pair that is paid in these assets. Repeat the parameter to match several values.',
    }),
    'eligibility-state': Flags.string({
      description: 'Only products in these eligibility states. Repeat the parameter to match several values.',
    }),
    'minimum-investment-range': Flags.string({
      description: 'Only products whose minimum investment falls in these buckets. UNDER_10K is below 10,000 USD, FROM_10K up to 100,000, FROM_100K up to 1,000,000, and FROM_1M is 1,000,000 or more. Repeat the parameter to match several values.',
    }),
    'eligible-only': Flags.boolean({
      description: 'When true, only products the workspace is eligible for.',
    }),
    'sort-by': Flags.string({
      description: 'Field to sort by. Products with no value for the field sort last in both directions.',
      default: 'name',
      options: ['name', 'eligibilityState', 'minimumInvestment', 'currentYield', 'providerName', 'subscriptionSettlement', 'redemptionSettlement'],
    }),
    'order': Flags.string({
      description: 'Sort order. If omitted, products are sorted in ascending order.',
      default: 'ASC',
      options: ['ASC', 'DESC'],
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/products'
  static operationId = 'getInvestProducts'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestProducts)


    const headers: Record<string, string> = {}


    const queryParams: Record<string, string> = {}
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['provider-id'] !== undefined && flags['provider-id'] !== null) {
      queryParams['providerId'] = String(flags['provider-id'])
    }
    if (flags['asset-class'] !== undefined && flags['asset-class'] !== null) {
      queryParams['assetClass'] = String(flags['asset-class'])
    }
    if (flags['base-asset-id'] !== undefined && flags['base-asset-id'] !== null) {
      queryParams['baseAssetId'] = String(flags['base-asset-id'])
    }
    if (flags['payment-asset-id'] !== undefined && flags['payment-asset-id'] !== null) {
      queryParams['paymentAssetId'] = String(flags['payment-asset-id'])
    }
    if (flags['eligibility-state'] !== undefined && flags['eligibility-state'] !== null) {
      queryParams['eligibilityState'] = String(flags['eligibility-state'])
    }
    if (flags['minimum-investment-range'] !== undefined && flags['minimum-investment-range'] !== null) {
      queryParams['minimumInvestmentRange'] = String(flags['minimum-investment-range'])
    }
    if (flags['eligible-only'] !== undefined && flags['eligible-only'] !== null) {
      queryParams['eligibleOnly'] = String(flags['eligible-only'])
    }
    if (flags['sort-by'] !== undefined && flags['sort-by'] !== null) {
      queryParams['sortBy'] = String(flags['sort-by'])
    }
    if (flags['order'] !== undefined && flags['order'] !== null) {
      queryParams['order'] = String(flags['order'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/products',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
