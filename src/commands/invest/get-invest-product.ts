import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestProduct extends FireblocksBaseCommand {
  static summary = 'Get an invest product'

  static description = 'Returns one product, including its regulatory disclosures.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestProduct\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestProduct'

  static enableJsonFlag = false

  static flags = {
    'product-id': Flags.string({
      description: 'Identifier of the product.',
      required: true,
    }),
    'purchase-type': Flags.string({
      description: 'Selects the order ticket disclosures for this purchase type. Send SECONDARY for the instant trade order tickets.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/products/{productId}'
  static operationId = 'getInvestProduct'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestProduct)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['productId'] = String(flags['product-id'])

    const queryParams: Record<string, string> = {}
    if (flags['purchase-type'] !== undefined && flags['purchase-type'] !== null) {
      queryParams['purchaseType'] = String(flags['purchase-type'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/products/{productId}',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
